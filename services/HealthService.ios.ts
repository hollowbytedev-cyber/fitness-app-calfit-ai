import { generateIdUsingDates } from "@/constants/stringUtils";
import {
  getDateRange,
  getDurationInMinutes,
  getLastNDaysRange,
  getSleepDateRange,
} from "@/utils/dateUtils";
import {
  calculateAverage,
  calculateHRVStatus,
  calculateRespiratoryRateStatus,
  calculateVO2MaxStatus,
  calculateWalkingHRAStatus,
  calculateWorkoutStatus,
  Gender,
  HRVStatus,
  VO2MaxStatus,
  WalkingHRAStatus,
} from "@/utils/healthUtils";
import { Alert, Linking, Platform } from "react-native";
import AppleHealthKit, {
  HealthKitPermissions,
  HealthValue,
} from "react-native-health";

export interface WorkoutData {
  exercise: ExerciseData;
  cardio: CardioData;
}

export interface ExerciseData {
  totalMinutes: number;
  status: WorkoutStatus;
}

export interface CardioData {
  totalMinutes: number;
  activities: CardioActivity[];
}

export interface CardioActivity {
  name: string;
  minutes: number;
}

export type WorkoutStatus = "excellent" | "average" | "below average";

// Health Metrics Types
export interface HealthMetrics {
  vo2Max: VO2MaxResult;
  hrv: HRVResult;
  respiratoryRate: RespiratoryRateResult;
  walkingHRA: WalkingHRAResult;
}

export interface RespiratoryRateResult {
  average: number;
  status: RespiratoryRateStatus;
}

export type RespiratoryRateStatus = "excellent" | "average" | "below average";

export type RangeType = "today" | "week";

interface GoalType {
  startDate: string;
  endDate: string;
  value: number;
  id: string;
}
export interface UserData {
  gender: string;
  unit: string;
  age: number;
  heightInInches: number;
  weightInPounds: number;
  steps?: GoalType[];
  sleep?: GoalType[];
  burnedCalories?: GoalType[];
}

export interface VO2MaxResult {
  value: number;
  status: VO2MaxStatus;
}

interface HRVResult {
  value: number;
  status: HRVStatus;
}

export interface WalkingHRAResult {
  value: number;
  status: WalkingHRAStatus;
}

export interface WorkoutSummary {
  exerciseInMinutes: number;
  cardioInMinutes: number;
  status: string;
}

// ─── Constants ────────────────────────────────────────────

const HEALTH_PERMISSIONS: HealthKitPermissions = {
  permissions: {
    read: [
      AppleHealthKit.Constants.Permissions.BiologicalSex,
      AppleHealthKit.Constants.Permissions.DateOfBirth,
      AppleHealthKit.Constants.Permissions.Height,
      AppleHealthKit.Constants.Permissions.Weight,
      AppleHealthKit.Constants.Permissions.StepCount,
      AppleHealthKit.Constants.Permissions.SleepAnalysis,
      AppleHealthKit.Constants.Permissions.ActiveEnergyBurned,
      AppleHealthKit.Constants.Permissions.Workout,
      AppleHealthKit.Constants.Permissions.AppleExerciseTime,
      AppleHealthKit.Constants.Permissions.Vo2Max,
      AppleHealthKit.Constants.Permissions.HeartRateVariability,
      AppleHealthKit.Constants.Permissions.RespiratoryRate,
      AppleHealthKit.Constants.Permissions.WalkingHeartRateAverage,
    ],
    write: [],
  },
};

const CARDIO_ACTIVITIES = [
  "Running",
  "Walking",
  "Cycling",
  "Elliptical",
  "Rowing",
  "Stair Climbing",
  "Hiking",
  "Swimming",
];

// ─── Core Functions ──────────────────────────────────────

export const requestHealthPermissions = ({
  range,
}: {
  range: RangeType;
}): Promise<UserData | void> => {
  if (Platform.OS !== "ios") {
    Alert.alert(
      "Unsupported Platform",
      "This feature is only available on iOS."
    );
    return Promise.resolve();
  }

  return new Promise<UserData | void>((resolve) => {
    AppleHealthKit.initHealthKit(HEALTH_PERMISSIONS, async (error: string) => {
      if (error) {
        handlePermissionError(error);
        resolve();
        return;
      }

      try {
        const healthData = await fetchAllHealthData({ range });
        resolve(healthData);
      } catch (e) {
        console.error("Failed to fetch health data:", e);
        resolve();
      }
    });
  });
};

const handlePermissionError = (error: string) => {
  console.log("[ERROR] Cannot grant permissions!", error);
  Alert.alert(
    "Health Access Needed",
    "Please enable Health permissions in Settings.",
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Open Settings",
        onPress: () => Linking.openURL("app-settings:"),
      },
    ]
  );
};

// ─── Data Fetching ───────────────────────────────────────

const fetchAllHealthData = async ({
  range,
}: {
  range: RangeType;
}): Promise<UserData> => {
  const [
    steps,
    sleep,
    burnedCalories,
    gender,
    age,
    height,
    weight,
    cardio,
    exercise,
    cardioFitness,
    latestHRV,
    respiratoryRate,
    walkingHRA,
  ] = await Promise.all([
    fetchSteps(range),
    fetchSleepData(range),
    fetchBurnedCalories(range),
    fetchGender(),
    fetchDOB(),
    fetchHeight(),
    fetchWeight(),
    getCardioMinutes(range),
    getTotalExerciseMinutes(range),
    getLatestCardioFitness(range),
    getLatestHRV(),
    getLatestRespiratoryRate(range),
    getAverageWalkingHRA(range),
  ]);

  return {
    ...steps,
    ...sleep,
    ...burnedCalories,
    ...gender,
    ...age,
    ...height,
    ...weight,
    cardio,
    exercise,
    cardioFitness,
    latestHRV,
    respiratoryRate,
    walkingHRA,
  };
};

function getFormattedTimezoneOffset(date) {
  const offsetMinutes = date.getTimezoneOffset();
  if (offsetMinutes === 0) {
    return "Z"; // UTC
  }

  // getTimezoneOffset returns a value that is the opposite of the expected sign.
  // e.g., for UTC+5, it returns -300. We must invert it.
  const sign = offsetMinutes > 0 ? "-" : "+";

  const absOffset = Math.abs(offsetMinutes);
  const hours = Math.floor(absOffset / 60);
  const minutes = absOffset % 60;

  const paddedHours = String(hours).padStart(2, "0");
  const paddedMinutes = String(minutes).padStart(2, "0");

  return `${sign}${paddedHours}:${paddedMinutes}`;
}

const fetchSteps = (range: RangeType): Promise<Partial<UserData>> =>
  new Promise((resolve) => {
    // This helper function aggregates the raw step samples into daily totals.
    const aggregateStepsByDay = (stepSamples) => {
      if (!stepSamples || stepSamples.length === 0) return [];
      const dailyTotals = new Map<string, number>();
      for (const sample of stepSamples) {
        const sampleDate = new Date(sample.startDate);
        const year = sampleDate.getFullYear();
        const month = String(sampleDate.getMonth() + 1).padStart(2, "0");
        const day = String(sampleDate.getDate()).padStart(2, "0");
        const dayKey = `${year}-${month}-${day}`;
        const currentTotal = dailyTotals.get(dayKey) || 0;
        dailyTotals.set(dayKey, currentTotal + sample.value);
      }

      const finalAggregatedData = [];
      for (const [dayKey, totalSteps] of dailyTotals.entries()) {
        const dayDate = new Date(dayKey);

        // FINAL FIX: This is the only reliable way to create a local midnight timestamp.
        const userTimezoneOffset = getFormattedTimezoneOffset(dayDate);
        const localMidnightString = `${dayKey}T00:00:00.000${userTimezoneOffset}`;
        const dbSlotStart = new Date(localMidnightString);
        const dbSlotEnd = new Date(dbSlotStart.getTime() + 24 * 60 * 60 * 1000);

        finalAggregatedData.push({
          startDate: dbSlotStart.toISOString(),
          endDate: dbSlotEnd.toISOString(),
          value: Math.round(totalSteps),
          id: generateIdUsingDates(
            dbSlotStart.toISOString(),
            dbSlotEnd.toISOString()
          ),
        });
      }
      return finalAggregatedData.sort(
        (a, b) =>
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
      );
    };

    // --- Main Function Execution ---
    const { startDate, endDate } = getLastNDaysRange(7);

    AppleHealthKit.getDailyStepCountSamples(
      {
        startDate: startDate?.toISOString(),
        endDate: endDate?.toISOString(),
        ascending: true,
      },
      (err, results) => {
        if (err) {
          console.error("Error fetching daily steps:", err);
          resolve({ steps: [] });
          return;
        }

        // The raw, un-aggregated results from HealthKit
        const stepsResults = results?.map(({ startDate, endDate, value }) => ({
          startDate,
          endDate,
          value,
          id: generateIdUsingDates(startDate, endDate), // This temporary ID will be replaced
        }));

        // Aggregate the raw results into daily totals
        const aggregatedSteps = aggregateStepsByDay(stepsResults);

        resolve({ steps: aggregatedSteps });
      }
    );
  });

const fetchSleepData = (range: RangeType): Promise<Partial<UserData>> =>
  new Promise((resolve) => {
    const processAndMergeSleep = (sleepEntries) => {
      if (!sleepEntries || sleepEntries.length === 0) return [];
      const sortedSleep = sleepEntries
        .map((entry) => ({
          ...entry,
          startDate: new Date(entry.startDate),
          endDate: new Date(entry.endDate),
        }))
        .sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
      const mergedSleep = sortedSleep.reduce((acc, current) => {
        if (acc.length === 0) return [current];
        const lastEntry = acc[acc.length - 1];
        if (current.startDate < lastEntry.endDate) {
          if (current.endDate > lastEntry.endDate) {
            lastEntry.endDate = current.endDate;
          }
        } else {
          acc.push(current);
        }
        return acc;
      }, []);
      return mergedSleep.map(({ startDate, endDate, id }) => ({
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        value: getDurationInMinutes(
          startDate.toISOString(),
          endDate.toISOString()
        ),
        id,
      }));
    };

    const aggregateSleepByDay = (mergedSleepRecords) => {
      if (!mergedSleepRecords || mergedSleepRecords.length === 0) return [];
      const dailyTotals = new Map<string, number>();
      for (const sleepBlock of mergedSleepRecords) {
        const wakeUpDate = new Date(sleepBlock.endDate);
        const targetDayKey = wakeUpDate.toISOString().split("T")[0];
        const durationInMinutes = sleepBlock.value;
        const currentTotal = dailyTotals.get(targetDayKey) || 0;
        dailyTotals.set(targetDayKey, currentTotal + durationInMinutes);
      }

      const finalAggregatedData = [];
      for (const [dayKey, totalMinutes] of dailyTotals.entries()) {
        const dayDate = new Date(dayKey);

        // FINAL FIX: This is the only reliable way to create a local midnight timestamp.
        const userTimezoneOffset = getFormattedTimezoneOffset(dayDate);
        const localMidnightString = `${dayKey}T00:00:00.000${userTimezoneOffset}`;
        const dbSlotStart = new Date(localMidnightString);
        const dbSlotEnd = new Date(dbSlotStart.getTime() + 24 * 60 * 60 * 1000);

        finalAggregatedData.push({
          startDate: dbSlotStart.toISOString(),
          endDate: dbSlotEnd.toISOString(),
          value: Math.round(totalMinutes),
          id: generateIdUsingDates(
            dbSlotStart.toISOString(),
            dbSlotEnd.toISOString()
          ),
        });
      }
      return finalAggregatedData.sort(
        (a, b) =>
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
      );
    };

    // --- Main Function Execution ---
    const { startDate, endDate } = getLastNDaysRange(7);
    AppleHealthKit.getSleepSamples(
      { startDate: startDate.toISOString(), endDate: endDate.toISOString() },
      (err, results) => {
        if (err) return resolve({ sleep: [] });
        const sleepEntries =
          results?.filter(
            (entry) =>
              entry?.value === "REM" ||
              entry?.value === "CORE" ||
              entry?.value === "DEEP"
          ) ?? [];
        const correctlyProcessedSleep = processAndMergeSleep(sleepEntries);
        const aggregatedSleep = aggregateSleepByDay(correctlyProcessedSleep);
        console.log("aggregatedSleep----->", aggregatedSleep);
        resolve({ sleep: aggregatedSleep });
      }
    );
  });

const fetchBurnedCalories = (range: RangeType): Promise<Partial<UserData>> =>
  new Promise((resolve) => {
    // This helper function aggregates the raw calorie samples into daily totals.
    // It is identical in logic to the one used for steps.
    const aggregateCaloriesByDay = (calorieSamples) => {
      if (!calorieSamples || calorieSamples.length === 0) {
        return [];
      }

      // Use a Map to store the total calories for each day.
      // Key: "YYYY-MM-DD" (local date), Value: total calories
      const dailyTotals = new Map<string, number>();

      // 1. Sum the calories for each local day
      for (const sample of calorieSamples) {
        // Create a Date object from the sample's start time
        const sampleDate = new Date(sample.startDate);

        // Determine the LOCAL calendar day (YYYY-MM-DD) this sample belongs to.
        const year = sampleDate.getFullYear();
        const month = String(sampleDate.getMonth() + 1).padStart(2, "0");
        const day = String(sampleDate.getDate()).padStart(2, "0");
        const dayKey = `${year}-${month}-${day}`;

        // Add the sample's value to the total for that day.
        const currentTotal = dailyTotals.get(dayKey) || 0;
        // If value is > 10000, it's likely in calories, divide by 1000
        const valueInKcal =
          sample.value > 10000 ? sample.value / 1000 : sample.value;
        dailyTotals.set(dayKey, currentTotal + valueInKcal);
      }

      // 2. Format the daily totals into the final database records
      const finalAggregatedData = [];
      for (const [dayKey, totalCalories] of dailyTotals.entries()) {
        const dayDate = new Date(dayKey);

        // Use the robust helper to get the user's dynamic timezone offset
        const userTimezoneOffset = getFormattedTimezoneOffset(dayDate);

        // Create a timestamp representing LOCAL midnight for the start of the day
        const localMidnightString = `${dayKey}T00:00:00.000${userTimezoneOffset}`;
        const dbSlotStart = new Date(localMidnightString);

        // The end of the slot is 24 hours later
        const dbSlotEnd = new Date(dbSlotStart.getTime() + 24 * 60 * 60 * 1000);

        finalAggregatedData.push({
          startDate: dbSlotStart.toISOString(),
          endDate: dbSlotEnd.toISOString(),
          value: Math.round(totalCalories), // Summed calorie value
          id: generateIdUsingDates(
            dbSlotStart.toISOString(),
            dbSlotEnd.toISOString()
          ),
        });
      }

      return finalAggregatedData.sort(
        (a, b) =>
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
      );
    };

    const { startDate, endDate } = getLastNDaysRange(7);

    AppleHealthKit.getActiveEnergyBurned(
      {
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        //explicitly define to get data kilocalories
        unit: AppleHealthKit.Constants.Units.kilocalorie,
      },
      (err, results) => {
        if (err) {
          console.error("Error fetching burned calories:", err);
          return resolve({ burnedCalories: [] });
        }

        // The raw, un-aggregated results from HealthKit
        const caloriesBurnedResults = results?.map(
          ({ startDate, endDate, value }) => ({
            startDate,
            endDate,
            value,
            id: generateIdUsingDates(startDate, endDate), // Temporary ID
          })
        );

        // Aggregate the raw results into clean, daily totals
        const aggregatedCalories = aggregateCaloriesByDay(
          caloriesBurnedResults
        );
        console.log(
          "Final Aggregated Calories Data ---->",
          JSON.stringify(aggregatedCalories, null, 2)
        );
        resolve({ burnedCalories: aggregatedCalories });
      }
    );
  });

const fetchGender = (): Promise<Partial<UserData>> =>
  new Promise((resolve) => {
    AppleHealthKit.getBiologicalSex({}, (err, result) => {
      resolve(err ? {} : { gender: result.value ?? "male" });
    });
  });

const fetchDOB = (): Promise<Partial<UserData>> =>
  new Promise((resolve) => {
    AppleHealthKit.getDateOfBirth({}, (err, result) => {
      if (err || !result.value) return resolve({});
      const dob = new Date(result.value);
      const age = new Date().getFullYear() - dob.getFullYear();
      resolve({ age });
    });
  });

const fetchHeight = (): Promise<Partial<UserData>> =>
  new Promise((resolve) => {
    AppleHealthKit.getLatestHeight(
      { unit: AppleHealthKit.Constants.Units.inch },
      (err, result) => {
        resolve(err ? {} : { heightInInches: Math.round(result.value) });
      }
    );
  });

const fetchWeight = (): Promise<Partial<UserData>> =>
  new Promise((resolve) => {
    AppleHealthKit.getLatestWeight(
      { unit: AppleHealthKit.Constants.Units.pound },
      (err, result) => {
        resolve(err ? {} : { weightInPounds: Math.round(result.value) });
      }
    );
  });

// ─── Workout Functions ────────────────────────────────────

const getCardioMinutes = (range: RangeType): Promise<WorkoutSummary> =>
  new Promise((resolve, reject) => {
    const { startDate, endDate } = getDateRange(range);
    const options = {
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    };

    AppleHealthKit.getAnchoredWorkouts({ ...options }, (err, results) => {
      if (err || !results?.data) {
        // reject(err || new Error("No workout data found"));
        resolve({
          exerciseInMinutes: 0,
          cardioInMinutes: 0,
          status: "Below Average",
        });
        return;
      }

      const totalMinutes = results.data.reduce(
        (sum, workout) => sum + workout.duration / 60,
        0
      );

      const cardioMinutes = results.data.reduce(
        (sum, workout) =>
          CARDIO_ACTIVITIES.includes(workout.activityName)
            ? sum + workout.duration / 60
            : sum,
        0
      );

      const status = calculateWorkoutStatus(totalMinutes, range);

      resolve({
        exerciseInMinutes: Math.round(totalMinutes),
        cardioInMinutes: Math.round(cardioMinutes),
        status,
      });
    });
  });

const getTotalExerciseMinutes = (
  range: RangeType
): Promise<{ totalMinutes: number; status: string }> =>
  new Promise((resolve, reject) => {
    const { startDate, endDate } = getDateRange(range);

    AppleHealthKit.getAppleExerciseTime(
      {
        includeManuallyAdded: true,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      },
      (err, results) => {
        if (err || !results?.length) {
          resolve({ totalMinutes: 0, status: "Below Average" });
          // reject(err || new Error("No exercise time data found"));
          return;
        }

        const totalMinutes = results.reduce(
          (sum: number, workout: HealthValue) => sum + workout.value,
          0
        );
        //convert into mins
        const status = calculateWorkoutStatus(totalMinutes / 60, range);

        resolve({ totalMinutes: totalMinutes / 60, status });
      }
    );
  });

// ─── Health Metrics ───────────────────────────────────────

const getLatestCardioFitness = (range: RangeType): Promise<VO2MaxResult> =>
  new Promise(async (resolve, reject) => {
    try {
      const { startDate, endDate } = getDateRange(range);

      const [dobData, genderData] = await Promise.all([
        fetchDOB(),
        fetchGender(),
      ]);

      const age = dobData.age ?? 30;
      const gender = (genderData.gender as Gender) ?? "male";

      AppleHealthKit.getVo2MaxSamples(
        { startDate: startDate.toISOString(), endDate: endDate.toISOString() },
        (err, results) => {
          if (err || !results?.length) {
            resolve({ value: 0, status: "Below Average" });
            return;
          }

          // Sort results by startDate (descending) to get the latest value
          const latest = results.sort(
            (a, b) =>
              new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
          )[0];

          const value = latest.value;
          const status = calculateVO2MaxStatus(value, age, gender);

          resolve({ value: value, status });
        }
      );
    } catch (error) {
      resolve({ value: 0, status: "Below Average" }); // or reject(error) if you prefer
    }
  });

const getLatestHRV = (): Promise<HRVResult> =>
  new Promise((resolve, reject) => {
    AppleHealthKit.getHeartRateVariabilitySamples(
      {
        startDate: new Date(0).toISOString(),
        endDate: new Date().toISOString(),
      },
      (err, results) => {
        if (err || !results?.length) {
          resolve({ value: 0, status: "Below Average" });
          return;
        }

        // Sort results by startDate descending (latest first)
        const sortedResults = results.sort(
          (a, b) =>
            new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        );

        const latestSample = sortedResults[0];
        const latestHrvValue = latestSample.value * 1000; // convert seconds to ms
        const status = calculateHRVStatus(latestHrvValue);

        resolve({ value: latestHrvValue, status });
      }
    );
  });

const getLatestRespiratoryRate = (
  range: RangeType
): Promise<{ value: number; status: string }> =>
  new Promise((resolve, reject) => {
    const { startDate, endDate } = getDateRange(range);

    AppleHealthKit.getRespiratoryRateSamples(
      {
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      },
      (err, results) => {
        if (err || !results?.length) {
          resolve({ value: 0, status: "Below Average" });
          return;
        }

        // Ensure latest sample is used
        const sortedResults = results.sort(
          (a, b) =>
            new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        );

        const latestValue = sortedResults[0].value;
        const status = calculateRespiratoryRateStatus(latestValue);

        resolve({ value: latestValue, status });
      }
    );
  });

const getAverageWalkingHRA = (range: RangeType): Promise<WalkingHRAResult> =>
  new Promise((resolve, reject) => {
    const { startDate, endDate } = getDateRange(range);

    AppleHealthKit.getWalkingHeartRateAverage(
      {
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      },
      (err, results) => {
        if (err || !results?.length) {
          resolve({ value: 0, status: "Below Average" });
          // reject(err || new Error("No Walking HRA data"));
          return;
        }

        const average = calculateAverage(results.map((item) => item.value));
        const status = calculateWalkingHRAStatus(average);

        resolve({ value: average, status });
      }
    );
  });

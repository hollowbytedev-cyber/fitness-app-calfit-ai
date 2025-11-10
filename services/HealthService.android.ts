import {
  getDateRange,
  getLastNDaysRange,
  getSleepDateRange,
} from "@/utils/dateUtils";
import {
  calculateHRVStatus,
  calculateRespiratoryRateStatus,
  calculateVO2MaxStatus,
  calculateWorkoutStatus,
} from "@/utils/healthUtils";
import { Alert, Linking, Platform } from "react-native";
import {
  ExerciseType,
  initialize,
  readRecords,
  aggregateGroupByDuration,
  requestPermission,
} from "react-native-health-connect";
import { RangeType, VO2MaxResult, WorkoutSummary } from "./HealthService.ios";
import { generateIdUsingDates } from "@/constants/stringUtils";

const CardioExercises = [
  ExerciseType.BADMINTON,
  ExerciseType.BASEBALL,
  ExerciseType.BASKETBALL,
  ExerciseType.BIKING,
  ExerciseType.BIKING_STATIONARY,
  ExerciseType.BOOT_CAMP,
  ExerciseType.BOXING,
  ExerciseType.CALISTHENICS,
  ExerciseType.CRICKET,
  ExerciseType.DANCING,
  ExerciseType.ELLIPTICAL,
  ExerciseType.EXERCISE_CLASS,
  ExerciseType.FENCING,
  ExerciseType.FOOTBALL_AMERICAN,
  ExerciseType.FOOTBALL_AUSTRALIAN,
  ExerciseType.FRISBEE_DISC,
  ExerciseType.HIGH_INTENSITY_INTERVAL_TRAINING,
  ExerciseType.HIKING,
  ExerciseType.HANDBALL,
  ExerciseType.ICE_HOCKEY,
  ExerciseType.ICE_SKATING,
  ExerciseType.JUMPING_JACK,
  ExerciseType.JUMP_ROPE,
  ExerciseType.MARTIAL_ARTS,
  ExerciseType.PADDLING,
  ExerciseType.RACQUETBALL,
  ExerciseType.ROCK_CLIMBING,
  ExerciseType.ROLLER_HOCKEY,
  ExerciseType.ROWING,
  ExerciseType.ROWING_MACHINE,
  ExerciseType.RUGBY,
  ExerciseType.RUNNING,
  ExerciseType.RUNNING_TREADMILL,
  ExerciseType.SAILING,
  ExerciseType.SKATING,
  ExerciseType.SKIING,
  ExerciseType.SNOWBOARDING,
  ExerciseType.SNOWSHOEING,
  ExerciseType.SOCCER,
  ExerciseType.SOFTBALL,
  ExerciseType.SQUASH,
  ExerciseType.SWIMMING_OPEN_WATER,
  ExerciseType.SWIMMING_POOL,
  ExerciseType.TABLE_TENNIS,
  ExerciseType.TENNIS,
  ExerciseType.VOLLEYBALL,
  ExerciseType.WALKING,
  ExerciseType.WATER_POLO,
  ExerciseType.WHEELCHAIR,
];

const StrengthExercises = [
  ExerciseType.OTHER_WORKOUT,
  ExerciseType.BACK_EXTENSION,
  ExerciseType.BARBELL_SHOULDER_PRESS,
  ExerciseType.BENCH_PRESS,
  ExerciseType.BENCH_SIT_UP,
  ExerciseType.BURPEE,
  ExerciseType.CRUNCH,
  ExerciseType.DEADLIFT,
  ExerciseType.DUMBBELL_CURL_LEFT_ARM,
  ExerciseType.DUMBBELL_CURL_RIGHT_ARM,
  ExerciseType.DUMBBELL_FRONT_RAISE,
  ExerciseType.DUMBBELL_LATERAL_RAISE,
  ExerciseType.DUMBBELL_TRICEPS_EXTENSION_LEFT_ARM,
  ExerciseType.DUMBBELL_TRICEPS_EXTENSION_RIGHT_ARM,
  ExerciseType.DUMBBELL_TRICEPS_EXTENSION_TWO_ARM,
  ExerciseType.FORWARD_TWIST,
  ExerciseType.GUIDED_BREATHING,
  ExerciseType.GYMNASTICS,
  ExerciseType.LAT_PULL_DOWN,
  ExerciseType.LUNGE,
  ExerciseType.PARAGLIDING,
  ExerciseType.PILATES,
  ExerciseType.PLANK,
  ExerciseType.SQUAT,
  ExerciseType.STAIR_CLIMBING,
  ExerciseType.STAIR_CLIMBING_MACHINE,
  ExerciseType.STRENGTH_TRAINING,
  ExerciseType.STRETCHING,
  ExerciseType.SURFING,
  ExerciseType.UPPER_TWIST,
  ExerciseType.WEIGHTLIFTING,
  ExerciseType.YOGA,
];

type RespiratoryRateResult = { value: number; status: string };

export interface GoalType {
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

// ─── Date Setup ─────────────────────────────
const today = new Date();
const startDate = new Date(today);
startDate.setHours(0, 0, 0, 0);
const endDate = new Date(today);
endDate.setHours(23, 59, 59, 999);
const startDateISO = startDate.toISOString();
const endDateISO = endDate.toISOString();

// ─── Main Permission + Data Fetch ───────────
export const requestHealthPermissions = ({
  range,
}: {
  range: RangeType;
}): Promise<UserData | void> => {
  if (Platform.OS !== "android") {
    Alert.alert(
      "Unsupported Platform",
      "This feature is only available on Android."
    );
    return Promise.resolve(); // Explicit void
  }

  return new Promise<UserData | void>(async (resolve) => {
    try {
      const isInitialized = await initialize();
      console.log("isInitialized:", isInitialized);

      if (!isInitialized) {
        Alert.alert(
          "Initialization Failed",
          "Could not initialize Health Connect."
        );
        return resolve();
      }

      const grantedPermissions = await requestPermission([
        { accessType: "read", recordType: "Steps" },
        { accessType: "read", recordType: "TotalCaloriesBurned" },
        { accessType: "read", recordType: "Height" },
        { accessType: "read", recordType: "Weight" },
        { accessType: "read", recordType: "SleepSession" },

        { accessType: "read", recordType: "ExerciseSession" },
        { accessType: "read", recordType: "HeartRate" },
        { accessType: "read", recordType: "HeartRateVariabilityRmssd" },
        { accessType: "read", recordType: "RespiratoryRate" },
        { accessType: "read", recordType: "Vo2Max" },
        { accessType: "read", recordType: "ActiveCaloriesBurned" },
      ]);

      console.log("grantedPermissions:", grantedPermissions);

      if (grantedPermissions.length < 5) {
        Alert.alert(
          "Health Access Needed",
          "Please enable Health permissions in Settings.",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Open Settings",
              onPress: () => Linking.openSettings(),
            },
          ]
        );
        return resolve();
      }

      const [
        steps,
        burnedCalories,
        height,
        weight,
        sleep,
        cardio,
        exercise,
        cardioFitness,
        latestHRV,
        respiratoryRate,
        walkingHRA,
      ] = await Promise.all([
        fetchSteps(range),
        fetchActiveCalories(range),
        fetchHeight(startDateISO, endDateISO),
        fetchWeight(startDateISO, endDateISO),
        fetchSleep(range),
        getCardioMinutes(range),
        getExerciseMinutes(range),
        getLatestCardioFitness(range),
        getLatestHRV(range),
        getLatestRespiratoryRate(range),
        getAverageWalkingHRA(range),
      ]);

      const result: UserData = {
        gender: "", // Android doesn't expose gender
        unit: "imperial",
        age: 0, // Android doesn't expose DOB
        ...steps,
        ...burnedCalories,
        ...height,
        ...weight,
        ...sleep,
        cardio,
        exercise,
        cardioFitness,
        latestHRV,
        respiratoryRate,
        walkingHRA,
      };

      resolve(result);
    } catch (error) {
      console.error("Health data fetch error:", error);
      resolve();
    }
  });
};

// ─── Data Fetchers ─────────────────────────────

const fetchSteps = async (range: RangeType): Promise<Partial<UserData>> => {
  const { startDate, endDate } = getLastNDaysRange(7);

  try {
    const data = await aggregateGroupByDuration({
      recordType: "Steps",
      timeRangeFilter: {
        startTime: startDate.toISOString(),
        endTime: endDate.toISOString(),
        operator: "between",
      },
      timeRangeSlicer: { duration: "DAYS", length: 1 },
    });

    const res = data?.map(({ startTime, endTime, result }) => ({
      startDate: startTime,
      endDate: endTime,
      value: result?.COUNT_TOTAL,
      id: generateIdUsingDates(startTime, endTime),
    }));

    return { steps: res ?? [] };
  } catch (err) {
    return { steps: [] };
  }
};

// const fetchActiveCalories = (range: RangeType): Promise<Partial<UserData>> => {
//   const { startDate, endDate } = getDateRange(range);

//   return readRecords("TotalCaloriesBurned", {
//     timeRangeFilter: {
//       startTime: startDate.toISOString(),
//       endTime: endDate.toISOString(),
//       operator: "between",
//     },
//   })
//     .then((result) => {
//       console.log("calories results----->", result);
//       const totalCalories = result?.records?.reduce(
//         (sum, record) => sum + (record?.energy?.inKilocalories || 0),
//         0
//       );
//       console.log("active calories data ------>", totalCalories);
//       return { burnedCalories: totalCalories.toFixed(2) };
//     })
//     .catch((error) => {
//       console.log("ERROR fetching calories ---->", error);
//       return {};
//     });
// };

const fetchActiveCalories = async (
  range: RangeType
): Promise<Partial<UserData>> => {
  const { startDate, endDate } = getLastNDaysRange(7);

  try {
    const result = await aggregateGroupByDuration({
      recordType: "TotalCaloriesBurned",
      timeRangeFilter: {
        startTime: startDate.toISOString(),
        endTime: endDate.toISOString(),
        operator: "between",
      },
      timeRangeSlicer: { duration: "DAYS", length: 1 },
    });

    const res = result?.map(({ startTime, endTime, result }) => ({
      startDate: startTime,
      endDate: endTime,
      value: result?.ENERGY_TOTAL?.inKilocalories,
      id: generateIdUsingDates(startTime, endTime),
    }));

    console.log("calories data ----->", res);
    return { burnedCalories: res ?? [] };
  } catch (error) {
    console.log("ERROR fetching calories ---->", error);
    return { burnedCalories: [] };
  }
};

// const fetchSleep = (range: RangeType): Promise<Partial<UserData>> => {
//   const { startDate, endDate } = getSleepDateRange(range);

//   // Query with a buffer so we don’t miss overlapping sessions
//   const queryStart = new Date(startDate);
//   queryStart.setHours(0, 0, 0, 0);
//   const queryEnd = new Date(endDate);
//   queryEnd.setHours(23, 59, 59, 999);

//   return readRecords("SleepSession", {
//     timeRangeFilter: {
//       startTime: queryStart.toISOString(),
//       endTime: queryEnd.toISOString(),
//       operator: "between",
//     },
//   })
//     .then((result) => {
//       const totalSleepMs = result?.records?.reduce((sum, record) => {
//         const sessionStart = new Date(record.startTime);
//         const sessionEnd = new Date(record.endTime);

//         // Clip to actual target window (startDate → endDate)
//         const clippedStart =
//           sessionStart < startDate ? startDate : sessionStart;
//         const clippedEnd = sessionEnd > endDate ? endDate : sessionEnd;

//         if (clippedEnd > clippedStart) {
//           return sum + (clippedEnd.getTime() - clippedStart.getTime());
//         }
//         return sum;
//       }, 0);

//       const totalMinutes = Math.floor((totalSleepMs ?? 0) / 60000);
//       return { sleep: totalMinutes };
//     })
//     .catch((error) => {
//       console.log("ERROR fetching sleep ---->", error);
//       return {};
//     });
// };

const fetchSleep = async (range: RangeType): Promise<Partial<UserData>> => {
  const { startDate, endDate } = getLastNDaysRange(7);

  try {
    const result = await aggregateGroupByDuration({
      recordType: "SleepSession",
      timeRangeFilter: {
        startTime: startDate.toISOString(),
        endTime: endDate.toISOString(),
        operator: "between",
      },
      timeRangeSlicer: { duration: "DAYS", length: 1 },
    });

    const res = result?.map(({ startTime, endTime, result }) => ({
      startDate: startTime,
      endDate: endTime,
      value: result?.SLEEP_DURATION_TOTAL
        ? result.SLEEP_DURATION_TOTAL / 60
        : 0, // convert seconds → minutes
      id: generateIdUsingDates(startTime, endTime),
    }));

    return { sleep: res ?? [] };
  } catch (error) {
    console.log("ERROR fetching sleep ---->", error);
    return { sleep: [] };
  }
};

const fetchHeight = (
  startDateISO: string,
  endDateISO: string
): Promise<Partial<UserData>> =>
  readRecords("Height", {
    timeRangeFilter: {
      startTime: startDateISO,
      endTime: endDateISO,
      operator: "between",
    },
  })
    .then((result) => {
      const latestRecord = result?.records?.[result.records.length - 1];
      const heightInInches = latestRecord?.height?.inInches;
      console.log("height data ------>", heightInInches);
      return { heightInInches };
    })
    .catch((error) => {
      console.log("ERROR fetching height ---->", error);
      return {};
    });

const fetchWeight = (
  startDateISO: string,
  endDateISO: string
): Promise<Partial<UserData>> =>
  readRecords("Weight", {
    timeRangeFilter: {
      startTime: startDateISO,
      endTime: endDateISO,
      operator: "between",
    },
  })
    .then((result) => {
      const latestRecord = result?.records?.[result.records.length - 1];
      const weightInPounds = Math.round(latestRecord?.weight?.inPounds);
      console.log("weight data ------>", weightInPounds);
      return { weightInPounds };
    })
    .catch((error) => {
      console.log("ERROR fetching weight ---->", error);
      return {};
    });

export async function getCardioMinutes(
  range: RangeType
): Promise<WorkoutSummary> {
  const { startDate, endDate } = getDateRange(range);

  const resp = await readRecords("ExerciseSession", {
    timeRangeFilter: {
      operator: "between",
      startTime: startDate.toISOString(),
      endTime: endDate.toISOString(),
    },
  });

  const workouts = resp?.records ?? [];

  const cardioMinutes = workouts.reduce((sum, workout) => {
    if (CardioExercises.includes(workout.exerciseType)) {
      const start = new Date(workout.startTime).getTime();
      const end = new Date(workout.endTime).getTime();
      return sum + (end - start) / 60000;
    }
    return sum;
  }, 0);

  const status = calculateWorkoutStatus(cardioMinutes, range);
  console.log("cardio in mins------->", Math.round(cardioMinutes), status);
  return {
    exerciseInMinutes: 0,
    cardioInMinutes: Math.round(cardioMinutes),
    status,
  };
}

export async function getExerciseMinutes(
  range: RangeType
): Promise<{ totalMinutes: number; status: string }> {
  const { startDate, endDate } = getDateRange(range);

  const resp = await readRecords("ExerciseSession", {
    timeRangeFilter: {
      operator: "between",
      startTime: startDate.toISOString(),
      endTime: endDate.toISOString(),
    },
  });

  const workouts = resp?.records ?? [];
  console.log("workouts------>", workouts);
  const strengthMinutes = workouts.reduce((sum, workout) => {
    if (StrengthExercises.includes(workout.exerciseType)) {
      const start = new Date(workout.startTime).getTime();
      const end = new Date(workout.endTime).getTime();
      return sum + (end - start) / 60000;
    }
    return sum;
  }, 0);

  const status = calculateWorkoutStatus(strengthMinutes, range);
  console.log("exercise mis----->", Math.round(strengthMinutes), status);
  return {
    totalMinutes: Math.round(strengthMinutes),
    status,
  };
}

export const getLatestCardioFitness = async (
  range: RangeType
): Promise<VO2MaxResult> => {
  try {
    const { startDate, endDate } = getDateRange(range);

    const age = 30;
    const gender = "male";

    const response = await readRecords("Vo2Max", {
      timeRangeFilter: {
        operator: "between",
        startTime: startDate.toISOString(),
        endTime: endDate.toISOString(),
      },
    });

    const records = response?.records ?? [];

    if (!records.length) {
      return { value: 0, status: "Below Average" };
    }

    // Sort by `time` field instead of `startTime`
    const latest = records.sort(
      (a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()
    )[0];

    const value = latest.vo2MillilitersPerMinuteKilogram;
    const status = calculateVO2MaxStatus(value, age, gender);

    console.log("Latest VO2 Max:", value, status);
    return { value, status };
  } catch (error) {
    console.error("Error fetching VO2 Max:", error);
    return { value: 0, status: "Below Average" };
  }
};

export const getLatestHRV = async (
  range: RangeType
): Promise<RespiratoryRateResult> => {
  try {
    const { startDate, endDate } = getDateRange(range);

    const records = await readRecords("HeartRateVariabilityRmssd", {
      timeRangeFilter: {
        operator: "between",
        startTime: startDate.toISOString(),
        endTime: endDate.toISOString(),
      },
    });

    console.log("records------->HR", records);

    if (!records?.records?.length) {
      return { value: 0, status: "Below Average" };
    }

    // Sort by `time` to get the most recent entry
    const sorted = records?.records?.sort(
      (a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()
    );

    const latestValue = sorted[0].heartRateVariabilityMillis;
    const status = calculateHRVStatus(latestValue);
    console.log("HRV response------->", { value: latestValue, status });
    return { value: latestValue, status };
  } catch (error) {
    console.error("Error fetching HRV:", error);
    return { value: 0, status: "Below Average" };
  }
};

export const getLatestRespiratoryRate = async (
  range: RangeType
): Promise<RespiratoryRateResult> => {
  try {
    const { startDate, endDate } = getDateRange(range);

    const records = await readRecords("RespiratoryRate", {
      timeRangeFilter: {
        operator: "between",
        startTime: startDate.toISOString(),
        endTime: endDate.toISOString(),
      },
    });

    console.log("records------->HR", records);

    if (!records?.records?.length) {
      return { value: 0, status: "Below Average" };
    }

    // Sort by `time` to get the most recent entry
    const sorted = records?.records?.sort(
      (a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()
    );

    const latestValue = sorted[0].rate;
    const status = calculateRespiratoryRateStatus(latestValue);
    console.log("HRV response------->", { value: latestValue, status });
    return { value: latestValue, status };
  } catch (error) {
    console.error("Error fetching HRV:", error);
    return { value: 0, status: "Below Average" };
  }
};

export const getAverageWalkingHRA = async (
  range: RangeType
): Promise<RespiratoryRateResult> => {
  try {
    const { startDate, endDate } = getDateRange(range);

    const sessions = await readRecords("ExerciseSession", {
      timeRangeFilter: {
        operator: "between",
        startTime: startDate.toISOString(),
        endTime: endDate.toISOString(),
      },
    });
    console.log("sessions");
    const walkingSessions = sessions?.records?.filter(
      ({ exerciseType }) => exerciseType == ExerciseType.WALKING
    );

    if (!walkingSessions.length) {
      return { value: 0, status: "Below Average" };
    }

    let totalBPM = 0;
    let totalSamples = 0;

    // Step 2: Get HeartRate data during walking sessions
    for (const session of walkingSessions) {
      const heartRates = await readRecords("HeartRate", {
        timeRangeFilter: {
          operator: "between",
          startTime: session.startTime,
          endTime: session.endTime,
        },
      });

      heartRates?.records?.forEach((hr) => {
        hr.samples.forEach((sample) => {
          totalBPM += sample.beatsPerMinute;
          totalSamples += 1;
        });
      });
    }
    const average = totalSamples > 0 ? totalBPM / totalSamples : 0;
    const status = calculateRespiratoryRateStatus(average); // optionally use calculateHeartRateStatus()

    return { value: average, status };
  } catch (error) {
    console.error("Error fetching Walking HRA:", error);
    return { value: 0, status: "Below Average" };
  }
};

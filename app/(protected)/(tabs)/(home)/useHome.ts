import {
  _addUpdateAppleHealthData,
  _addUpdateCustomSleepData,
  _crossWeeklyCheckinCardApi,
  _fetchAppleHealthDetails,
  checkWeeklyPopupWeight,
  getAppConfigData,
  getMacronutrientsSummary,
  submitWeeklyWeight,
} from "@/api/apiFunctions";
import { APiGoalType } from "@/api/apiTypes";
import { apiKeys } from "@/constants/apiRoutes";
import { useAppleHealth } from "@/hooks/useAppleHealthData";
import { UserData } from "@/services/HealthService";
import { GoalType } from "@/services/HealthService.android";
import { RangeType } from "@/services/HealthService.ios";
import { useAuth } from "@/store/auth";
import { getDateRange, getSleepDateRange } from "@/utils/dateUtils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";

interface InputData {
  calories?: APiGoalType[];
  sleep?: APiGoalType[];
  steps?: APiGoalType[];
}

const sumValues = (data?: InputData) => {
  const sum = (arr?: APiGoalType[] | null) =>
    arr?.reduce((acc, item) => acc + (item?.value ?? 0), 0) ?? 0;

  return {
    totalCalories: sum(data?.calories),
    totalSleep: sum(data?.sleep),
    totalSteps: sum(data?.steps),
  };
};

export const useHome = (
  startDate: string,
  endDate: string,
  rangeType: RangeType
) => {
  const queryClient = useQueryClient();
  const syncTriggered = useRef(false);
  const [showWeightModal, setShowWeightModal] = useState(false);

  const { isAuthenticated, isOnboardingComplete, userId, setIsFree } = useAuth.getState();

  const { startDate: goalStartDate, endDate: goalEndDate } =
    getDateRange(rangeType);

  const { data: appConfigData } = useQuery({
    queryKey: [apiKeys.APP_CONFIG, userId],
    queryFn: () => getAppConfigData(userId!),
    enabled: isAuthenticated && isOnboardingComplete && !!userId,
  });

  useEffect(() => {
    setIsFree(appConfigData?.app_config?.is_free);
  }, [appConfigData]);

  // --- Weekly Macronutrients Chart ---
  const { data, isLoading } = useQuery({
    queryKey: [apiKeys.WEEKLY_CALORIES_SUMMARY_CHART, startDate, endDate],
    queryFn: () => getMacronutrientsSummary(startDate, endDate),
    enabled:
      isAuthenticated && isOnboardingComplete && !!startDate && !!endDate,
  });

  // --- Check-in Answers ---
  const { mutateAsync: handleSubmitCheckInAnswers } = useMutation({
    mutationFn: _crossWeeklyCheckinCardApi,
  });

  // --- Apple Health Goals ---
  const { data: goalsData, isLoading: goalsLoading } = useQuery({
    queryKey: [apiKeys.APPLE_HEALTH_GOALS, goalStartDate, goalEndDate],
    queryFn: () =>
      _fetchAppleHealthDetails({
        start_date: goalStartDate?.toISOString(),
        end_date: goalEndDate?.toISOString(),
      }),
  });

  const delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  const { data: shouldShowWeightPopup } = useQuery({
    queryKey: [apiKeys.CHECK_WEEKLY_WEIGHT_POPUP, startDate],
    queryFn: async () => {
      await delay(5500); // wait 5.5 seconds
      return checkWeeklyPopupWeight(startDate || "");
    },
    enabled: isAuthenticated && isOnboardingComplete && !!startDate,
  });

  const { mutateAsync: handleSubmitWeeklyWeight, isPending: isSubmittingWeight } = useMutation({
    mutationFn: ({ weekStartDate, weight }: { weekStartDate: string; weight: number }) =>
      submitWeeklyWeight(weekStartDate, weight),
    onSuccess: () => {
      // Invalidate the weight popup check query to prevent showing again
      queryClient.invalidateQueries({ 
        queryKey: [apiKeys.CHECK_WEEKLY_WEIGHT_POPUP, startDate] 
      });
      setShowWeightModal(false);
    },
    onError: (error) => {
      console.error("Error submitting weekly weight:", error);
    },
  });

  // --- Aggregate Goal Data ---
  const goalData = useMemo(
    () =>
      sumValues({
        calories: goalsData?.calories,
        sleep: goalsData?.sleep,
        steps: goalsData?.steps,
      }),
    [goalsData]
  );

  // --- Apple Health Sync ---
  const { mutateAsync: handleUpdateAppleHealthData } = useMutation({
    mutationFn: _addUpdateAppleHealthData,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiKeys.APPLE_HEALTH_GOALS] });
      queryClient.invalidateQueries({
        queryKey: [apiKeys.APPLE_HEALTH_SLEEP_GOALS],
      });
    },
  });

  async function handleUpdateHealthData(userData: UserData | void) {
    try {
      const renameIdToRecordId = (records: GoalType[]) =>
        records.map(({ id, ...rest }) => ({
          ...rest,
          record_id: id,
        }));

      if (userData) {
        await handleUpdateAppleHealthData({
          calories: renameIdToRecordId(userData.burnedCalories),
          sleep: renameIdToRecordId(userData.sleep),
          steps: renameIdToRecordId(userData.steps),
        });
      }
    } catch (error) {
      console.log("error updating health data:", error);
    }
  }

  const { fetchHealthData } = useAppleHealth({ range: "today" });

  useEffect(() => {
    syncTriggered.current = false;
  }, [goalStartDate?.toISOString(), goalEndDate?.toISOString()]);

  const refetchAppleHealthData = () => {
    fetchHealthData().then((userData) => {
      handleUpdateHealthData(userData);
    });
    if (userId) {
      queryClient.invalidateQueries({ queryKey: [apiKeys.APP_CONFIG, userId] });
    }
  };

   const handleWeightModalClose = () => {
    setShowWeightModal(false);
  };

  const handleWeightSubmit = async (weight: number) => {  
    await handleSubmitWeeklyWeight({
      weekStartDate: startDate,
      weight,
    });
  };

  useEffect(() => {
    refetchAppleHealthData();
  }, []);

   useEffect(() => {
    if (shouldShowWeightPopup?.show_popup === true) {
      setShowWeightModal(true);
    }
  }, [shouldShowWeightPopup]);

  // --- Custom Sleep Data ---
  const {
    mutateAsync: updateCustomSleepData,
    isPending: customSleepDataLoading,
  } = useMutation({
    mutationFn: _addUpdateCustomSleepData,
  });

  return {
    weeklyMacronutrientsGraphData: data,
    isLoadingMacroNutrientsGraphs: isLoading,
    handleSubmitCheckInAnswers,
    updateCustomSleepData,
    customSleepDataLoading,
    goalData,
    refetchAppleHealthData,
    goalsLoading,
    showWeightModal,
    handleWeightSubmit,
    handleWeightModalClose,
    isSubmittingWeight,
  };
};

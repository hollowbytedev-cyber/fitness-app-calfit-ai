import {
  _updateCurrentWeight,
  getCaloricDetailApi,
  getOnboardingData,
} from "@/api/apiFunctions";
import { useOnboarding } from "@/app/onboarding/useOnboarding";
import { apiKeys } from "@/constants/apiRoutes";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useNutritionDetails = () => {
  const queryClient = useQueryClient();

  const {
    handleUpdateOnboarding,
    updateOnboardingLoading,
    handleAddCaloricDetail,
    caloricDetailLoading,
  } = useOnboarding();

  const { data: caloricDetailsData, isLoading: caloricDetailsLoading } =
    useQuery({
      queryKey: [apiKeys.CALORIC_DETAILS],
      queryFn: getCaloricDetailApi,
      //   staleTime: 1000 * 60 * 5, // 5 minutes before data becomes stale
    });

  const { data: onboardingData, isLoading: isLoadingOnboarding } = useQuery({
    queryKey: [apiKeys.ONBOARDING],
    queryFn: () => getOnboardingData(),
  });

  const {
    mutateAsync: handleUpdateCurrentWeight,
    isPending: updateCurrentWeightLoading,
  } = useMutation({
    mutationFn: _updateCurrentWeight,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [apiKeys.GET_WEIGHT_GRAPH_DATA],
      });
    },
  });

  return {
    caloricDetailsData,
    caloricDetailsLoading,
    handleUpdateOnboarding,
    updateOnboardingLoading,
    handleAddCaloricDetail,
    addCaloricDetailsLoading: caloricDetailLoading,
    onboardingData,
    isLoadingOnboarding,
    handleUpdateCurrentWeight,
    updateCurrentWeightLoading,
  };
};

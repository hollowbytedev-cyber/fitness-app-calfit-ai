import { getOnboardingData } from "@/api/apiFunctions";
import { useOnboarding } from "@/app/onboarding/useOnboarding";
import { apiKeys } from "@/constants/apiRoutes";
import { useQuery } from "@tanstack/react-query";

export const useSettings = () => {
  const {
    handleUpdateOnboarding,
    updateOnboardingLoading,
    handleAddWorkout,
    addWorkoutLoading,
    handleAddCaloricDetail,
    caloricDetailLoading,
  } = useOnboarding();

  const { data: onboardingData, isLoading: isLoadingOnboarding } = useQuery({
    queryKey: [apiKeys.ONBOARDING],
    queryFn: () => getOnboardingData(),
  });

  return {
    isLoadingOnboarding,
    onboardingData,
    handleUpdateOnboarding,
    updateOnboardingLoading,
    handleAddWorkout,
    addWorkoutLoading,
    handleAddCaloricDetail,
    caloricDetailLoading,
  };
};

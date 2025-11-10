import {
  _updateCurrentWeight,
  addCaloricDetailApi,
  addOnboardingApi,
  addWorkoutApi,
  updateOnboardingApi,
} from "@/api/apiFunctions";
import { useMutation } from "@tanstack/react-query";
import { useNutritionDetails } from "../(protected)/(profile-stack)/nutrition-details/useNutritionDetails";
import { apiKeys } from "@/constants/apiRoutes";

export const useOnboarding = () => {
  const {
    mutateAsync: handleAddOnboarding,
    isPending: loading,
    error,
  } = useMutation({
    mutationFn: addOnboardingApi,
  });

  const {
    mutateAsync: handleUpdateOnboarding,
    isPending: updateOnboardingLoading,
    error: updateOnboardingError,
  } = useMutation({
    mutationFn: updateOnboardingApi,
  });

  const { mutateAsync: handleAddWorkout, isPending: addWorkoutLoading } =
    useMutation({
      mutationFn: addWorkoutApi,
    });

  const {
    mutateAsync: handleAddCaloricDetail,
    isPending: caloricDetailLoading,
    error: caloricDetailError,
  } = useMutation({
    mutationFn: addCaloricDetailApi,
  });

  const {
    mutateAsync: handleUpdateCurrentWeight,
    isPending: updateCurrentWeightLoading,
  } = useMutation({
    mutationFn: _updateCurrentWeight,
  });

  return {
    handleAddOnboarding,
    loading,
    error: error as Error | null,
    handleAddCaloricDetail,
    caloricDetailLoading,
    caloricDetailError,
    handleUpdateOnboarding,
    updateOnboardingLoading,
    updateOnboardingError,
    handleAddWorkout,
    addWorkoutLoading,
    handleUpdateCurrentWeight,
    updateCurrentWeightLoading,
  };
};

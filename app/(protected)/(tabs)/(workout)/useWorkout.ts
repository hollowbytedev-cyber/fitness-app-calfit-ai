import { getCustomWorkoutsList, getWorkoutDetailsApi, getWorkoutDetailsWithProgressionApi } from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useQuery } from "@tanstack/react-query";

export const useWorkout = () => {
  // const { data: workoutDetailsData, isLoading: workoutDetailsLoading } =
  //   useQuery({
  //     queryKey: [apiKeys.WORKOUT_DETAILS],
  //     queryFn: getWorkoutDetailsApi,
  //     staleTime: 1000 * 60 * 60 * 24, // 24 hours in milliseconds
  //   });

  const { data: customWorkoutsList, isLoading: customWorkoutLoading } =
    useQuery({
      queryKey: [apiKeys.CUSTOM_WORKOUT_LIST],
      queryFn: getCustomWorkoutsList,
      staleTime: 1000 * 60 * 60 * 24, // 24 hours in milliseconds
    });

  return {
    // workoutDetailsData,
    // workoutDetailsLoading,
    customWorkoutsList
  };
};


import { deleteWorkoutExerciseApi, getExerciseListApi, getLoggedWorkoutDetailsApi, getWorkoutDetailsWithProgressionApi, logWorkoutApi, reorderExercisesApi, substituteWorkoutExerciseApi, updateWorkoutWithManualExerciseApi } from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { mapWorkoutPlan } from "@/constants/workoutUtils";
import { useWorkoutPlan } from "@/store/workoutPlan";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import _ from "lodash";

interface LogWorkoutVariables {
  payload: any;
  workout_history_id?: string;
}

export const useStartWorkout = (
  workoutId: string | null,
  selectedDate: string,
  muscleGroup: string | undefined,
  substitutionName?: string
) => {
  const queryClient = useQueryClient();
  const { setWorkoutPlan, workoutPlan } = useWorkoutPlan((state) => state);

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const debouncedSetQuery = useRef(
    _.debounce((text) => {
      setDebouncedQuery(text);
    }, 400)
  ).current;

  useEffect(() => {
    debouncedSetQuery(query);
  }, [query]);

  const {
    data,
    isLoading: exerciseListLoading,
    error: exerciseListError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [apiKeys.EXERCISE_LIST, muscleGroup, debouncedQuery, substitutionName],
    queryFn: async ({ pageParam = 1 }) =>
      getExerciseListApi(muscleGroup, debouncedQuery, pageParam, 10, substitutionName),
    getNextPageParam: (lastPage) =>
      lastPage?.pagination?.has_next
        ? lastPage.pagination.current_page + 1
        : undefined,
    initialPageParam: 1,
    refetchOnWindowFocus: false,
  });

  const exerciseList = data?.pages.flatMap((page) => page.data || []) || [];
  const { mutate: handleLogWorkout, isPending: logWorkoutLoading } = useMutation<
    void,
    Error,
    LogWorkoutVariables & { onSuccess?: () => void }
  >({
    mutationFn: ({ payload, workout_history_id }) => logWorkoutApi({ payload, workout_history_id }),
    onSuccess: async (data, variables) => {
      queryClient.invalidateQueries({ queryKey: [apiKeys.LOGGED_WORKOUT_DETAILS, selectedDate] })
      if (variables.onSuccess) {
        variables.onSuccess();
      }
      if (workoutId) {
        const updatedWorkout = await getWorkoutDetailsWithProgressionApi(workoutId);
        const { workoutId: id, mappedData } = mapWorkoutPlan(updatedWorkout);
        setWorkoutPlan(id, mappedData);
      }
    },
  });

  const { data: workoutLoggedData, isLoading: workoutLoggedLoading } = useQuery({
    queryKey: [apiKeys.LOGGED_WORKOUT_DETAILS, selectedDate],
    queryFn: () => getLoggedWorkoutDetailsApi(workoutId, selectedDate),
    enabled: !!workoutId && !!selectedDate,
  });

  const {
    mutateAsync: updateWorkout,
    isPending: updateWorkoutLoading,
    error: updateWorkoutError,
  } = useMutation({
    mutationFn: async ({ payload }) => {
      return updateWorkoutWithManualExerciseApi(payload);
    },
    onSuccess: async (data, variables) => {
      if (variables.onSuccess) {
        variables.onSuccess();
      }
      if (workoutId) {
        const updatedWorkout = await getWorkoutDetailsWithProgressionApi(workoutId);
        const { workoutId: id, mappedData } = mapWorkoutPlan(updatedWorkout);
        setWorkoutPlan(id, mappedData);
      }
    },
    onError: (error) => {
      console.error("Error updating workout:", error);
    },
  });

  const {
    mutateAsync: deleteWorkoutExercise,
    isPending: deleteWorkoutExerciseLoading,
    error: deleteWorkoutExerciseError,
  } = useMutation({
    mutationFn: async ({ payload }) => {
      return deleteWorkoutExerciseApi(payload);
    },
    onSuccess: async (data, variables) => {
      if (variables.onSuccess) {
        variables.onSuccess();
      }
      if (workoutId) {
        const updatedWorkout = await getWorkoutDetailsWithProgressionApi(workoutId);
        const { workoutId: id, mappedData } = mapWorkoutPlan(updatedWorkout);
        setWorkoutPlan(id, mappedData);
      }
    },
    onError: (error) => {
      console.error("Error updating workout:", error);
    },
  });

  const {
    mutateAsync: substituteWorkoutExercise,
    isPending: substituteWorkoutExerciseLoading,
    error: substituteWorkoutExerciseError,
  } = useMutation({
    mutationFn: async ({ payload }) => {
      return substituteWorkoutExerciseApi(payload);
    },
    onSuccess: async (data, variables) => {
      if (variables.onSuccess) {
        variables.onSuccess();
      }
      if (workoutId) {
        const updatedWorkout = await getWorkoutDetailsWithProgressionApi(workoutId);
        const { workoutId: id, mappedData } = mapWorkoutPlan(updatedWorkout);
        setWorkoutPlan(id, mappedData);
      }
    },
    onError: (error) => {
      console.error("Error updating workout:", error);
    },
  });

  const {
    mutateAsync: reorderExercises,
    isPending: reorderExercisesLoading,
    error: reorderExercisesError,
  } = useMutation({
    mutationFn: async ({ payload }) => {
      return reorderExercisesApi(payload);
    },
    onSuccess: async (data, variables) => {
      if (variables.onSuccess) {
        variables.onSuccess();
      }
      if (workoutId) {
        const updatedWorkout = await getWorkoutDetailsWithProgressionApi(
          workoutId
        );
        const { workoutId: id, mappedData } = mapWorkoutPlan(updatedWorkout);
        setWorkoutPlan(id, mappedData);
      }
    },
    onError: (error) => {
      console.error("Error reordering exercises:", error);
    },
  });



  return {
    handleLogWorkout,
    logWorkoutLoading,
    workoutLoggedData,
    workoutLoggedLoading,

    // Exercise list + pagination
    exerciseList,
    exerciseListLoading,
    exerciseListError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,

    // Search
    query,
    setQuery,


    //workout update
    updateWorkout,
    updateWorkoutLoading,
    updateWorkoutError,

    //delete workout exercise

    deleteWorkoutExercise,
    deleteWorkoutExerciseLoading,
    deleteWorkoutExerciseError,

    //substitute workout exercise

    substituteWorkoutExercise,
    substituteWorkoutExerciseLoading,
    substituteWorkoutExerciseError,

    reorderExercises,
    reorderExercisesLoading,
    reorderExercisesError,
  };
};
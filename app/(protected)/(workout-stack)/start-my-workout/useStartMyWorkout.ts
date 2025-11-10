import {
  logWorkoutApi,
  updateCustomWorkoutApi,
  getExerciseListApi,
} from "@/api/apiFunctions";
import {
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";
import { apiKeys } from "@/constants/apiRoutes";
import { useEffect, useRef, useState } from "react";
import _ from "lodash";

export const useStartMyWorkout = (
  workoutId: string | null,
  selectedDate: string,
  muscleGroup?: string,
  substitutionName?: string
) => {
  const queryClient = useQueryClient();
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

  // Fetch exercises list for substitution
  const {
    data,
    isLoading: exerciseListLoading,
    error: exerciseListError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [
      apiKeys.EXERCISE_LIST,
      muscleGroup,
      debouncedQuery,
      substitutionName,
    ],
    queryFn: async ({ pageParam = 1 }) =>
      getExerciseListApi(
        muscleGroup,
        debouncedQuery,
        pageParam,
        10,
        substitutionName
      ),
    getNextPageParam: (lastPage) =>
      lastPage?.pagination?.has_next
        ? lastPage.pagination.current_page + 1
        : undefined,
    initialPageParam: 1,
    refetchOnWindowFocus: false,
  });

  const exerciseList = data?.pages.flatMap((page) => page.data || []) || [];

  const { mutate: handleLogWorkout, isPending: logWorkoutLoading } =
    useMutation({
      mutationFn: logWorkoutApi,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [apiKeys.workoutLogsList] });
      },
    });

  // Update custom workout mutation (for substitution)
  const {
    mutateAsync: handleUpdateWorkout,
    isPending: updateWorkoutLoading,
    error: updateWorkoutError,
  } = useMutation({
    mutationFn: async ({
      workoutId,
      payload,
    }: {
      workoutId: string;
      payload: any;
    }) => updateCustomWorkoutApi(workoutId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [apiKeys.workoutLogsList, "custom"],
      });
    },
    onError: (error) => {
      console.error("Error updating custom workout:", error);
    },
  });

  return {
    handleLogWorkout,
    logWorkoutLoading,
    handleUpdateWorkout,
    updateWorkoutLoading,
    updateWorkoutError,
    exerciseList,
    exerciseListLoading,
    exerciseListError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    query,
    setQuery,
  };
};

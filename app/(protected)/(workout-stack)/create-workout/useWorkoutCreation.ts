import { useState, useEffect, useRef } from "react";
import {
  useMutation,
  useInfiniteQuery,
  useQueryClient,
  useQuery,
} from "@tanstack/react-query";
import _ from "lodash";
import {
  createCustomWorkoutApi,
  getCustomWorkout,
  getExerciseListApi,
  logWorkoutApi,
  updateCustomWorkoutApi,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useLocalSearchParams } from "expo-router";

export const useWorkoutCreation = (muscleGroup, workoutNow) => {
  const queryClient = useQueryClient();
  const { isEditing, id } = useLocalSearchParams();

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
    queryKey: [apiKeys.EXERCISE_LIST, muscleGroup, debouncedQuery],
    queryFn: async ({ pageParam = 1 }) =>
      getExerciseListApi(muscleGroup, debouncedQuery, pageParam),
    getNextPageParam: (lastPage) =>
      lastPage?.pagination?.has_next
        ? lastPage.pagination.current_page + 1
        : undefined,
    initialPageParam: 1,
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    staleTime: 5 * 60 * 1000,
  });

  const exerciseList = data?.pages.flatMap((page) => page.data || []) || [];

  const {
    mutateAsync: createWorkout,
    isPending: createWorkoutLoading,
    error: createWorkoutError,
  } = useMutation({
    mutationFn: async (workoutData) => {
      return createCustomWorkoutApi(workoutData);
    },
    onSuccess: async (response, workoutData) => {
      queryClient.invalidateQueries({
        queryKey: [apiKeys.workoutLogsList, "custom"],
      });
      
      const newWorkoutId =
        response?.workout_id ||
        null;

      if (newWorkoutId && workoutNow) {
        try {
          const logPayload = {
            workout_id: newWorkoutId,
            day: new Date().toLocaleDateString("en-US", { weekday: "long" }),
            workout_name: workoutData?.workout_name,
            workout_source: "custom",
            exercises: [],
            cardio: [],
            created_at: new Date().toISOString(),
          };

          // Split exercises into cardio and non-cardio
          workoutData?.exercises?.forEach((ex) => {
            const setsArray = Array.isArray(ex.setsData) ? ex.setsData : [ex.setsData]; // normalize

            const formattedExercise = {
              name: ex.display_name,
              sets: setsArray.map((set) => ({
                reps: set.reps || "",
                weight: set.weight || "",
                isCompleted: !!set.isCompleted,
                rest: set.rest || "60 seconds",
                ...set,
              })),
            };

            if (ex.muscle_group?.includes("cardio")) {
              logPayload.cardio.push({
                name: formattedExercise?.name,
                duration: formattedExercise?.sets?.[0]?.duration ?? "0",
                isCompleted: formattedExercise?.sets?.[0]?.isCompleted ?? false
              });
            } else {
              logPayload.exercises.push({
                ...formattedExercise,
                sets: formattedExercise?.sets?.length > 0 ? formattedExercise.sets : [{
                  reps: "",
                  weight: "",
                  isCompleted: false,
                  rest: "60 seconds",
                }],
              });
            }
          });
          await logWorkoutApi({ payload: logPayload });
        } catch (error) {
          console.error("Error fetching workout details:", error);
        }
      } else {
        console.warn("No workout ID returned from create API");
      }
    },
    onError: (error) => {
      console.error("Error creating workout:", error);
    },
  });

  const {
    mutateAsync: updateWorkout,
    isPending: updateWorkoutLoading,
    error: updateWorkoutError,
  } = useMutation({
    mutationFn: async ({ workoutId, payload }) => {
      return updateCustomWorkoutApi(workoutId, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [apiKeys.workoutLogsList, "custom"],
      });      
      queryClient.invalidateQueries({
        queryKey: [apiKeys.WORKOUT_DETAILS, id],
      });
    },
    onError: (error) => {
      console.error("Error updating workout:", error);
    },
  });

  const {
    data: workoutDetails,
    isLoading: workoutDetailsLoading,
    error: workoutDetailsError,
  } = useQuery({
    queryKey: [apiKeys.WORKOUT_DETAILS, id],
    queryFn: () => getCustomWorkout(id),
    enabled: !!isEditing && !!id,
  });

  return {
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

    // Workout mutation
    createWorkout,
    createWorkoutLoading,
    createWorkoutError,

    // Workout details
    workoutDetails,
    workoutDetailsLoading,
    workoutDetailsError,

    updateWorkout,
    updateWorkoutLoading,
    updateWorkoutError,
  };
};

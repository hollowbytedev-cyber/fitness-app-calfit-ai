import {
    _fetchWorkoutLogs,
    getCustomWorkoutsList,
    deleteCustomWorkout,
    getCustomWorkoutsListPaginated,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import {
    useInfiniteQuery,
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

export const useMyWorkouts = () => {
    const queryClient = useQueryClient();

    // ✅ Fetch custom workout history
    const {
        data: customWorkoutHistory,
        isLoading: historyLoading,
        fetchNextPage:fetchNextHistoryPage,
        hasNextPage: hasNextHistoryPage,
        isFetchingNextPage:isFetchingNextHistoryPage,
    } = useInfiniteQuery({
        queryKey: [apiKeys.workoutLogsList, "history"],
        queryFn: ({ pageParam = 1, source = "custom" }) =>
            _fetchWorkoutLogs({ pageParam, source }),
        getNextPageParam: (lastPage) =>
            lastPage.pagination.has_next
                ? lastPage.pagination.current_page + 1
                : undefined,
        initialPageParam: 1,
    });

    // ✅ Fetch saved custom workouts
    const {
        data: customWorkoutsPages,
        isLoading: customWorkoutLoading,
        fetchNextPage: fetchNextWorkoutsPage,
        hasNextPage: hasNextWorkoutsPage,
        isFetchingNextPage: isFetchingNextWorkoutsPage,
    } = useInfiniteQuery({
        queryKey: [apiKeys.workoutLogsList, "custom"],
        queryFn: ({ pageParam = 1}) =>
            getCustomWorkoutsListPaginated(pageParam, 10),
        getNextPageParam: (lastPage) =>
            lastPage.pagination.has_next
                ? lastPage.pagination.current_page + 1
                : undefined,
        initialPageParam: 1,
    });

    const customWorkoutsList =
        customWorkoutsPages?.pages.flatMap((page) => page.data) || [];

    // ✅ Delete workout mutation
    const { mutate: handleDeleteWorkout, isPending: deletingWorkout } = useMutation({
        mutationFn: async (workoutId: string) => {
            return deleteCustomWorkout(workoutId);
        },
        onSuccess: () => {
            // Refetch the workouts after successful deletion
            queryClient.invalidateQueries({
                queryKey: [apiKeys.workoutLogsList, "custom"],
              });
        },
        onError: (error) => {
            console.error("Failed to delete workout:", error);
        },
    });

    return {
        customWorkoutLoading,
        customWorkoutsList,
        hasNextWorkoutsPage: hasNextWorkoutsPage,
        isFetchingNextWorkoutsPage: isFetchingNextWorkoutsPage,
        fetchNextWorkoutsPage,
        customWorkoutHistory,
        historyLoading,
        fetchNextHistoryPage,
        hasNextHistoryPage: hasNextHistoryPage,
        isFetchingNextHistoryPage: isFetchingNextHistoryPage,
        handleDeleteWorkout,
        deletingWorkout,
    };
};

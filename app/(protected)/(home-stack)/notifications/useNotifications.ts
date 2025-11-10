import {
    _getNotificationsList,
    _markNotificationOpened,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import {
    useInfiniteQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

export const useNotifications = () => {
    const queryClient = useQueryClient();

    const {
        data,
        isLoading,
        isRefetching,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        refetch,
    } = useInfiniteQuery({
        queryKey: [apiKeys.NOTIFICATIONS_LIST],
        queryFn: async ({ pageParam = 1 }) => {
            const response = await _getNotificationsList(pageParam);
            return response;
        },
        getNextPageParam: (lastPage) => {
            return lastPage?.pagination?.has_next
                ? lastPage.pagination.current_page + 1
                : undefined;
        },
        initialPageParam: 1,
        refetchOnMount: false,
        refetchOnReconnect: false,
        refetchOnWindowFocus: false,
    });

    const { mutate: markNotificationOpened, isPending: marking } = useMutation({
        mutationFn: async ({
            expo_ticket_id,
            user_id,
        }) => {
            return await _markNotificationOpened({
                expo_ticket_id,
                user_id,
            });
        },
        onSuccess: (data, variables) => {
            queryClient.setQueryData(
                [apiKeys.NOTIFICATIONS_LIST],
                (oldData) => {
                    if (!oldData) {
                        return oldData;
                    }
                    const newPages = oldData.pages.map((page) => ({
                        ...page,
                        // Immutably update the data array within each page
                        data: page.data.map((notification) =>
                            notification.expo_ticket_id === variables.expo_ticket_id
                                ? { ...notification, status: "Opened" }
                                : notification
                        ),
                    }));

                    return {
                        ...oldData,
                        pages: newPages,
                    };
                }
            );
        },
    });

    const notifications =
        data?.pages?.flatMap((page) => page?.data || []) || [];

    return {
        notifications,
        isLoading,
        isRefetching,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        refetch,
        markNotificationOpened,
        marking,
    };
};
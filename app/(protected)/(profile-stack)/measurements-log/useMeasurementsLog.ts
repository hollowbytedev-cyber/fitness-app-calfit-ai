import { _fetchMeasurements } from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useMeasurementsLog = () => {
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: [apiKeys.measurementList],
      queryFn: _fetchMeasurements,
      getNextPageParam: (lastPage) => {
        console.log("lastPage-----_>", lastPage);
        // Use API response to determine next page
        return lastPage.pagination.has_next
          ? lastPage.pagination.current_page + 1
          : undefined;
      },
      initialPageParam: 1,
    });

  return { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage };
};

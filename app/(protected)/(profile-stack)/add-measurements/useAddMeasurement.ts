import { _addMeasurement } from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useMeasurement = () => {
  const queryClient = useQueryClient();

  const { mutateAsync: addMeasurement, isPending: isLoadingAddMeasurement } =
    useMutation({
      mutationFn: _addMeasurement,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [apiKeys.measurementList] });
      },
    });

  return {
    addMeasurement,
    isLoadingAddMeasurement,
  };
};

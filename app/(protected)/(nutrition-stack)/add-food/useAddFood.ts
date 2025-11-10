import { addFoodApi } from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAddFood = () => {
  const queryClient = useQueryClient();

  const { mutateAsync: handleAddFood, isPending: addFoodLoading } = useMutation(
    {
      mutationFn: addFoodApi,
      onSuccess: () => {
        // queryClient.invalidateQueries({ queryKey: [apiKeys.FOOD_HISTORY] });
        // queryClient.invalidateQueries({ queryKey: [apiKeys.ACHIEVED_GOALS] });
      },
    }
  );

  return {
    handleAddFood,
    addFoodLoading,
  };
};

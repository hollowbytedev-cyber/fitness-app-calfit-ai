import {
  addFoodConsumptionApi,
  FoodData,
  getFoodDetailApi,
  updateFoodConsumptionApi,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { generateAllNormalizedServings } from "@/constants/foodUtils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export const useAddMeal = (foodId?: number) => {
  const queryClient = useQueryClient();
  const [foodDetailsData, setFoodDetailsData] = useState<FoodData>();

  const { data: apiFoodDetailsData, isLoading: foodDetailsLoading } = useQuery({
    queryKey: [apiKeys.FOOD_DETAIL, foodId],
    queryFn: () => getFoodDetailApi(foodId ?? 0),
    enabled: !!foodId,
  });

  const { mutateAsync: handleAddMeal, isPending: addMealLoading } = useMutation(
    {
      mutationFn: addFoodConsumptionApi,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [apiKeys.FOOD_HISTORY] });
        queryClient.invalidateQueries({ queryKey: [apiKeys.ACHIEVED_GOALS] });
        queryClient.invalidateQueries({
          queryKey: [apiKeys.WEEKLY_INTAKE_CALORIES],
        });
        queryClient.invalidateQueries({
          queryKey: [apiKeys.FOOD_HISTORY_LIST],
        });
        queryClient.invalidateQueries({
          queryKey: [apiKeys.WEEKLY_CALORIES_SUMMARY_CHART],
        });
      },
    }
  );

  const { mutateAsync: handleUpdateMeal, isPending: updateMealLoading } =
    useMutation({
      mutationFn: updateFoodConsumptionApi,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [apiKeys.FOOD_HISTORY] });
        queryClient.invalidateQueries({ queryKey: [apiKeys.ACHIEVED_GOALS] });
        queryClient.invalidateQueries({
          queryKey: [apiKeys.WEEKLY_INTAKE_CALORIES],
        });
        queryClient.invalidateQueries({
          queryKey: [apiKeys.FOOD_HISTORY_LIST],
        });
        queryClient.invalidateQueries({
          queryKey: [apiKeys.WEEKLY_CALORIES_SUMMARY_CHART],
        });
      },
    });

  useEffect(() => {
    const serving = apiFoodDetailsData?.servings?.serving?.[0];

    const originalServings = Array.isArray(
      apiFoodDetailsData?.servings?.serving
    )
      ? apiFoodDetailsData.servings.serving
      : [apiFoodDetailsData?.servings?.serving];

    // 🔁 Return only API data if metric_serving_unit is missing
    if (!serving?.metric_serving_unit) {
      setFoodDetailsData({
        ...apiFoodDetailsData,
        servings: {
          ...apiFoodDetailsData?.servings,
          serving: originalServings,
        },
      });
      return;
    }

    const normalizedServings = generateAllNormalizedServings(serving);
    console.log("normalizedServings--->", normalizedServings);

    if (!normalizedServings || normalizedServings.length === 0) {
      setFoodDetailsData({
        ...apiFoodDetailsData,
        servings: {
          ...apiFoodDetailsData?.servings,
          serving: originalServings,
        },
      });
      return;
    }

    const existingDescriptions = new Set(
      originalServings.map((s) => s?.serving_description?.toLowerCase().trim())
    );

    const uniqueNormalizedServings = normalizedServings.filter(
      (s) =>
        s.serving_description &&
        !existingDescriptions.has(s.serving_description.toLowerCase().trim())
    );

    if (uniqueNormalizedServings.length === 0) {
      setFoodDetailsData({
        ...apiFoodDetailsData,
        servings: {
          ...apiFoodDetailsData?.servings,
          serving: originalServings,
        },
      });
      return;
    }

    const updatedFoodDetails = {
      ...apiFoodDetailsData,
      servings: {
        ...apiFoodDetailsData?.servings,
        serving: [...originalServings, ...uniqueNormalizedServings],
      },
    };

    setFoodDetailsData(updatedFoodDetails);
    console.log(
      "Unique normalized serving units added:",
      uniqueNormalizedServings
    );
  }, [apiFoodDetailsData?.servings]);

  console.log("foodDetailsData----->yy", apiFoodDetailsData);
  return {
    handleAddMeal,
    addMealLoading,
    foodDetailsData: foodDetailsData,
    foodDetailsLoading,
    handleUpdateMeal,
    updateMealLoading,
  };
};

import { FoodSearch } from "@/components/food-search/FoodSearch";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { screenRoutes } from "@/constants/screenRoutes";
import { capitalizeFirstLetter } from "@/constants/stringUtils";
import { useThemedStyle } from "@/theme";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { styleProvider } from "./logFood.styles";
import { useLogFood } from "./useLogFood";
import { CustomView } from "@/components/custom-view/CustomView";
import { CustomText } from "@/components/custom-text/CustomText";

export type DefaultFoodItem = {
  food_id: string;
  food_name: string;
  food_description?: string;
  food_type?: "default";
  brand_name?: string;
};

export type CustomFoodItem = {
  food_id: string;
  food_name: string;
  food_description?: string;
  food_type: "custom";
  mealId: string;
  title: string;
  numberOfServings: number;
  servingSize: number;
  mealType: string;
  totalMealCalories: number;
  proteinIntake: number;
  fatsIntake: number;
  carbsIntake: number;
  fiberIntake: number;
  brand_name?: string;

  sugarIntake?: number;
  saturatedFatIntake?: number;
  polyunsaturatedFatIntake?: number;
  transFatIntake?: number;
  cholesterolIntake?: number;
  sodiumIntake?: number;
  potassiumIntake?: number;
  vitaminAIntake?: number;
  vitaminCIntake?: number;
  calciumIntake?: number;
  ironIntake?: number;
};

export type FoodListResponseType = DefaultFoodItem | CustomFoodItem;

export type AddMealRouteParams = {
  mealId: string;
  title: string;
  mealType: string;
  customFoodData?: {
    mealId: string;
    name: string;
    numberOfServings: number;
    servingSize: number;
    mealType: string;
    totalMealCalories: number;
    proteinIntake: number;
    fatsIntake: number;
    carbsIntake: number;
  };
};

const LogHistory = () => {
  const router = useRouter();
  const { mealType, selectedDate } = useLocalSearchParams<{
    mealType: string;
    selectedDate: string;
  }>();
  const styles = useThemedStyle(styleProvider);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const {
    foodListData,
    foodListLoading,
    foodConsumptionHistoryData,
    foodConsumptionHistoryLoading,
    searchFoodHistoryData,
  } = useLogFood(debouncedQuery);

  const memoizedListFoodData = useMemo(
    () =>
      foodListData?.map((item) => ({
        ...item,
        food_description: item?.brand_name
          ? item.brand_name + ", " + item?.food_description
          : item?.food_description,
      })),
    [foodListData]
  );

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(query);
    }, 1000);

    return () => {
      clearTimeout(timerId);
    };
  }, [query]);

  const handlePressItem = (item: FoodListResponseType) => {
    console.log("*******", item);
    const params: Record<string, string | undefined | boolean> = {
      brandName: item?.brand_name,
      mealId: item.food_id,
      title: item.food_name,
      mealType: mealType || "",
      dateCreated: selectedDate,
      skipApiCall: item?.food_id?.length > 10,
    };

    if (item.food_type === "custom") {
      // Stringify the complex object
      params.customFoodData = JSON.stringify({
        mealId: item.mealId,
        name: item.title,
        numberOfServings: item.numberOfServings,
        servingSize: item.servingSize,
        mealType: item.mealType,
        totalMealCalories: item.totalMealCalories / item.numberOfServings, //i am dividing it because in add-meal screen it automatically multiples again with number_of_servings
        proteinIntake: item.proteinIntake / item.numberOfServings,
        fatsIntake: item.fatsIntake / item.numberOfServings,
        carbsIntake: item.carbsIntake / item.numberOfServings,
        fiberIntake: item.fiberIntake / item.numberOfServings,

        sugarIntake: item?.sugarIntake / item.numberOfServings,
        saturatedFatIntake: item?.saturatedFatIntake / item.numberOfServings,
        polyunsaturatedFatIntake:
          item.polyunsaturatedFatIntake / item.numberOfServings,
        transFatIntake: item?.transFatIntake / item.numberOfServings,
        cholesterolIntake: item?.cholesterolIntake / item.numberOfServings,
        sodiumIntake: item?.sodiumIntake / item.numberOfServings,
        potassiumIntake: item?.potassiumIntake / item.numberOfServings,
        vitaminAIntake: item?.vitaminAIntake / item.numberOfServings,
        vitaminCIntake: item?.vitaminCIntake / item.numberOfServings,
        calciumIntake: item?.calciumIntake / item.numberOfServings,
        ironIntake: item?.ironIntake / item.numberOfServings,
      });
    }

    router.push({
      pathname: screenRoutes.ADD_MEAL,
      params,
    });
  };

  const customFoodData: FoodListResponseType[] = useMemo(() => {
    return (
      foodConsumptionHistoryData?.data?.food_details?.map(
        (item: FoodItemInfo) => {
          const calories = item.total_calroies ?? 0;
          const fat = item.fats ?? 0;
          const carbs = item.carbs ?? 0;
          const protein = item.protein ?? 0;
          const fiber = item.fiber ?? 0;
          return {
            brand_name: item?.brand_name,
            food_id: item.id,
            food_name: item.food_name,
            food_description: `${
              item?.brand_name ? item.brand_name + " " : ""
            }Per ${item.serving_size} - Calories: ${calories.toFixed(
              1
            )}kcal | Fat: ${fat.toFixed(1)}g | Carbs: ${carbs.toFixed(
              1
            )}g | Protein: ${protein.toFixed(1)}g`,
            food_type: "custom",
            mealId: item.id,
            title: item.food_name,
            numberOfServings: item.number_of_serving,
            servingSize: item.serving_size,
            mealType,
            totalMealCalories: calories,
            proteinIntake: protein,
            fatsIntake: fat,
            carbsIntake: carbs,
            fiberIntake: fiber,
          };
        }
      ) ?? []
    );
  }, [foodConsumptionHistoryData]);

  const searchFoodData =
    searchFoodHistoryData && Array.isArray(searchFoodHistoryData)
      ? (searchFoodHistoryData || []).map((item, index) => ({
          food_id: item.meal_id,
          food_name: item.description || "Unnamed Item",
          food_description: `${
            item?.brand_name ? item.brand_name + " " : ""
          }Per ${
            item.serving_size
          } - Calories: ${item?.total_meal_calories?.toFixed(
            1
          )}kcal | Fat: ${item?.fats_intake?.toFixed(
            1
          )}g | Carbs: ${item?.carbs_intake?.toFixed(
            1
          )}g | Protein: ${item?.protein_intake?.toFixed(1)}g`,

          food_type: "custom",
          mealId: item._id,
          title: item.description,
          numberOfServings: item.number_of_serving,
          servingSize: item.serving_size,
          mealType,
          totalMealCalories: item.total_meal_calories,
          proteinIntake: item.protein_intake,
          fatsIntake: item.fats_intake,
          carbsIntake: item.carbs_intake,
          fiberIntake: item.fiber_intake,
        }))
      : [];

  return (
    <Screen screenWithDefaultHorizontalPadding>
      <PrimaryHeader
        isShowRightBtn={false}
        title={capitalizeFirstLetter(mealType)}
      />

      <FoodSearch
        query={query}
        onChangeQuery={setQuery}
        debouncedQuery={debouncedQuery}
        searchFoodData={searchFoodData}
        foodListData={memoizedListFoodData}
        customFoodData={customFoodData}
        foodListLoading={foodListLoading}
        foodConsumptionHistoryLoading={foodConsumptionHistoryLoading}
        onPressItem={handlePressItem}
        selectedDate={selectedDate}
        mealType={"breakfast"}
        isFocused={isFocused}
        setIsFocused={setIsFocused}
      />

      <CustomView style={styles.emptyStateContainer}>
        <CustomText textColor="gray">
          Start typing to search for foods
        </CustomText>
      </CustomView>
    </Screen>
  );
};

export default LogHistory;

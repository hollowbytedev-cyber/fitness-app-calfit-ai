import { SVG } from "@/assets/svg/RootSVG";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomSwipeableItem } from "@/components/custom-swipeable-list/CustomSwipeableItem";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import DaysCalander from "@/components/days-calander/DaysCalander";
import { FoodItem } from "@/components/food-item/FoodItem";
import { FoodSearch } from "@/components/food-search/FoodSearch";
import { MealCard } from "@/components/meal-card/MealCard";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { WithProgress } from "@/components/with-progress/WithProgress";
import { screenRoutes } from "@/constants/screenRoutes";
import {
  capitalizeFirstLetter,
  formatNumber,
  getTotalServing,
} from "@/constants/stringUtils";
import { useBarcodeScanner } from "@/hooks/useBarcodeScanner";
import { handlePremiumFeature } from "@/utils/subscriptionCheck";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { useLocalSearchParams, useRouter } from "expo-router";
import { groupBy } from "lodash";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { FoodListResponseType } from "../log-food";
import { useLogFood } from "../log-food/useLogFood";
import { styleProvider } from "./mealBox.styles";
import { useMealPlan } from "./useMealPlan";
import { Card } from "@/components/card/Card";
import IconButton from "@/components/icon-button/IconButton";
import { LinearGradient } from "expo-linear-gradient";

// Types
type MealItem = {
  _id: string;
  description: string;
  serving_size: string;
  total_meal_calories: number;
  meals: string;
  number_of_serving: number;
  brand_name?: string;
};

type DefaultMeal = {
  title: string;
  desc: string;
};

type MealCardData = {
  title: string;
  description?: string;
  buttonText: string;
  totalCalories: number;
  items: FoodHistoryItem[];
};

export interface FoodHistoryItem {
  _id: string;
  brand_name: string | null;
  calcium: number | null;
  calories: number;
  carbs_intake: number;
  cholesterol: number | null;
  date_created: string;
  deleted: boolean;
  description: string;
  fats_intake: number;
  fiber_intake: number;
  id: string;
  iron: number | null;
  meal_id: string;
  meals: string;
  number_of_serving: number;
  polyunsaturated_fat: number | null;
  potassium: number | null;
  protein_intake: number;
  saturated_fat: number | null;
  serving_size: string;

  sodium: number | null;
  sugar: number | null;
  title: string;
  total_meal_calories: number;
  trans_fat: number | null;
  user_id: string;
  vitamin_a: number | null;
  vitamin_c: number | null;
}

// Constants
const DEFAULT_MEALS: DefaultMeal[] = [
  { title: "Breakfast", desc: "Add Breakfast to meal." },
  { title: "Lunch", desc: "Add Lunch to meal." },
  { title: "Dinner", desc: "Add Dinner to meal." },
  { title: "Snack", desc: "Add Snacks to meal." },
  // { title: "Exercise", desc: "Add Exercise to meal." },
  { title: "Water", desc: "Add Water to meal." },
];

const FoodBtn = ({
  onPress,
  label,
  icon,
  isLoading,
}: {
  onPress: () => void;
  label: string;
  icon: React.ReactNode;
  isLoading?: boolean;
}) => {
  const styles = useThemedStyle(styleProvider);
  return (
    <TouchableOpacity style={[styles.btn, styles.foodBtn]} onPress={onPress}>
      <WithProgress
        isLoading={isLoading ?? false}
        size="small"
        style={{ height: ss(20) }}
      >
        {icon}
      </WithProgress>
      <CustomText style={styles.btnLabel} numberOfLines={1}>
        {label}
      </CustomText>
    </TouchableOpacity>
  );
};

const MealPlan: React.FC = () => {
  const router = useRouter();
  const styles = useThemedStyle(styleProvider);

  const { selectedDate } = useLocalSearchParams<{ selectedDate: string }>();
  const [date, setDate] = useState(selectedDate);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const { handleBarcodeScan, customBarcodeLoading } = useBarcodeScanner(date);
  const [isFocused, setIsFocused] = useState(false);
  const [localMealCardsData, setLocalMealCardsData] = useState<MealCardData[]>(
    []
  );
  const [selectedMealType, setSelectedMealType] = useState();

  // API hooks
  const {
    foodHistoryData,
    foodHistoryLoading,
    caloricDetailsData,
    achievedGoalData,
    deleteFoodConsumption,
  } = useMealPlan(date);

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

  console.log("foodListData", foodListData);
  // Derived values
  const caloricGoalData = caloricDetailsData?.data?.[0];
  const goalAchievedData = achievedGoalData?.data;

  // Effects
  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedQuery(query), 800);
    return () => clearTimeout(timerId);
  }, [query]);

  useEffect(() => {
    if (!foodHistoryData?.data) {
      setLocalMealCardsData(
        DEFAULT_MEALS.map((meal) => ({
          title: meal.title,
          description: meal.desc,
          buttonText: `Add ${meal.title}`,
          totalCalories: 0,
          items: [],
        }))
      );
      return;
    }

    const grouped = groupBy<MealItem>(foodHistoryData.data, (entry) =>
      entry?.meals?.toLowerCase()
    );

    const updated = DEFAULT_MEALS.map((defaultMeal) => {
      const mealType = defaultMeal.title.toLowerCase();
      const items = grouped[mealType] || [];
      const hasItems = items.length > 0;

      const totalCalories = items.reduce(
        (sum, item) => sum + (item.total_meal_calories || 0),
        0
      );

      return {
        title: defaultMeal.title,
        description: hasItems ? undefined : defaultMeal.desc,
        buttonText: `Add ${defaultMeal.title}`,
        totalCalories,
        items: items.map((item) => ({
          ...item,
          id: item._id,
          title: item.description,
          description: `${item?.brand_name ? item.brand_name + ", " : ""
            }${getTotalServing(item.serving_size, item.number_of_serving)}`,
          calories: item.total_meal_calories,
        })),
      };
    });

    setLocalMealCardsData(updated);
  }, [foodHistoryData?.data]);

  const handleDeleteItem = async (
    mealIndex: number,
    itemIndex: number,
    item: { id: string }
  ) => {
    setLocalMealCardsData((prev) => {
      const updated = [...prev];
      const meal = updated[mealIndex];
      const filteredItems = meal.items.filter((_, idx) => idx !== itemIndex);
      const newTotal = filteredItems.reduce((sum, it) => sum + it.calories, 0);
      updated[mealIndex] = {
        ...meal,
        items: filteredItems,
        totalCalories: newTotal,
      };
      return updated;
    });

    try {
      await deleteFoodConsumption(item.id);
    } catch (error) {
      console.error("Failed to delete item:", error);
    }
  };

  const handleAddFood = (type: string) => {
    // console.log("type----->", type);
    setSelectedMealType(type);
    setIsFocused(true);
    // router.push({
    //   pathname: screenRoutes.LOG_FOOD,
    //   params: { mealType: type, selectedDate: date },
    // });
  };
  const handlePressItem = (item: FoodListResponseType) => {
    console.log("pressed item------>", item);
    const params: Record<string, string | undefined | boolean> = {
      mealId: item.food_id,
      title: item.food_name,
      mealType: selectedMealType,
      dateCreated: date,
      brandName: item?.brand_name,
      skipApiCall: item?.food_id?.length > 10, //it means the data is customly added
    };

    if (item.food_type === "custom") {
      params.customFoodData = JSON.stringify({
        mealId: item.mealId,
        name: item.title,
        numberOfServings: item.numberOfServings,
        servingSize: item.servingSize,
        mealType: item.mealType,
        totalMealCalories: item.totalMealCalories / item.numberOfServings,
        proteinIntake: item.proteinIntake / item.numberOfServings,
        fatsIntake: item.fatsIntake / item.numberOfServings,
        carbsIntake: item.carbsIntake / item.numberOfServings,
        fiberIntake: item.fiberIntake / item.numberOfServings,

        sugarIntake: (item?.sugarIntake || 0) / item.numberOfServings,
        saturatedFatIntake:
          (item?.saturatedFatIntake || 0) / item.numberOfServings,
        polyunsaturatedFatIntake:
          (item.polyunsaturatedFatIntake || 0) / item.numberOfServings,
        transFatIntake: (item?.transFatIntake || 0) / item.numberOfServings,
        cholesterolIntake:
          (item?.cholesterolIntake || 0) / item.numberOfServings,
        sodiumIntake: (item?.sodiumIntake || 0) / item.numberOfServings,
        potassiumIntake: (item?.potassiumIntake || 0) / item.numberOfServings,
        vitaminAIntake: (item?.vitaminAIntake || 0) / item.numberOfServings,
        vitaminCIntake: (item?.vitaminCIntake || 0) / item.numberOfServings,
        calciumIntake: (item?.calciumIntake || 0) / item.numberOfServings,
        ironIntake: (item?.ironIntake || 0) / item.numberOfServings,
      });
    }

    router.push({
      pathname: screenRoutes.ADD_MEAL,
      params,
    });
  };

  const handlePressFoodItem = (item: FoodHistoryItem) => {
    console.log("new item------>", item);
    const customFoodData = {
      mealId: item.meal_id,
      name: item.title,
      numberOfServings: item.number_of_serving,
      servingSize: item.serving_size,
      mealType: item.meals,
      totalMealCalories: item.total_meal_calories / item.number_of_serving,
      proteinIntake: item.protein_intake / item.number_of_serving,
      fatsIntake: item.fats_intake / item.number_of_serving,
      carbsIntake: item.carbs_intake / item.number_of_serving,
      fiberIntake: item.fiber_intake / item.number_of_serving,

      sugarIntake: (item?.sugar || 0) / item.number_of_serving,
      saturatedFatIntake: (item?.saturated_fat || 0) / item.number_of_serving,
      polyunsaturatedFatIntake:
        (item?.polyunsaturated_fat || 0) / item.number_of_serving,
      transFatIntake: (item?.trans_fat || 0) / item.number_of_serving,
      cholesterolIntake: (item?.cholesterol || 0) / item.number_of_serving,
      sodiumIntake: (item?.sodium || 0) / item.number_of_serving,
      potassiumIntake: (item?.potassium || 0) / item.number_of_serving,
      vitaminAIntake: (item?.vitamin_a || 0) / item.number_of_serving,
      vitaminCIntake: (item?.vitamin_c || 0) / item.number_of_serving,
      calciumIntake: (item?.calcium || 0) / item.number_of_serving,
      ironIntake: (item?.iron || 0) / item.number_of_serving,
    };

    router.push({
      pathname: screenRoutes.ADD_MEAL,
      params: {
        brandName: item?.brand_name,
        mealId: item.meal_id,
        title: item.title,
        mealType: item.meals,
        dateCreated: date,
        customFoodData: JSON.stringify(customFoodData),
        editMealId: item?.id,
        skipApiCall: item?.id?.length > 10, //it means the data is customly added
      },
    });
  };

  // Data transformations
  const customFoodData: FoodListResponseType[] = useMemo(() => {
    return (
      foodConsumptionHistoryData?.data?.food_details?.map(
        (item: FoodItemInfo) => {
          console.log("ITEM---------->", item);
          return {
            food_id: item.id,
            food_name: item.food_name,
            food_description: `${item?.brand_name ? item.brand_name + " " : ""
              }Per ${item.serving_size} - Calories: ${(
                item.total_calroies ?? 0
              ).toFixed(1)}kcal | Fat: ${(item.fats ?? 0).toFixed(
                1
              )}g | Carbs: ${(item.carbs ?? 0).toFixed(1)}g | Protein: ${(
                item.protein ?? 0
              ).toFixed(1)}g`,
            food_type: "custom",
            mealId: item.id,
            title: item.food_name,
            numberOfServings: item.number_of_serving,
            servingSize: item.serving_size,
            mealType: selectedMealType,
            totalMealCalories: item.total_calroies ?? 0,
            proteinIntake: item.protein ?? 0,
            fatsIntake: item.fats ?? 0,
            carbsIntake: item.carbs ?? 0,
            fiberIntake: item.fiber ?? 0,
          };
        }
      ) ?? []
    );
  }, [foodConsumptionHistoryData, selectedMealType]);

  const searchFoodData = useMemo(
    () =>
      searchFoodHistoryData && Array.isArray(searchFoodHistoryData)
        ? (searchFoodHistoryData || []).map((item) => ({
          food_id: item.meal_id,
          food_name: item.description || "Unnamed Item",
          food_description: `${item?.brand_name ? item.brand_name + " " : ""
            }Per ${item.serving_size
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
          mealType: selectedMealType,
          totalMealCalories: item.total_meal_calories,
          proteinIntake: item.protein_intake,
          fatsIntake: item.fats_intake,
          carbsIntake: item.carbs_intake,
          fiberIntake: item.fiber_intake,

          sugarIntake: item?.sugar,
          saturatedFatIntake: item?.saturated_fat,
          polyunsaturatedFatIntake: item?.polyunsaturated_fat,
          transFatIntake: item?.trans_fat,
          sodiumIntake: item?.sodium,
          potassiumIntake: item?.potassium,
          vitaminAIntake: item?.vitamin_a,
          vitaminCIntake: item?.vitamin_c,
          calciumIntake: item?.calcium,
          ironIntake: item?.iron,
        }))
        : [],
    [searchFoodHistoryData, selectedMealType]
  );

  // In your MealPlan component, modify the main return structure like this:
  return (
    <Screen
      screenWithDefaultHorizontalPadding
      containerStyle={styles.screenContainer}
    >
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <PrimaryHeader
          isShowRightBtn={false}
          onBackPress={() => {
            if (isFocused || debouncedQuery?.length > 0) {
              setIsFocused(false);
              setQuery("");
              setDebouncedQuery("");
              Keyboard.dismiss();
            } else {
              router.back();
            }
          }}
        />

        <DaysCalander
          selectedDate={date}
          onDateChange={setDate}
          containerStyle={styles.DaysCalanderContainer}
        >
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
            mealType={selectedMealType}
            isFocused={isFocused}
            setIsFocused={setIsFocused}
          />
          <CustomScrollView
            contentContainerStyle={styles.scrollContentContainer}
            showsVerticalScrollIndicator={false}
          >
            {!isFocused && debouncedQuery?.length <= 0 && (
              <>
                <TouchableOpacity
                  onPress={() => router.push("/nutrition-details")}
                >
                  <CaloriesSummary
                    goal={caloricGoalData?.caloric_goal ?? 0}
                    consumed={goalAchievedData?.total_calories_intake ?? 0}
                  />
                </TouchableOpacity>

                <CustomView style={styles.row}>
                  <FoodBtn
                    label="Barcode scan"
                    onPress={() => handlePremiumFeature(handleBarcodeScan)}
                    icon={<SVG.BarcodeIcon height={ss(20)} width={ss(20)} />}
                    isLoading={customBarcodeLoading}
                  />
                  {/* <FoodBtn
                    label="Voice input"
                    onPress={() => {}}
                    icon={<SVG.MicIcon height={ss(20)} width={ss(20)} />}
                  />
                  <FoodBtn
                    label="Scan food"
                    onPress={() => {}}
                    icon={<SVG.Scan height={ss(20)} width={ss(20)} />}
                  /> */}
                </CustomView>

                <WithProgress isLoading={foodHistoryLoading} centered>
                  {localMealCardsData.map((meal, mealIndex) => (
                    <MealCard
                      key={`${meal.title}-${mealIndex}`}
                      index={mealIndex}
                      title={capitalizeFirstLetter(meal.title)}
                      onPressAddFood={() =>
                        handleAddFood(meal.title.toLowerCase())
                      }
                      headerText={
                        meal.totalCalories
                          ? `${formatNumber(meal.totalCalories)}`
                          : undefined
                      }
                    >
                      {meal.items.map((item, itemIndex) => (
                        <CustomSwipeableItem
                          key={`${item.title}-${itemIndex}`}
                          onPressDelete={() =>
                            handleDeleteItem(mealIndex, itemIndex, item)
                          }
                        >
                          <FoodItem
                            name={item.title}
                            description={item.description}
                            calories={formatNumber(item.calories)}
                            onPress={() => handlePressFoodItem(item)}
                          />
                        </CustomSwipeableItem>
                      ))}
                    </MealCard>
                  ))}
                </WithProgress>
              </>
            )}
          </CustomScrollView>
        </DaysCalander>
      </KeyboardAvoidingView>
    </Screen>
  );
};

const CaloriesSummary = ({
  goal,
  consumed,
}: {
  goal: number;
  consumed: number;
}) => {
  const styles = useThemedStyle(styleProvider);
  const remaining = goal - consumed;
  const theme = useTheme();

  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      colors={[theme.pallet.yellow, theme.pallet.yellow]}
      style={styles.workoutGradientBorder}
    >
      <Card innerContainerStyle={styles.caloriesContainer}>
        <CustomText type="subtitle" fontWeight="semibold">
          Calories
        </CustomText>
        <CustomView style={[styles.row, styles.caloriesInfo]}>
          <CaloriesInfoItem label="Goal" value={goal} />
          <CaloriesInfoItem label="Consumed" value={consumed} type="consumed" />
          <CaloriesInfoItem label="Left" value={remaining} type="left" />
        </CustomView>
        <CustomView row spaceBetween style={styles.nutritionDetailsContainer}>
          <CustomView row centerContentVertically>
            <SVG.BowlIcon height={ss(24)} width={ss(24)} />
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.nutritionDetailsText}
            >
              Nutrition details
            </CustomText>
          </CustomView>
          <IconButton
            icon="chevron-right"
            pointerEvents="none"
            color={theme.pallet.yellow}
            size={ss(28)}
          />
        </CustomView>
      </Card>
    </LinearGradient>
  );
};

const CaloriesInfoItem = ({
  label,
  value,
  type,
}: {
  label: string;
  value: number | string;
  type?: "consumed" | "left";
}) => {
  const styles = useThemedStyle(styleProvider);
  return (
    <CustomView style={[styles.btn, styles.caloriesInfoContainer]}>
      <CustomText textColor="gray">{label}</CustomText>
      <CustomText
        type="subtitle"
        style={styles.subTitle}
        textColor={
          type == "consumed" ? "primary" : type === "left" ? "green" : "default"
        }
      >
        {formatNumber(value, true, true)}
      </CustomText>
    </CustomView>
  );
};

export default MealPlan;

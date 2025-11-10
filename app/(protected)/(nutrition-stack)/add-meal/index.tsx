import { Serving } from "@/api/apiFunctions";
import { CustomAnimatedView } from "@/components/anumated-view/AnimatedView";
import { BottomSheetDropdown } from "@/components/bottom-sheet-dropdown/BottomSheetDropdown";
import { CircularProgress } from "@/components/circular-progress/CircularProgress";
import { CustomKeyboardAwareScrollView } from "@/components/custom-keyboard-aware-scroll-view/CustomKeyboardAwareScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import { DatePickerField } from "@/components/date-picker-field/DatePickerField";
import { KeyboardAccessory } from "@/components/keyboard-accessory/KeyboardAccessory";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { WithProgress } from "@/components/with-progress/WithProgress";
import { WorkoutCounter } from "@/components/workout-counter/WorkoutCounter";
import { formatNumber } from "@/constants/stringUtils";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { getMacroPercentages } from "@/utils/assessmentUtils";
import { showErrorToast, showSuccessToast } from "@/utils/toastUtils";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Keyboard,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
} from "react-native";
import { styleProvider } from "./addMeal.styles";
import { useAddMeal } from "./useAddMeal";

export type ServingUnit = "g" | "cup" | "serving";
export type MealType =
  | "breakfast"
  | "lunch"
  | "dinner"
  | "snack"
  | "exercise"
  | "water";

export interface NutritionInfo {
  calories: number;
  fat: number;
  carbs: number;
  protein: number;
  fiber: number;
}

export interface Meal {
  name?: string;
  mealType: MealType;
  time: Date;
  nutritionInfo: NutritionInfo;
  servingSize: number;
  numberOfServings: number;
  unit: ServingUnit;
  servingId: string;
  fiberIntake?: number;
}

export type AddMealParams = {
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
    fiberIntake?: number;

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
};

const MEAL_TYPES: { label: string; value: MealType }[] = [
  { label: "Breakfast", value: "breakfast" },
  { label: "Lunch", value: "lunch" },
  { label: "Dinner", value: "dinner" },
  { label: "Snack", value: "snack" },
  // { label: "Exercise", value: "exercise" },
  { label: "Water", value: "water" },
];

type AddMealScreenParams = {
  mealId: string;
  title: string;
  mealType: string;
  dateCreated: string;
  customFoodData?: string;
  editMealId?: string;
  brandName?: string;
  skipApiCall?: any;
};

const AddMeal = () => {
  const router = useRouter();
  const {
    mealId,
    title,
    mealType,
    brandName,
    customFoodData,
    dateCreated,
    editMealId,
    skipApiCall,
  } = useLocalSearchParams<AddMealScreenParams>();
  const isSkipApiCall = skipApiCall === "true";

  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  const [selectedServing, setSelectedServing] = useState<Serving | null>(null);
  console.log("selectedServing", selectedServing);
  const [numberOfServings, setNumberOfServings] = useState(1);
  const [selectedMealType, setSelectedMealType] = useState<MealType>(
    mealType as MealType
  );
  const [selectedTime, setSelectedTime] = useState(new Date());

  const {
    addMealLoading,
    handleAddMeal,
    foodDetailsData,
    foodDetailsLoading,
    handleUpdateMeal,
    updateMealLoading,
  } = useAddMeal(!isSkipApiCall ? parseInt(mealId) : undefined);

  const [inputFocused, setInputFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);

  // Parse the customFoodData if it exists
  const parsedCustomFoodData = useMemo(() => {
    if (!customFoodData) return undefined;

    try {
      const data = JSON.parse(customFoodData);
      return {
        ...data,
        numberOfServings: Number(data.numberOfServings),
        servingSize: data.servingSize,
        totalMealCalories: Number(data.totalMealCalories),
        proteinIntake: Number(data.proteinIntake),
        fatsIntake: Number(data.fatsIntake),
        carbsIntake: Number(data.carbsIntake),
        fiberIntake: Number(data.fiberIntake) || 0,

        sugarIntake: Number(data?.sugarIntake) || 0,
        saturatedFatIntake: Number(data?.saturatedFatIntake) || 0,
        polyunsaturatedFatIntake: Number(data?.polyunsaturatedFatIntake) || 0,
        transFatIntake: Number(data.transFatIntake) || 0,
        cholesterolIntake: Number(data?.cholesterolIntake) || 0,
        sodiumIntake: Number(data?.sodiumIntake) || 0,
        potassiumIntake: Number(data?.potassiumIntake) || 0,
        vitaminAIntake: Number(data?.vitaminAIntake) || 0,
        vitaminCIntake: Number(data?.vitaminCIntake) || 0,
        calciumIntake: Number(data?.calciumIntake) || 0,
        ironIntake: Number(data?.ironIntake) || 0,
      };
    } catch (error) {
      console.error("Failed to parse customFoodData", error);
      return undefined;
    }
  }, [customFoodData]);

  // Set initial values when data loads
  useEffect(() => {
    if (parsedCustomFoodData) {
      setNumberOfServings(parsedCustomFoodData.numberOfServings || 1);
      setSelectedMealType(parsedCustomFoodData.mealType as MealType);
    }
  }, [parsedCustomFoodData]);

  // Set the selected serving when data loads
  useEffect(() => {
    // if (!isSkipApiCall) {
    //   setSelectedServing(
    //     parsedCustomFoodData?.foodDetailsData?.servings?.serving?.[0]
    //   );
    //   return;
    // }

    if (foodDetailsData?.servings?.serving?.length > 0) {
      // Find the serving that matches the custom food serving size if available
      const defaultServing = parsedCustomFoodData
        ? foodDetailsData?.servings?.serving?.find(
            (s) => s?.serving_description === parsedCustomFoodData?.servingSize
          )
        : foodDetailsData?.servings.serving[0];

      setSelectedServing(
        defaultServing || foodDetailsData?.servings?.serving?.[0]
      );
    }
  }, [foodDetailsData?.servings?.serving, parsedCustomFoodData]);

  // Generate dropdown options from available servings
  const getServingOptions = () => {
    if (isSkipApiCall) {
      return [
        {
          label: parsedCustomFoodData?.servingSize || "Serving",
          value: "custom-serving",
          data: {
            serving_description: parsedCustomFoodData?.servingSize || "Serving",
            calories: (parsedCustomFoodData?.totalMealCalories || 0).toString(),
            protein: (parsedCustomFoodData?.proteinIntake || 0).toString(),
            fat: (parsedCustomFoodData?.fatsIntake || 0).toString(),
            carbohydrate: (parsedCustomFoodData?.carbsIntake || 0).toString(),
            fiber: (parsedCustomFoodData?.fiberIntake || 0).toString(), // Add this line
          },
        },
      ];
    }

    if (!foodDetailsData) return [];

    return foodDetailsData?.servings?.serving?.map((serving) => ({
      label: serving?.serving_description,
      value: serving?.serving_id,
      data: serving,
    }));
  };

  // Calculate total nutrition based on servings
  const calculateTotal = (value: string | number): number => {
    if (!value) return 0;

    const numericValue = typeof value === "string" ? parseFloat(value) : value;
    return numericValue * numberOfServings;
  };

  // Handle serving selection change
  const handleServingChange = (servingId: string) => {
    if (!foodDetailsData) return;

    const selected = foodDetailsData.servings?.serving.find(
      (s) => s?.serving_id === servingId
    );
    if (selected) {
      setSelectedServing(selected);
    }
  };

  // Get the current serving data
  const currentServingData = useMemo(() => {
    if (isSkipApiCall) {
      return {
        serving_description: parsedCustomFoodData?.servingSize || "Serving",
        calories: (parsedCustomFoodData?.totalMealCalories || 0).toString(),
        protein: (parsedCustomFoodData?.proteinIntake || 0).toString(),
        fat: (parsedCustomFoodData?.fatsIntake || 0).toString(),
        carbohydrate: (parsedCustomFoodData?.carbsIntake || 0).toString(),
        fiber: (parsedCustomFoodData?.fiberIntake || 0).toString(), // Update this line

        // Newly added nutrients
        sugar: (parsedCustomFoodData?.sugarIntake || 0).toString(),
        saturated_fat: (
          parsedCustomFoodData?.saturatedFatIntake || 0
        ).toString(),
        polyunsaturated_fat: (
          parsedCustomFoodData?.polyunsaturatedFatIntake || 0
        ).toString(),
        trans_fat: (parsedCustomFoodData?.transFatIntake || 0)?.toString(),
        cholesterol: (parsedCustomFoodData?.cholesterolIntake || 0).toString(),
        sodium: (parsedCustomFoodData?.sodiumIntake || 0).toString(),
        potassium: (parsedCustomFoodData?.potassiumIntake || 0).toString(),
        vitamin_a: (parsedCustomFoodData?.vitaminAIntake || 0).toString(),
        vitamin_c: (parsedCustomFoodData?.vitaminCIntake || 0).toString(),
        calcium: (parsedCustomFoodData?.calciumIntake || 0).toString(),
        iron: (parsedCustomFoodData?.ironIntake || 0).toString(),
      };
    }

    return selectedServing;
  }, [selectedServing]);

  // Handle form submission
  const handleSubmit = async () => {
    if (!selectedMealType) {
      showErrorToast("Pick a meal type");
      return;
    }
    try {
      if (!currentServingData) return;

      const mealPayload = {
        mealId: mealId,
        // name: foodDetailsData?.food_name,
        name: isSkipApiCall
          ? parsedCustomFoodData?.name
          : foodDetailsData?.food_name,
        numberOfServings,
        servingSize: currentServingData?.serving_description,
        mealType: selectedMealType,
        brandName: brandName || foodDetailsData?.brand_name || null,
        totalMealCalories: calculateTotal(currentServingData?.calories || 0),
        proteinIntake: calculateTotal(currentServingData?.protein || 0),
        fatsIntake: calculateTotal(currentServingData?.fat || 0),
        carbsIntake: calculateTotal(currentServingData?.carbohydrate || 0),
        fiberIntake: calculateTotal(currentServingData?.fiber || 0),
        dateCreated,

        // Newly added nutrients
        sugarIntake: calculateTotal(currentServingData?.sugar || 0),
        saturatedFatIntake: calculateTotal(
          currentServingData?.saturated_fat || 0
        ),
        polyunsaturatedFatIntake: calculateTotal(
          currentServingData?.polyunsaturated_fat || 0
        ),
        transFatIntake: calculateTotal(currentServingData?.trans_fat || 0),
        cholesterolIntake: calculateTotal(currentServingData?.cholesterol || 0),
        sodiumIntake: calculateTotal(currentServingData?.sodium || 0),
        potassiumIntake: calculateTotal(currentServingData?.potassium || 0),
        vitaminAIntake: calculateTotal(currentServingData?.vitamin_a || 0),
        vitaminCIntake: calculateTotal(currentServingData?.vitamin_c || 0),
        calciumIntake: calculateTotal(currentServingData?.calcium || 0),
        ironIntake: calculateTotal(currentServingData?.iron || 0),
      };

      if (editMealId) {
        await handleUpdateMeal({
          foodConsumptionId: editMealId,
          payload: mealPayload,
        });
        showSuccessToast("Meal updated successfully");
      } else {
        await handleAddMeal(mealPayload);
        showSuccessToast("Meal added successfully");
      }
      router.dismiss(3);
    } catch (error) {
      console.error("Failed to add meal", error);
    }
  };

  const macrosPercentages = useMemo(() => {
    if (!currentServingData) return { carbs: 0, protein: 0, fat: 0 };

    return getMacroPercentages({
      carbs: parseFloat(currentServingData.carbohydrate) || 0,
      fat: parseFloat(currentServingData.fat) || 0,
      protein: parseFloat(currentServingData.protein) || 0,
      totalCalories: parseFloat(currentServingData.calories) || 0,
    });
  }, [currentServingData]);

  const isLoading = foodDetailsLoading;

  return (
    <>
      <Screen screenWithDefaultHorizontalPadding>
        <PrimaryHeader
          title={(title as string) ?? foodDetailsData?.food_name}
          isRightBtnDisabled={addMealLoading || updateMealLoading}
          isRightBtnLoading={addMealLoading || updateMealLoading}
          onPressRightBtn={handleSubmit}
        />
        <WithProgress isLoading={isLoading} centered>
          <CustomKeyboardAwareScrollView>
            <TouchableWithoutFeedback
              onPress={Keyboard.dismiss}
              accessible={false}
              style={styles.container}
            >
              <>
                <CustomAnimatedView index={1}>
                  <CustomView style={styles.fireContainer}>
                    <CircularProgress
                      label="Calories"
                      valueLeft={200}
                      totalValue={calculateTotal(
                        currentServingData?.calories || 0
                      )}
                      value={formatNumber(
                        calculateTotal(currentServingData?.calories || 0)
                      )}
                      arcCount={3}
                      size={ss(131)}
                      arcColor={theme.pallet.skip}
                      bgArcColor={theme.pallet.babyBlue}
                      gapAngle={0}
                      arcColors={[
                        { fg: theme.pallet.yellow, bg: theme.pallet.yellow },
                        {
                          fg: theme.pallet.aquaGreen,
                          bg: theme.pallet.aquaGreen,
                        },
                        { fg: theme.pallet.pink, bg: theme.pallet.pink },
                      ]}
                    />
                    <CustomText
                      style={styles.title}
                      fontWeight="semibold"
                      textAlignment="center"
                    >
                      {}
                    </CustomText>
                  </CustomView>
                </CustomAnimatedView>

                <CustomAnimatedView index={2}>
                  <CustomView style={[styles.row, styles.valuesContainer]}>
                    <NutritionStatItem
                      value={calculateTotal(currentServingData?.fat || 0)}
                      unit="g"
                      label="Fat"
                      percentage={macrosPercentages.fat}
                      type="fat"
                    />
                    <NutritionStatItem
                      value={calculateTotal(
                        currentServingData?.carbohydrate || 0
                      )}
                      unit="g"
                      label="Carbs"
                      percentage={macrosPercentages.carbs}
                      type="carbs"
                    />
                    <NutritionStatItem
                      value={calculateTotal(currentServingData?.protein || 0)}
                      unit="g"
                      label="Protein"
                      percentage={macrosPercentages.protein}
                      type="protein"
                    />
                    <NutritionStatItem
                      value={calculateTotal(currentServingData?.fiber || 0)}
                      unit="g"
                      label="Fiber"
                      type="fiber"
                    />
                  </CustomView>
                </CustomAnimatedView>

                <CustomAnimatedView index={3}>
                  <BottomSheetDropdown
                    label="Serving Size"
                    arrowType="bottom"
                    snapPoints={["35%"]}
                    items={getServingOptions()}
                    selectedValues={
                      isSkipApiCall
                        ? "custom-serving"
                        : selectedServing?.serving_id
                    }
                    onSelect={handleServingChange}
                    placeholder="Select Serving Size"
                  />
                </CustomAnimatedView>

                <CustomAnimatedView index={4}>
                  <WorkoutCounter
                    containerStyle={styles.servingCounter}
                    count={numberOfServings}
                    onChange={setNumberOfServings}
                    unit={""}
                    label="Number of Servings"
                    isSmallUnit
                    allowTextInput
                    ref={inputRef}
                    onFocus={() => setInputFocused(true)}
                    onBlur={() => setInputFocused(false)}
                  />
                </CustomAnimatedView>

                <CustomAnimatedView index={5}>
                  <CustomView style={[styles.row, styles.servingCounter]}>
                    <CustomView style={styles.col}>
                      <DatePickerField
                        mode="time"
                        label="Time"
                        onDateChange={setSelectedTime}
                        value={selectedTime}
                        disabled
                        isPremium
                      />
                    </CustomView>

                    <CustomView style={styles.col}>
                      <BottomSheetDropdown
                        label="Meal"
                        arrowType="bottom"
                        snapPoints={["50%"]}
                        items={MEAL_TYPES}
                        selectedValues={selectedMealType}
                        onSelect={(value) =>
                          setSelectedMealType(value as MealType)
                        }
                        placeholder="Meal Type"
                      />
                    </CustomView>
                  </CustomView>
                </CustomAnimatedView>
              </>
            </TouchableWithoutFeedback>
          </CustomKeyboardAwareScrollView>
        </WithProgress>
      </Screen>
      {Platform.OS === "ios" && (
        <KeyboardAccessory
          visible={inputFocused}
          onDone={() => {
            inputRef.current?.blur();
          }}
        />
      )}
    </>
  );
};

export default AddMeal;

interface NutritionStatItemProps {
  value: number;
  unit: string;
  label: string;
  percentage?: number;
  type: "fat" | "carbs" | "protein" | "fiber";
}

const NutritionStatItem: React.FC<NutritionStatItemProps> = ({
  value,
  unit,
  label,
  percentage,
  type,
}) => {
  const styles = useThemedStyle(styleProvider);
  return (
    <CustomView>
      {percentage && (
        <CustomText
          type="small"
          textAlignment="center"
          textColor="gray"
          style={
            type === "fat"
              ? styles.fat
              : type === "carbs"
              ? styles.carbs
              : type === "protein"
              ? styles.protein
              : styles.fiber
          }
        >
          {percentage}%
        </CustomText>
      )}
      <CustomText fontWeight="semibold" type="secondaryDefault">
        {value.toFixed(1)}
        <CustomText type="small" textColor="gray">
          {unit}
        </CustomText>
      </CustomText>
      <CustomText type="small" textAlignment="center" textColor="gray">
        {label}
      </CustomText>
    </CustomView>
  );
};

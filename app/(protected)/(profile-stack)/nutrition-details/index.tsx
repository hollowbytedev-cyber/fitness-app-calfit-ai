import { BottomSheetDropdown } from "@/components/bottom-sheet-dropdown/BottomSheetDropdown";
import { BottomInputPicker } from "@/components/bottom-text-input/BottomInputPicker";
import { BottomWeightPicker } from "@/components/bottom-weight-picker/BottomWeightPicker";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import SelectContainer from "@/components/select-container/SelectContainer";
import { apiKeys } from "@/constants/apiRoutes";
import { formatNumber } from "@/constants/stringUtils";
import { useAuth } from "@/store/auth";
import { useThemedStyle } from "@/theme";
import {
  ActivityLevel,
  generateUserNutritionData,
} from "@/utils/assessmentUtils";
import { activityLevelOptions } from "@/utils/constants";
import { showSuccessToast } from "@/utils/toastUtils";
import { useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert } from "react-native";
import { styleProvider } from "./nutritionDetails.styles";
import { useNutritionDetails } from "./useNutritionDetails";
import { format } from "date-fns";

function calculateMacroPercentages(
  proteinGrams: number,
  carbsGrams: number,
  fatsGrams: number
) {
  const CALORIES_PER_GRAM = {
    protein: 4,
    carbs: 4,
    fats: 9,
  };

  // Step 1: Calculate calories from each macronutrient
  const proteinCalories = proteinGrams * CALORIES_PER_GRAM.protein;
  const carbsCalories = carbsGrams * CALORIES_PER_GRAM.carbs;
  const fatsCalories = fatsGrams * CALORIES_PER_GRAM.fats;

  // Step 2: Total calories
  const totalCalories = proteinCalories + carbsCalories + fatsCalories;

  // Step 3: Calculate percentages
  if (totalCalories === 0) {
    return {
      totalCalories: 0,
      percentages: {
        protein: "0",
        carbs: "0",
        fats: "0",
      },
      calories: {
        protein: 0,
        carbs: 0,
        fats: 0,
      },
    };
  }

  const proteinPercent = (proteinCalories / totalCalories) * 100;
  const carbsPercent = (carbsCalories / totalCalories) * 100;
  const fatsPercent = (fatsCalories / totalCalories) * 100;

  return {
    totalCalories,
    percentages: {
      protein: proteinPercent.toFixed(0),
      carbs: carbsPercent.toFixed(0),
      fats: fatsPercent.toFixed(0),
    },
    calories: {
      protein: proteinCalories,
      carbs: carbsCalories,
      fats: fatsCalories,
    },
  };
}
function getGramsFromCaloriesPercentage(
  caloricGoal: number,
  percentage: number,
  calPerGram: number
) {
  return +((caloricGoal * (percentage / 100)) / calPerGram).toFixed(2);
}

const NutritionDetails = () => {
  const queryClient = useQueryClient();
  const styles = useThemedStyle(styleProvider);
  const {
    caloricDetailsData,
    caloricDetailsLoading,
    handleUpdateOnboarding,
    updateOnboardingLoading,
    handleAddCaloricDetail,
    addCaloricDetailsLoading,
    onboardingData,
    handleUpdateCurrentWeight,
    isLoadingOnboarding,
  } = useNutritionDetails();

  const caloricGoalData = caloricDetailsData?.data?.[0];
  const {} = useLocalSearchParams<{
    onboardingData: string;
  }>();

  const parsedOnboardingData = onboardingData;
  console.log("parsedOnboardingData", onboardingData);
  const [data, setData] = useState({
    activity_level: "",
    weight: 0,
    currentWeight: 0,
    target_weight: 0,
    caloric_goal: 0,
    macronutrient_goal: {
      protein_intake_goal: 0,
      carbs_intake_goal: 0,
      fats_intake_goal: 0,
    },
    protein_percent: 0,
    carbs_percent: 0,
    fats_percent: 0,
  });
  console.log("parsedOnboardingData", parsedOnboardingData);
  useEffect(() => {
    const protein = caloricGoalData?.macronutrient_goal?.protein_intake_goal ?? 0;
    const carbs = caloricGoalData?.macronutrient_goal?.carbs_intake_goal ?? 0;
    const fats = caloricGoalData?.macronutrient_goal?.fats_intake_goal ?? 0;

    const { percentages } = calculateMacroPercentages(protein, carbs, fats);

    setData({
      activity_level: onboardingData?.activity_level ?? "",
      weight: onboardingData?.weight ?? 0,
      currentWeight:
        onboardingData?.latest_weight?.current_weight ??
        onboardingData?.weight ??
        0,
      target_weight: onboardingData?.target_weight ?? onboardingData?.weight ?? 0,
      caloric_goal: caloricGoalData?.caloric_goal ?? 0,
      macronutrient_goal: {
        protein_intake_goal: protein,
        carbs_intake_goal: carbs,
        fats_intake_goal: fats,
      },
      protein_percent: parseFloat(percentages.protein ?? "0"),
      carbs_percent: parseFloat(percentages.carbs ?? "0"),
      fats_percent: parseFloat(percentages.fats ?? "0"),
    });
  }, [caloricGoalData, onboardingData]);



  const handleSave = async () => {
    try {
      console.log(
        "test-------------->",
        data.weight !== parsedOnboardingData?.weight,
        data.weight,
        parsedOnboardingData?.weight
      );

      if (
        data.currentWeight !==
        parsedOnboardingData?.latest_weight?.current_weight
      ) {
        await handleUpdateCurrentWeight({
          current_weight: data.currentWeight,
        });
      }
      const date = new Date();
      const { BMR, TDEE } = generateUserNutritionData({
        ...parsedOnboardingData,
        activityLevel: data.activity_level,
        weight: data.weight,
      });
      const { userId } = useAuth.getState();

      const caloricDetailPayload = {
        userId: userId ?? "",
        BMR,
        TDEE,
        caloricGoal: data?.caloric_goal,
        proteinIntakeGoal: data?.macronutrient_goal.protein_intake_goal,
        carbsIntakeGoal: data?.macronutrient_goal.carbs_intake_goal,
        fatsIntakeGoal: data?.macronutrient_goal.fats_intake_goal,
        date: date.toISOString(),
        fiberIntakeGoal: parsedOnboardingData?.gender === "Male" ? 30 : 20,
      };
      handleAddCaloricDetail(caloricDetailPayload);

      await Promise.all([
        handleUpdateOnboarding({
          ...parsedOnboardingData,
          activity_level: data?.activity_level,
          weight: data?.weight,
          target_weight: data?.target_weight,
        }),
        handleAddCaloricDetail(caloricDetailPayload),
      ]);

      queryClient.invalidateQueries({ queryKey: [apiKeys.CALORIC_DETAILS] });
      queryClient.invalidateQueries({ queryKey: [apiKeys.ONBOARDING] });
      showSuccessToast("Micronutrient details have been updated successfully.");
    } catch (error) { }
  };

  console.log("caloricDetailsData", caloricGoalData);
  return (
    <Screen screenWithDefaultHorizontalPadding>
      <PrimaryHeader title="Nutrition Details" isShowRightBtn={false} />
      <CustomText textColor="gray" style={styles.title}>
        Weight Goals
      </CustomText>
      <SelectContainer
        onPress={() => { }}
        title="Starting Weight"
        arrowType="right"
        rightLabel={`${parsedOnboardingData?.weight}${parsedOnboardingData?.units === "Metric" ? "kg" : "lbs"
          } on ${format(parsedOnboardingData?.created_at, "MMMM d, yyyy")}`}
        containerStyle={styles.container}
        hideRightIcon
        // titleStyle={styles.leftTitle}
        rightLabelStyle={styles.rightLabelStyle}
      />
      <BottomWeightPicker
        containerStyle={styles.container}
        label="Current Weight"
        onValueChange={(weightInLbs) => {
          setData((prev) => ({
            ...prev,
            currentWeight: parseInt(weightInLbs),
          }));
        }}
        onClose={function (): void { }}
        initialValue={data.currentWeight}
        rightLabelStyle={styles.rightLabelStyle}
        unit={onboardingData?.units?.toLocaleLowerCase()}
      // disabled
      />
      <BottomWeightPicker
        // disabled
        containerStyle={styles.container}
        label="Goal Weight"
        onValueChange={(weightInLbs) => {
          setData((prev) => ({
            ...prev,
            target_weight: parseInt(weightInLbs),
          }));
        }}
        onClose={function (): void { }}
        initialValue={data.target_weight}
        rightLabelStyle={styles.rightLabelStyle}
        unit={onboardingData?.units?.toLocaleLowerCase()}
      />
      <BottomSheetDropdown
        buttonTitle="Activity Level"
        arrowType="right"
        snapPoints={["45%"]}
        items={activityLevelOptions}
        selectedValues={data.activity_level}
        onSelect={(selectedValue: ActivityLevel) => {
          Alert.alert(
            "Confirm Change",
            "Are you sure you want to change your activity level? This will reset your calorie goal.",
            [
              {
                text: "Cancel",
                style: "cancel",
              },
              {
                text: "Confirm",
                onPress: () => {
                  const { MACROS } = generateUserNutritionData({
                    ...parsedOnboardingData,
                    activityLevel: data.activity_level,
                    weight: data.weight,
                  });
                  const { percentages } = calculateMacroPercentages(
                    MACROS.protein,
                    MACROS.carbs,
                    MACROS.fat
                  );

                  setData((prev) => ({
                    ...prev,
                    caloric_goal: MACROS.calories,
                    activity_level: selectedValue,
                    macronutrient_goal: {
                      carbs_intake_goal: MACROS.carbs,
                      fats_intake_goal: MACROS.fat,
                      protein_intake_goal: MACROS.protein,
                    },
                    protein_percent: parseFloat(percentages.protein),
                    carbs_percent: parseFloat(percentages.carbs),
                    fats_percent: parseFloat(percentages.fats),
                  }));

                  // setData((prev) => ({
                  //   ...prev,
                  //   activity_level: selectedValue,
                  // }));
                  // console.log(selectedValue, "selected Value");
                },
              },
            ]
          );
        }}
        containerStyle={styles.container}
        leftTitleStyle={styles.leftTitle}
        rightLabelStyle={styles.rightLabelStyle}
      />
      <CustomText textColor="gray" style={styles.title}>
        Calories Goal
      </CustomText>

      <BottomInputPicker
        label="Calories"
        onValueChange={(val) => {
          const newCalories = parseInt(val);
          if (isNaN(newCalories)) return;

          const proteinGrams = getGramsFromCaloriesPercentage(
            newCalories,
            data.protein_percent,
            4 //4g calories in 1g calories
          );
          const carbsGrams = getGramsFromCaloriesPercentage(
            newCalories,
            data.carbs_percent,
            4 //4g calories in 1g carbs
          );
          const fatsGrams = getGramsFromCaloriesPercentage(
            newCalories,
            data.fats_percent,
            9 //9g calories in 1g fat
          );

          setData((prev) => ({
            ...prev,
            caloric_goal: newCalories,
            macronutrient_goal: {
              ...prev.macronutrient_goal,
              protein_intake_goal: proteinGrams,
              carbs_intake_goal: carbsGrams,
              fats_intake_goal: fatsGrams,
            },
          }));
        }}
        onClose={() => console.log("Closed")}
        placeholder="Enter Calories"
        initialValue={data.caloric_goal.toString()}
        keyboardType="numeric"
        containerStyle={styles.container}
        rightLabelStyle={styles.rightLabelStyle}
      />

      <SelectContainer
        onPress={() => { }}
        title={`Carbohydrates: ${formatNumber(
          data.macronutrient_goal.carbs_intake_goal,
          true,
          true
        )} g`}
        arrowType="right"
        rightLabel={`${data.carbs_percent.toFixed(0)}%`}
        containerStyle={styles.container}
        hideRightIcon
        rightLabelStyle={styles.rightLabelStyle}
      />
      <SelectContainer
        onPress={() => { }}
        title={`Protein: ${formatNumber(
          data.macronutrient_goal.protein_intake_goal,
          true,
          true
        )} g`}
        arrowType="right"
        rightLabel={`${data.protein_percent.toFixed(0)}%`}
        containerStyle={styles.container}
        hideRightIcon
        rightLabelStyle={styles.rightLabelStyle}
      />
      <SelectContainer
        onPress={() => { }}
        title={`Fat:  ${formatNumber(
          data.macronutrient_goal.fats_intake_goal,
          true,
          true
        )} g`}
        arrowType="right"
        rightLabel={`${data.fats_percent.toFixed(0)}%`}
        containerStyle={styles.container}
        hideRightIcon
        rightLabelStyle={styles.rightLabelStyle}
      />
      <CustomView style={styles.bottomContainer}>
        <CustomButton
          title={"Save"}
          onPress={handleSave}
          isLoading={updateOnboardingLoading || addCaloricDetailsLoading}
        />
      </CustomView>
    </Screen>
  );
};

export default NutritionDetails;

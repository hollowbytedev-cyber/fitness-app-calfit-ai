import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { TouchableOpacity } from "react-native";

import { SVG } from "@/assets/svg/RootSVG";
import { PlusToTickButton } from "@/components/animated-plus-to-tick-button/AnimatedPlusToTickButton";
import { CustomAnimatedView } from "@/components/anumated-view/AnimatedView";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import EmptyComponent from "@/components/empty-component/EmptyComponent";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { WithProgress } from "@/components/with-progress/WithProgress";

import { screenRoutes } from "@/constants/screenRoutes";
import {
  capitalizeFirstLetter,
  getTotalServing,
} from "@/constants/stringUtils";
import { ss, useTheme, useThemedStyle } from "@/theme";

import { styleProvider } from "./foodHistory.styles";
import { useFoodHistory } from "./useFoodHistory";
import { FoodListResponseType } from "../log-food";
import { FoodHistoryItem } from "@/api/apiFunctions";
import { useCamera } from "@/components/camera/CameraProvider";
import { CameraMode } from "expo-camera";
import { ScanResult } from "@/components/camera/cameraTypes";
import { showErrorToast } from "@/utils/toastUtils";
import { useDeepEffect } from "@/utils/useDeepEffect";
import { handlePremiumFeature } from "@/utils/subscriptionCheck";

export interface FormattedFoodItem {
  id: string;
  title: string;
  subtitle: string;
  mealId: string;
  numberOfServings: number;
  servingSize: string;
  mealType: string;
  totalMealCalories: number;
  proteinIntake: number;
  fatsIntake: number;
  carbsIntake: number;
  fiberIntake: number;
}

const FoodHistory = () => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  const router = useRouter();
  const { mealType, selectedDate } = useLocalSearchParams<{
    mealType: string;
    selectedDate: string;
  }>();
  const [barcode, setBarcode] = useState<number>();

  const {
    foodHistoryData,
    foodHistoryLoading,
    handleAddMeal,
    barCodeData,
    isLoadingBarCodeData,
  } = useFoodHistory(barcode);
  const { startScan } = useCamera();
  const [scanTrigger, setScanTrigger] = useState(0);

  useEffect(() => {
    //if barcode data not found in 3rd party api
    if (barCodeData && barCodeData == "0") {
      showErrorToast("Food Item not found!");
      return;
    }

    if (barCodeData) {
      router.push({
        pathname: screenRoutes.ADD_MEAL,
        params: {
          mealId: barCodeData,
          mealType,
          dateCreated: selectedDate,
        },
      });
    }
  }, [barCodeData, selectedDate, scanTrigger]);

  const handleBarcodeScan = async () => {
    try {
      const result: ScanResult | null = await startScan("barcode");
      if (result?.data) {
        console.log("Scan successful:", result.data);
        setBarcode(parseInt(result.data)); // 👈 triggers the query below
        setScanTrigger((prev) => prev + 1);
      } else {
        console.log("Scan was cancelled or failed.");
      }
    } catch (error) {
      setBarcode(undefined);
      console.error("Error during scan:", error);
    }
  };

  const buttons = useMemo(
    () => [
      {
        title: "Log a Food",
        iconName: "search",
        bgStyles: styles.foodBtn,
        color: theme.pallet.black,
        onPress: () =>
          router.push({
            pathname: screenRoutes.LOG_FOOD,
            params: { mealType, selectedDate },
          }),
      },
      // {
      //   title: "Voice Log",
      //   iconName: "mic",
      //   bgStyles: styles.voiceBtn,
      //   color: theme.pallet.lightPink,
      //   customIcon: (
      //     <SVG.Microphone
      //       stroke={theme.pallet.black}
      //       height={ss(20)}
      //       width={ss(20)}
      //     />
      //   ),
      // },
      {
        title: "Scan a Barcode",
        iconName: "qr-code-scanner",
        bgStyles: styles.barcodeBtn,
        color: theme.pallet.lightBlue,
        customIcon: (
          <SVG.Scan
            stroke={theme.pallet.black}
            height={ss(20)}
            width={ss(20)}
          />
        ),
        onPress: () => handlePremiumFeature(handleBarcodeScan),
        isLoading: isLoadingBarCodeData,
      },
      // {
      //   title: "Scan a Meal",
      //   bgStyles: styles.scanBtn,
      //   color: theme.pallet.lightOrange,
      //   customIcon: (
      //     <SVG.MealPlan
      //       stroke={theme.pallet.black}
      //       height={ss(20)}
      //       width={ss(20)}
      //     />
      //   ),
      // },
    ],
    [isLoadingBarCodeData, selectedDate]
  );

  const formatFoodSubtitle = (item: FoodHistoryItem): string => {
    const parts: string[] = [];
    if (item.serving_size)
      parts.push(getTotalServing(item.serving_size, item.number_of_serving));
    if (item.fats_intake) parts.push(`${item.fats_intake.toFixed(0)} fat`);
    if (item.carbs_intake) parts.push(`${item.carbs_intake.toFixed(0)} cal`);
    if (item.protein_intake)
      parts.push(`${item.protein_intake.toFixed(0)} protein`);
    return parts.join(", ");
  };
  console.log("foodHistoryData", foodHistoryData);
  const foodHistory = useMemo<FormattedFoodItem[]>(() => {
    if (!foodHistoryData || !Array.isArray(foodHistoryData)) {
      return [];
    }
    return (
      foodHistoryData?.map((item: FoodHistoryItem) => ({
        id: item._id,
        title: item.description || "No title",
        subtitle: formatFoodSubtitle(item),
        mealId: item.meal_id,
        numberOfServings: item.number_of_serving,
        servingSize: item.serving_size,
        mealType: item.meals,
        totalMealCalories: item.total_meal_calories,
        proteinIntake: item.protein_intake,
        fatsIntake: item.fats_intake,
        carbsIntake: item.carbs_intake,
        fiberIntake: item.fiber_intake,
      })) || []
    );
  }, [foodHistoryData]);

  const handlePressItem = (
    mealId: string,
    mealType: string,
    dateCreated: string,
    title?: string,
    customFoodData?: FoodListResponseType
  ) => {
    router.push({
      pathname: screenRoutes.ADD_MEAL,
      params: {
        mealId,
        title,
        mealType,
        dateCreated,
        customFoodData: JSON.stringify(customFoodData),
      },
    });
  };

  const renderFoodItem = (item: FormattedFoodItem, index: number) => {
    const paramData = {
      mealId: item.mealId,
      name: item.title,
      numberOfServings: item.numberOfServings,
      servingSize: item.servingSize,
      mealType: mealType,
      totalMealCalories: item.totalMealCalories,
      proteinIntake: item.proteinIntake,
      fatsIntake: item.fatsIntake,
      carbsIntake: item.carbsIntake,
      fiberIntake: item.fiberIntake,
      dateCreated: selectedDate,
    };

    const routeParam = {
      mealId: item.mealId,
      name: item.title,
      numberOfServings: item.numberOfServings,
      servingSize: item.servingSize,
      mealType: mealType,
      totalMealCalories: item.totalMealCalories / item.numberOfServings, //i am dividing it because in add-meal screen it automatically multiples again with number_of_servings
      proteinIntake: item.proteinIntake / item.numberOfServings,
      fatsIntake: item.fatsIntake / item.numberOfServings,
      carbsIntake: item.carbsIntake / item.numberOfServings,
      fiberIntake: item.fiberIntake / item.numberOfServings,
    };
    return (
      <CustomAnimatedView key={item.id + index} index={index}>
        <TouchableOpacity
          style={[styles.row, styles.innerCardContainer]}
          onPress={() =>
            handlePressItem(
              item.mealId,
              mealType,
              selectedDate,
              item.title,
              routeParam
            )
          }
        >
          <CustomView style={{ flex: 1, marginRight: ss(10) }}>
            <CustomText numberOfLines={1} fontWeight="semibold">
              {item.title}
            </CustomText>
            <CustomText numberOfLines={1} type="medium" textColor="gray">
              {item.subtitle}
            </CustomText>
          </CustomView>
          <PlusToTickButton onPress={() => handleAddMeal(paramData)} />
        </TouchableOpacity>
      </CustomAnimatedView>
    );
  };

  return (
    <Screen screenWithDefaultHorizontalPadding>
      <PrimaryHeader
        isShowRightBtn={false}
        title={capitalizeFirstLetter(mealType)}
      />

      {/* Top Buttons */}
      <CustomView style={styles.buttonWrapper}>
        {buttons?.map((btn, index) => (
          <CustomButton
            key={index}
            title={btn.title}
            containerStyle={[styles.btnContainer, btn.bgStyles]}
            customIcon={btn.customIcon}
            iconName={btn.iconName as any}
            iconLibrary="MaterialIcons"
            textStyle={styles.btnText}
            iconColor={theme.pallet.black}
            iconSize={ss(22)}
            onPress={btn?.onPress}
            isLoading={btn.isLoading}
            loaderColor={theme.pallet.black}
          />
        ))}
      </CustomView>

      {/* Food History Section */}
      <CustomText
        type="secondaryDefault"
        fontWeight="semibold"
        style={styles.title}
      >
        Food History
      </CustomText>

      <WithProgress isLoading={foodHistoryLoading} centered>
        <CustomScrollView style={styles.scrollContainer}>
          {foodHistory?.length > 0 ? (
            <CustomView style={styles.card}>
              {foodHistory?.map(renderFoodItem)}
            </CustomView>
          ) : (
            <CustomView style={styles.emptyContainer}>
              <EmptyComponent />
            </CustomView>
          )}
        </CustomScrollView>
      </WithProgress>
    </Screen>
  );
};

export default FoodHistory;

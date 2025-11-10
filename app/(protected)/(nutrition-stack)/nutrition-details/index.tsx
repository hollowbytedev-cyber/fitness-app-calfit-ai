import { format } from "date-fns";
import { useRouter } from "expo-router";
import React, { useState } from "react";

import { CustomView } from "@/components/custom-view/CustomView";
import DaysCalander from "@/components/days-calander/DaysCalander";
import { Screen } from "@/components/screen/Screen";

import { CustomProgressBar } from "@/components/custom-progress-bar-/CustomProgressBar";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./nutritionDetails.styles";
import { useNutritionDetails } from "./useNutritionDetails";
import { WithProgress } from "@/components/with-progress/WithProgress";
import { formatNumber } from "@/constants/stringUtils";

const NutritionDetails = () => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState(
    format(new Date(), "yyyy-MM-dd")
  );

  const { nutritionDetailsData, nutritionDetailsLoading } =
    useNutritionDetails(selectedDate);
  const data = nutritionDetailsData?.data;
  console.log("nutritionDetailsData", data);
  const arr = [
    {
      label: "Protein",
      current: formatNumber(data?.total_protein_intake, false, true),
      total: 190,
      unit: "gr",
      progressColor: theme.pallet.aquaGreen,
    },
    {
      label: "Fat",
      current: formatNumber(data?.total_fats_intake, false, true),
      total: 64,
      unit: "gr",
      progressColor: theme.pallet.yellow,
    },
    {
      label: "Carbs",
      current: formatNumber(data?.total_carbs_intake, false, true),
      total: 143,
      unit: "gr",
      progressColor: theme.pallet.orange,
    },
    {
      label: "Fiber",
      current: formatNumber(data?.total_fiber_intake, false, true),
      total: 38,
      unit: "gr",
      progressColor: theme.pallet.pink,
    },
    {
      label: "Sugar",
      current: formatNumber(data?.total_sugar_intake, false, true),
      total: 118,
      unit: "gr",
      progressColor: theme.pallet.lemonGreen,
    },
    {
      label: "Saturated Fat",
      current: formatNumber(data?.total_saturated_fat_intake, false, true),
      total: 35,
      unit: "gr",
      progressColor: theme.pallet.aquaMarine,
    },
    {
      label: "Polyunsaturated Fat",
      current: formatNumber(data?.total_potassium_intake, false, true),
      total: 5,
      unit: "gr",
      progressColor: theme.pallet.blueGreen,
    },
    {
      label: "Trans Fat",
      current: formatNumber(data?.total_trans_fat_intake, false, true),
      total: 9,
      unit: "gr",
      progressColor: theme.pallet.paleRed,
    },
    {
      label: "Cholesterol",
      current: formatNumber(data?.total_cholesterol_intake, false, true),
      total: 190,
      unit: "mg",
      progressColor: theme.pallet.denimBlue,
    },
    {
      label: "Sodium",
      current: formatNumber(data?.total_sodium_intake, false, true),
      total: 2300,
      unit: "mg",
      progressColor: theme.pallet.oliveGreen,
    },
    {
      label: "Potassium",
      current: formatNumber(data?.total_potassium_intake, false, true),
      total: 3500,
      unit: "mg",
      progressColor: theme.pallet.magenta,
    },
    {
      label: "Vitamin A",
      current: formatNumber(data?.total_vitamin_a_intake, false, true),
      total: 100,
      unit: "%",
      progressColor: theme.pallet.goldenYellow,
    },
    {
      label: "Vitamin C",
      current: formatNumber(data?.total_vitamin_c_intake, false, true),
      total: 100,
      unit: "%",
      progressColor: theme.pallet.orangePeel,
    },
    {
      label: "Calcium",
      current: formatNumber(data?.total_calcium_intake, false, true),
      total: 100,
      unit: "%",
      progressColor: theme.pallet.fallLeafBrown,
    },
    {
      label: "Iron",
      current: formatNumber(data?.total_iron_intake, false, true),
      total: 100,
      unit: "%",
      progressColor: theme.pallet.slimeGreen,
    },
  ];

  return (
    <Screen ignoreBottomInsets ignoreTopInsets>
      <CustomView style={styles.innerContainer}>
        <PrimaryHeader
          isShowRightBtn={false}
          onBackPress={() => router.back()}
          title="Nutrition Details"
        />

        <WithProgress isLoading={nutritionDetailsLoading} centered>
          <DaysCalander
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            containerStyle={styles.DaysCalanderContainer}
          >
            <CustomScrollView
              contentContainerStyle={styles.scrollContentContainer}
              showsVerticalScrollIndicator={false}
            >
              {arr?.map(({ current, label, progressColor, total, unit }) => {
                return (
                  <NutrientProgressBar
                    label={label}
                    current={current}
                    total={total}
                    unit={unit}
                    progressColor={progressColor}
                  />
                );
              })}
            </CustomScrollView>
          </DaysCalander>
        </WithProgress>
      </CustomView>
    </Screen>
  );
};

export default NutritionDetails;

const NutrientProgressBar = ({
  label = "Nutrient",
  current = 0,
  total = 100,
  unit = "gr",
  progressColor = "green",
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView style={styles.infoMainContainer}>
      <CustomView row spaceBetween style={styles.infoContainer}>
        <CustomText textColor="gray">{label}</CustomText>
        <CustomText fontWeight="semibold">
          {current}/{total}
          <CustomText type="small" textColor="gray">
            {` ${unit}`}
          </CustomText>
        </CustomText>
      </CustomView>
      <CustomProgressBar
        currentProgress={current}
        totalProgress={total}
        height={ss(6)}
        progressColor={progressColor}
      />
    </CustomView>
  );
};

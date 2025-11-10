import { SVG } from "@/assets/svg/RootSVG";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import { ss, useTheme, useThemedStyle } from "@/theme";
import React, { useCallback, useMemo } from "react";
import { Dimensions } from "react-native";
import { LineChart } from "react-native-gifted-charts";
import { CommonPopupMenu } from "../common-popup-menu/CommonPopupMenu";
import { styleProvider } from "./weightProgressChart.styles";

// Define type for data prop
type DataPoint = { value: number; label: string };

interface WeightProgressChartProps {
  data: DataPoint[];
  handleDateChange?: (data: "1month" | "3month" | "6month") => void;
  units?: "Imperial" | "Metric";
  goalExpected?: string;
}

export const WeightProgressChart = ({
  data,
  handleDateChange,
  units = "Imperial",
  goalExpected,
}: WeightProgressChartProps) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const screenWidth = Dimensions.get("window").width;

  const chartWidth = screenWidth - ss(110);
  const spacing = data.length > 1 ? chartWidth / (data.length - 1) : 0;
  const values = data.map((item) => item.value);
  const minValueInData = Math.min(...values);
  const maxValueInData = Math.max(...values);

  const range = maxValueInData - minValueInData;

  let buffer;
  if (range === 0) {
    buffer = Math.max(1, maxValueInData * 0.1); 
  } else {
    buffer = Math.max(1, range * 0.2);
  }

  const calculatedMaxValue = maxValueInData + buffer;
  const calculatedYAxisOffset = minValueInData - buffer;

  const unitLabel = units === "Imperial" ? "lbs" : "kg";

  const chartColor = useMemo(() => {
    const isMuscleGain = goalExpected === "Muscle Gain (Bulking)" || 
                        goalExpected === "Muscle Gain";
    return isMuscleGain ? "limegreen" : "#ef4444";
  }, [goalExpected]);

  const renderTrigger = useCallback(
    (selectedLabel: string | null) => (
      <CustomView style={styles.menuContainer} row>
        <CustomText style={styles.selectedPopupLabel}>
          {selectedLabel ?? "3 Months"}
        </CustomText>
      </CustomView>
    ),
    [styles, theme]
  );

  const menuItems = useMemo(
    () => [
      { label: "1 Month", onPress: () => handleDateChange?.("1month") },
      { label: "3 Months", onPress: () => handleDateChange?.("3month") },
      { label: "6 Months", onPress: () => handleDateChange?.("6month") },
    ],
    [handleDateChange]
  );

  return (
    <CustomView style={styles.container}>
      <CustomView style={[styles.row, styles.header]}>
        <CustomView style={[styles.row, styles.subHeader]}>
          <SVG.LineChartIcon />
          <CustomText>Weight</CustomText>
        </CustomView>

        <CustomView style={[styles.row, styles.subHeaderAlt]}>
          <SVG.CalanderIcon />
          <CommonPopupMenu options={menuItems} renderTrigger={renderTrigger} />
        </CustomView>
      </CustomView>

      <CustomView style={[styles.row, styles.stats]}>
        <CustomView>
          <CustomText>{values[0]} {unitLabel}</CustomText>
          <CustomText textColor="gray" type="medium">
            START
          </CustomText>
        </CustomView>
        <CustomView>
          <CustomText textAlignment="center">
            {values[values.length - 1]} {unitLabel}
          </CustomText>
          <CustomText textColor="gray" type="medium" textAlignment="center">
            CURRENT
          </CustomText>
        </CustomView>
        <CustomView>
          <CustomText textAlignment="center">
            {Number.isInteger(values[0] - values[values.length - 1])
              ? values[0] - values[values.length - 1]
              : (values[0] - values[values.length - 1]).toFixed(2)} {unitLabel}
          </CustomText>
          <CustomText textColor="gray" type="medium" textAlignment="center">
            CHANGE (
            {values.length > 1 && values[0] !== 0
              ? (((values[0] - values[values.length - 1]) / values[0]) * 100).toFixed(1)
              : "0.0"}
            %)
          </CustomText>
        </CustomView>
      </CustomView>

      <CustomView style={styles.chartWrapper}>
        <LineChart
          isAnimated
          initialSpacing={ss(20)}
          data={data}
          width={chartWidth}
          thickness={2}
          curved
          color={chartColor} 
          hideDataPoints={false} 
          dataPointsColor1={chartColor}
          dataPointsRadius={4}
          dataPointsWidth={4}
          showVerticalLines={false}
          noOfSections={5}
          yAxisColor="transparent"
          xAxisColor={theme.pallet.gray50}
          yAxisTextStyle={{ color: theme.pallet.text, fontSize: 10 }}
          xAxisLabelTextStyle={{ color: theme.pallet.text, fontSize: 10 }}
          hideRules={false}
          rulesType="solid"
          rulesColor={theme.pallet.gray50}
          rulesThickness={1}
          yAxisOffset={calculatedYAxisOffset} 
          maxValue={calculatedMaxValue} 
          areaChart
          startFillColor={chartColor}
          startOpacity={0.3}
          endOpacity={0.1}
        />
      </CustomView>
    </CustomView>
  );
};
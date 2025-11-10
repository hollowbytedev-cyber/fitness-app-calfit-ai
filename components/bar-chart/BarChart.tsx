import { Card } from "@/components/card/Card";
import { ss, useTheme, useThemedStyle } from "@/theme";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { Dimensions, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import Popover, { Rect } from "react-native-popover-view";
import { CommonPopupMenu } from "../common-popup-menu/CommonPopupMenu";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./BarChart.styles";

type BarStack = {
  value: number;
  color: string;
  title: string;
  gramValue: number;
  totalCalories?: number; // Added missing property
};

type BarItem = {
  stacks: BarStack[];
  label: string;
};

type WeekOption = "current" | "last" | "2wks" | "3wks";

type DashboardBarChartProps = {
  title: string;
  unit?: string;
  totalValue: number | string;
  data: BarItem[];
  onWeekChange?: (value: WeekOption) => void;
  maxValue: number;
  scrollYRef: any;
};

const generateYAxisLabels = (maxValue: number = 0, sections: number) => {
  if (!maxValue || isNaN(maxValue)) {
    return Array.from({ length: sections + 1 }, () => "0");
  }

  const step = Math.ceil(maxValue / sections);
  return Array.from({ length: sections + 1 }, (_, i) => `${step * i}`);
};

export const DashboardBarChart: React.FC<DashboardBarChartProps> = ({
  title,
  unit,
  totalValue,
  data,
  onWeekChange,
  maxValue,
  scrollYRef,
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  const barRefs = useRef<(View | null)[]>([]);
  const screenWidth = Dimensions.get("window").width;

  const [selectedBar, setSelectedBar] = useState<{
    item: BarItem | null;
    index: number | null;
    position?: { x: number; y: number; width: number; height: number };
  }>({
    item: null,
    index: null,
  });

  const menuItems = useMemo(
    () => [
      { label: "Current Week", onPress: () => handleWeekChange("current") },
      { label: "Last Week", onPress: () => handleWeekChange("last") },
      { label: "2 wks. ago", onPress: () => handleWeekChange("2wks") },
      { label: "3 wks. ago", onPress: () => handleWeekChange("3wks") },
    ],
    []
  );

  const sumValues = useCallback((arr: BarStack[] | undefined) => {
    return arr?.reduce((sum, item) => sum + item.value, 0) || 0;
  }, []);

  const total = useMemo(
    () => sumValues(selectedBar.item?.stacks),
    [selectedBar.item?.stacks, sumValues]
  );

  const handleWeekChange = useCallback(
    (value: WeekOption) => {
      onWeekChange?.(value);
    },
    [onWeekChange]
  );

  const handleBarPress = useCallback((item: BarItem, index: number) => {
    if (barRefs.current[index]) {
      barRefs.current[index]?.measureInWindow((x, y, width, height) => {
        setSelectedBar({
          item,
          index,
          position: { x, y, width, height },
        });
      });
    }
  }, []);

  const closePopover = useCallback(() => {
    setSelectedBar({ item: null, index: null });
  }, []);

  const renderTrigger = useCallback(
    (selectedLabel: string | null) => (
      <CustomView style={styles.menuContainer} row>
        <CustomText style={styles.selectedPopupLabel}>
          {selectedLabel ?? "Current week"}
        </CustomText>
        <IconButton
          icon="chevron-down"
          size={ss(20)}
          color={theme.pallet.subText}
          pointerEvents="none"
          style={styles.icon}
        />
      </CustomView>
    ),
    [styles, theme]
  );

  const renderPopoverContent = useMemo(() => {
    if (!selectedBar.item) return null;
    const totalCalories = selectedBar.item.stacks[0].totalCalories || 0;
    return (
      <View>
        <CustomText type="medium" style={styles.popupValues}>
          Calories: {totalCalories}
        </CustomText>

        {[...selectedBar?.item?.stacks]?.reverse()?.map((stack, idx) => (
          <CustomText
            type="medium"
            key={idx}
            style={[{ color: stack.color }, styles.popupValues]}
          >
            {stack.title}: {stack.gramValue}g
          </CustomText>
        ))}
        <CustomText type="small" textColor="gray" style={styles.popupDay}>
          {selectedBar.item.label}
        </CustomText>
      </View>
    );
  }, [selectedBar.item, styles]);

  const popoverFromRect = useMemo(() => {
    if (!selectedBar.position || !selectedBar.item) return undefined;

    const { x, y, width, height } = selectedBar.position;
    const barValue = sumValues(selectedBar.item.stacks);
    const barHeightPercentage = barValue / maxValue;

    // Calculate the actual height of the bar in pixels
    const chartHeight = ss(80); // Adjust this based on your actual chart height
    const actualBarHeight = chartHeight * barHeightPercentage;

    // Position the popover at the top of the bar
    return new Rect(
      x + width / 2 - ss(50), // Center horizontally
      y + (height - actualBarHeight) - ss(20), // Position at top of bar (minus some offset)
      ss(100), // Width of popover
      ss(100) // Height of popover
    );
  }, [selectedBar.position, selectedBar.item, maxValue]);

  return (
    <Card innerContainerStyle={styles.container}>
      <CustomView row style={styles.row}>
        <CustomText type="title">{title}</CustomText>
        <CommonPopupMenu
          options={menuItems}
          renderTrigger={renderTrigger}
          menuTriggerStyle={styles.menuTriggerStyle}
        />
      </CustomView>

      <CustomText
        type="title"
        textColor="gray"
        style={styles.totalCaloriesText}
      >
        {totalValue} {unit}
      </CustomText>

      <View>
        <BarChart
          yAxisLabelTexts={generateYAxisLabels(maxValue, 4)}
          cappedBars
          maxValue={maxValue}
          isAnimated
          scrollAnimation
          capRadius={400}
          capColor={"blue"}
          barWidth={ss(26)}
          spacing={ss(15)}
          noOfSections={4}
          stackData={data}
          endSpacing={0}
          adjustToWidth
          autoCenterTooltip
          animationDuration={1000}
          xAxisColor={"white"}
          yAxisColor={"white"}
          xAxisLabelTextStyle={styles.xAxisLabelText}
          initialSpacing={10}
          leftShiftForLastIndexTooltip={55}
          onPress={handleBarPress}
          stackBorderTopLeftRadius={ss(3)}
          stackBorderTopRightRadius={ss(3)}
        />

        {/* Invisible views for measuring bar positions */}
        <View style={styles.invisibleButtonsContainer} pointerEvents="box-none">
          {data.map((_, index) => (
            <View
              key={index}
              ref={(ref) => (barRefs.current[index] = ref)}
              style={[
                styles.invisibleButton,
                {
                  marginLeft: index === 0 ? ss(10) : ss(15),
                },
              ]}
            />
          ))}
        </View>
      </View>

      <Popover
        arrowSize={{ height: 0, width: 0 }}
        isVisible={selectedBar.item !== null}
        from={popoverFromRect}
        onRequestClose={closePopover}
        popoverStyle={styles.popupContainer}
      >
        {renderPopoverContent}
      </Popover>

      <CustomView row centerContentHorizontaly style={styles.infoContainer}>
        <CustomText style={styles.protein}>Protein</CustomText>
        <CustomText style={styles.carbs}>Carbs</CustomText>
        <CustomText style={styles.fats}>Fats</CustomText>
        <CustomText style={styles.fiber}>Fiber</CustomText>
      </CustomView>
    </Card>
  );
};

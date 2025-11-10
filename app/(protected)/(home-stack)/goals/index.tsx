import React, { useMemo, useState } from "react";
import { TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  addDays,
  differenceInMinutes,
  endOfDay,
  format,
  isAfter,
  isBefore,
  isEqual,
  min,
  parseISO,
  setHours,
  setMinutes,
  startOfDay,
  startOfWeek,
} from "date-fns";
import { BarChart } from "react-native-gifted-charts";

import { SVG } from "@/assets/svg/RootSVG";
import { ss, Theme, useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./goals.styles";
import { APiGoalType } from "@/api/apiTypes";
import { Card } from "@/components/card/Card";
import { CommonPopupMenu } from "@/components/common-popup-menu/CommonPopupMenu";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import IconButton from "@/components/icon-button/IconButton";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { WithProgress } from "@/components/with-progress/WithProgress";
import {
  formatMinutesToTimeString,
  getCustomSleepWeekRanges,
  getCustomWeekRanges,
} from "@/utils/dateUtils";
import { useGoals } from "./useGoals";
import { formatNumber } from "@/constants/stringUtils";
import { toZonedTime, formatInTimeZone } from "date-fns-tz";

const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
// Types
type WeekOption = "last" | "current" | "2wks" | "3wks";
type IconType = "Steps" | "Sleep" | "Calories";

interface DummyData {
  calories: APiGoalType[];
  steps: APiGoalType[];
  sleep: APiGoalType[];
}

interface ChartItem {
  value: number;
  label: string;
  frontColor: string;
  key: number;
}

interface ChartDataResult {
  stepsData: ChartItem[];
  sleepData: ChartItem[];
  caloriesData: ChartItem[];
}

const getYAxisLabelWidth = (maxValue: number, activeTab: IconType): number => {
  const labelText = formatYAxisLabel(maxValue, activeTab);
  const charWidth = ss(8);
  return labelText.length * charWidth + ss(30);
};

const formatYAxisLabel = (value: number, activeTab: IconType): string => {
  if (activeTab === "Sleep") {
    return `${value.toFixed(1)}h`;
  }
  if (activeTab === "Steps" || activeTab === "Calories") {
    if (value >= 1_000_000) {
      return `${(value / 1_000_000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}K`;
    }
  }

  return Math.ceil(value).toString();
};

export const getChartData = (
  data: DummyData,
  theme: Theme,
  weekStartDate: Date
): ChartDataResult => {
  const stepsMap: Record<string, number> = {};
  const caloriesMap: Record<string, number> = {};
  const sleepMap: Record<string, number> = {};

  // ---- Steps ----
  data.steps.forEach((item) => {
    const start = parseISO(item.startDate); // backend UTC
    const zonedStart = toZonedTime(start, userTimeZone);
    const dateKey = formatInTimeZone(zonedStart, userTimeZone, "yyyy-MM-dd");
    stepsMap[dateKey] = (stepsMap[dateKey] ?? 0) + item.value;
  });

  // ---- Calories ----
  data.calories.forEach((item) => {
    const start = parseISO(item.startDate);
    const zonedStart = toZonedTime(start, userTimeZone);
    const dateKey = formatInTimeZone(zonedStart, userTimeZone, "yyyy-MM-dd");
    caloriesMap[dateKey] = (caloriesMap[dateKey] ?? 0) + item.value;
  });

  // ---- Sleep ----
  data.sleep.forEach((item) => {
    const start = parseISO(item.startDate);
    const zonedStart = toZonedTime(start, userTimeZone);
    const dateKey = formatInTimeZone(zonedStart, userTimeZone, "yyyy-MM-dd");
    sleepMap[dateKey] = (sleepMap[dateKey] ?? 0) + item.value; // assume minutes
  });

  // ---- Build Chart Data ----
  const stepsData: ChartItem[] = [];
  const sleepData: ChartItem[] = [];
  const caloriesData: ChartItem[] = [];

  const zonedWeekStart = startOfWeek(
    toZonedTime(weekStartDate, userTimeZone),
    { weekStartsOn: 0 } // Sunday
  );

  for (let i = 0; i < 7; i++) {
    const currentDate = addDays(zonedWeekStart, i);
    const dateKey = formatInTimeZone(currentDate, userTimeZone, "yyyy-MM-dd");
    const dayLabel = formatInTimeZone(currentDate, userTimeZone, "EEE");

    stepsData.push({
      key: i,
      value: stepsMap[dateKey] ?? 0,
      label: dayLabel,
      frontColor: theme.pallet.mintGreen,
    });

    sleepData.push({
      key: i,
      value: (sleepMap[dateKey] ?? 0) / 60, // minutes → hours
      label: dayLabel,
      frontColor: theme.pallet.babyBlue,
    });

    caloriesData.push({
      key: i,
      value: caloriesMap[dateKey] ?? 0,
      label: dayLabel,
      frontColor: theme.pallet.beeYellow,
    });
  }

  return { stepsData, sleepData, caloriesData };
};

// Component
const Goals = () => {
  const router = useRouter();
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const { currentTab } = useLocalSearchParams<{ currentTab?: IconType }>();

  const [activeTab, setActiveTab] = useState<IconType>(currentTab ?? "Steps");

  // Week ranges
  const { lastWeek, thisWeek, twoWeeksAgo, threeWeeksAgo } =
    getCustomWeekRanges(true);
  console.log("thisWeek----->", thisWeek);
  const {
    lastWeek: sleepLastWeek,
    thisWeek: sleepThisWeek,
    twoWeeksAgo: sleepTwoWeeksAgo,
    threeWeeksAgo: sleepThreeWeeksAgo,
  } = getCustomSleepWeekRanges();

  const [weeklyDates, setWeeklyDates] = useState({
    startDate: thisWeek.startDate,
    endDate: thisWeek.endDate,
    sleepStartDate: sleepThisWeek.startDate,
    sleepEndDate: sleepThisWeek.endDate,
  });
  console.log(
    "dassadsa",
    startOfDay(weeklyDates.startDate).toISOString(),
    endOfDay(weeklyDates.endDate).toISOString()
  );
  const { goalsData, goalsLoading } = useGoals(
    toZonedTime(startOfDay(toZonedTime(weeklyDates.startDate, userTimeZone)), userTimeZone).toISOString(),
    toZonedTime(endOfDay(toZonedTime(weeklyDates.endDate, userTimeZone)), userTimeZone).toISOString()
  );

  // Handlers
  const handleWeekChange = (value: WeekOption) => {
    const weekRanges = {
      last: { start: lastWeek, sleep: sleepLastWeek },
      current: { start: thisWeek, sleep: sleepThisWeek },
      "2wks": { start: twoWeeksAgo, sleep: sleepTwoWeeksAgo },
      "3wks": { start: threeWeeksAgo, sleep: sleepThreeWeeksAgo },
    } as const;

    const range = weekRanges[value];
    setWeeklyDates({
      startDate: range.start.startDate,
      endDate: range.start.endDate,
      sleepStartDate: range.sleep.startDate,
      sleepEndDate: range.sleep.endDate,
    });
  };

  const menuItems = [
    { label: "Last Week", onPress: () => handleWeekChange("last") },
    { label: "Current Week", onPress: () => handleWeekChange("current") },
    { label: "2 wks. ago", onPress: () => handleWeekChange("2wks") },
    { label: "3 wks. ago", onPress: () => handleWeekChange("3wks") },
  ];

  const renderIcon: Record<IconType, JSX.Element> = {
    Steps: <SVG.StepsGoalIcon height={ss(26)} width={ss(26)} />,
    Sleep: <SVG.SleepGoalIcon height={ss(26)} width={ss(26)} />,
    Calories: <SVG.CaloriesGoalIcon height={ss(26)} width={ss(26)} />,
  };

  const renderTrigger = (selectedLabel?: string | null) => (
    <CustomView style={styles.menuContainer} row>
      <CustomText style={styles.selectedPopupLabel}>
        {selectedLabel ?? "Current Weekly"}
      </CustomText>
      <IconButton
        icon="chevron-down"
        size={ss(20)}
        color={theme.pallet.subText}
        pointerEvents="none"
        style={styles.icon}
      />
    </CustomView>
  );

  // Chart Data
  const { caloriesData, sleepData, stepsData } = useMemo(
    () =>
      getChartData(
        {
          calories: goalsData?.calories ?? [],
          steps: goalsData?.steps ?? [],
          sleep: goalsData?.sleep ?? [],
        },
        theme,
        weeklyDates.startDate
      ),
    [goalsData, weeklyDates.startDate]
  );

  const barData =
    activeTab === "Calories"
      ? caloriesData
      : activeTab === "Sleep"
        ? sleepData
        : stepsData;

  const maxValue = Math.max(...barData.map((d) => d.value)) * 1.2;
  const yAxisLabelWidth = getYAxisLabelWidth(maxValue, activeTab);

  const renderGoalText: Record<IconType, string> = {
    Steps: "Steps taken: 8000 Goal",
    Sleep: "Sleep Hours: 8h",
    Calories: "Calories Burn: 600 Goal",
  };

  // Render
  return (
    <Screen screenWithDefaultHorizontalPadding>
      <PrimaryHeader
        isShowRightBtn={false}
        onBackPress={() => router.back()}
        title="Goals"
      />

      <Card innerContainerStyle={styles.card}>
        {/* Header Row */}
        <CustomView row spaceBetween centerContentVertically>
          <CustomText type="title" fontWeight="semibold">
            Goals
          </CustomText>
          <CommonPopupMenu options={menuItems} renderTrigger={renderTrigger} />
        </CustomView>

        {/* Tabs */}
        <CustomView row centerContentVertically style={styles.tabsContainer}>
          <CustomView style={styles.iconContainer}>
            {renderIcon[activeTab]}
          </CustomView>
          <TabButtonGroup<IconType>
            tabs={["Steps", "Sleep", "Calories"]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </CustomView>

        <CustomText
          textColor="gray"
          style={styles.subTitle}
          type="medium"
          fontWeight="semibold"
        >
          Weekly Progress by Day
        </CustomText>

        {/* Chart */}
        <WithProgress isLoading={goalsLoading} style={{ height: ss(210) }}>
          <BarChart
            data={barData}
            isAnimated
            noOfSections={4}
            barBorderRadius={4}
            barWidth={ss(24)}
            spacing={ss(15)}
            initialSpacing={10}
            frontColor="lightgray"
            yAxisThickness={0}
            xAxisThickness={0}
            xAxisColor="gray"
            yAxisExtraHeight={ss(20)}
            rulesLength={
              ss(24) * barData.length +
              ss(18) * (barData.length - 1) +
              ss(20)
            }
            showYAxisIndices
            yAxisLabelTexts={Array.from({ length: 5 }, (_, i) =>
              formatYAxisLabel((maxValue / 4) * i, activeTab)
            )}
            maxValue={maxValue}
            topLabelTextStyle={styles.labelStyle}
            xAxisLabelTextStyle={styles.labelStyle}
            renderTooltip={(data: any) => {
              return (
                <CustomView
                  style={{
                    transform: [{ translateX: data.key > 4 ? ss(-60) : 0 }],
                    backgroundColor: theme.pallet.background,
                    padding: 10,
                    borderColor: theme.pallet.gray20,
                    borderWidth: 1,
                    borderRadius: 8,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.25,
                    shadowRadius: 3.84,
                    elevation: 5,
                  }}
                >
                  <CustomText style={{ color: data.frontColor }}>
                    {activeTab}:{" "}
                    {activeTab === "Sleep"
                      ? formatMinutesToTimeString(data.value * 60)
                      : formatNumber(data.value, true, true)}
                  </CustomText>
                </CustomView>
              );
            }}
          />
        </WithProgress>

        {/* Footer Text */}
        <CustomText
          textAlignment="center"
          style={styles.goalText}
          textColor="gray"
        >
          {renderGoalText[activeTab]}
        </CustomText>
      </Card>
    </Screen>
  );
};

export default Goals;

// ---------------- Tabs Component ----------------
type TabButtonGroupProps<T extends string> = {
  tabs: readonly T[];
  activeTab: T;
  onChange: (tab: T) => void;
};

export const TabButtonGroup = <T extends string>({
  tabs,
  activeTab,
  onChange,
}: TabButtonGroupProps<T>) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView style={styles.tabContainer}>
      {tabs.map((tab) => {
        const isActive = tab === activeTab;

        return (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tabButton,
              {
                backgroundColor: isActive
                  ? theme.pallet.black
                  : theme.pallet.gray50,
              },
            ]}
            onPress={() => onChange(tab)}
          >
            <CustomText type="medium" textColor={isActive ? "white" : "gray"}>
              {tab}
            </CustomText>
          </TouchableOpacity>
        );
      })}
    </CustomView>
  );
};

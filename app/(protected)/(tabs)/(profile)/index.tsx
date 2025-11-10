import { Pressable, TouchableOpacity } from "react-native";

import { SVG } from "@/assets/svg/RootSVG";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import IconButton from "@/components/icon-button/IconButton";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { WeightProgressChart } from "@/components/weight-progress-chart/WeightProgressChart";
import { screenRoutes } from "@/constants/screenRoutes";
import { capitalizeFirstLetter } from "@/constants/stringUtils";
import { useAuth } from "@/store/auth";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { getCustomMonthRanges } from "@/utils/dateUtils";
import { format } from "date-fns";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { styleProvider } from "./profile.styles";
import { useProfile } from "./useProfile";
import { handlePremiumFeature } from "@/utils/subscriptionCheck";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useIsFocused } from "@react-navigation/native";
import { usePreventDoubleClick } from "@/hooks/usePreventDoubleClick";

// 👇 ADD DUMMY DATA HERE (Muscle Gain - increasing trend)
// const DUMMY_CHART_DATA = [
//   { label: "Sun", value: 150 },
//   { label: "Mon", value: 151.5 },
//   { label: "Tue", value: 152 },
//   { label: "Wed", value: 153.2 },
//   { label: "Thu", value: 154 },
//   { label: "Fri", value: 155.5 },
//   { label: "Sat", value: 157 },
// ];

// For weight loss, use this instead:
// const DUMMY_CHART_DATA = [
//   { label: "Sun", value: 180 },
//   { label: "Mon", value: 178.5 },
//   { label: "Tue", value: 177 },
//   { label: "Wed", value: 175.8 },
//   { label: "Thu", value: 174 },
//   { label: "Fri", value: 172.5 },
//   { label: "Sat", value: 171 },
// ];

export default function Profile() {
  const router = useRouter();
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const { firstName, lastName } = useAuth((state) => state);
  const { last3Months, last6Months, last1Month } = getCustomMonthRanges();

  const [selectedDates, setSelectedDates] = useState({
    dates: {
      startDate: last3Months.startDate,
      endDate: last3Months.endDate,
    },
    monthType: "3month",
  });

  const { weightGraphData, onboardingData } = useProfile({
    startDate: selectedDates.dates.startDate,
    endDate: selectedDates.dates.endDate,
  });

  const mappedChartData = useMemo(() => {
    // Set to true to use dummy data, false to use real API data
    // const USE_DUMMY_DATA = true;
    
    // if (USE_DUMMY_DATA) {
    //   return DUMMY_CHART_DATA;
    // }
    return weightGraphData?.daily_summary
      ?.slice(-6) // limit to last 6
      ?.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      ?.map((item) => {
        return {
          label: format(new Date(item.date), "M-d-yy"),
          value: item.latest_weight,
        };
      });
  }, [weightGraphData?.daily_summary]);

  const { goal_expected, target_weight, units, user_display_id } =
    onboardingData || {};
  const unitLabel = units === "Imperial" ? "lbs" : "kg";

  const goalText =
    goal_expected === "Athletic Performance" ||
      goal_expected === "Recomp (Fat Loss + Muscle Gain)"
      ? goal_expected
      : goal_expected === "Muscle Gain (Bulking)"
        ? `Gain ${target_weight ?? ""} ${unitLabel}`
        : `Reach ${target_weight ?? ""} ${unitLabel}`;

  const isFocused = useIsFocused();

  return (
    <Screen
      screenWithDefaultHorizontalPadding
      containerStyle={styles.container}
      ignoreBottomInsets
    >
      <PrimaryHeader
        title="Profile"
        showBackButton={false}
        isShowRightBtn={false}
      />
      <CustomScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Profile Header */}
        <CustomView row style={styles.profileContainer}>
          <SVG.ProfileIcon />
          <CustomView style={styles.profileInfoContainer}>
            <CustomText type="subtitle" fontWeight="semibold">
              {capitalizeFirstLetter(firstName ?? "")}{" "}
              {capitalizeFirstLetter(lastName ?? "")}
            </CustomText>
            <CustomText>{goalText}</CustomText>
            <CustomText>ID: {user_display_id}</CustomText>
          </CustomView>
        </CustomView>

        {/* Chart */}
        <WeightProgressChart
          data={mappedChartData ?? [{ value: 0, label: "0/0" }]}
          handleDateChange={(monthType) => {
            if (monthType === "1month") {
              setSelectedDates({
                dates: {
                  startDate: last1Month.startDate,
                  endDate: last1Month.endDate,
                },
                monthType,
              });
            } else if (monthType === "3month") {
              setSelectedDates({
                dates: {
                  startDate: last3Months.startDate,
                  endDate: last3Months.endDate,
                },
                monthType,
              });
            } else {
              setSelectedDates({
                dates: {
                  startDate: last6Months.startDate,
                  endDate: last6Months.endDate,
                },
                monthType,
              });
            }
          }}
          units={units}
          goalExpected={goal_expected}
        />

        <CustomText type="subtitle" style={styles.more}>
          More
        </CustomText>
        <Animated.View
          entering={FadeInUp.delay(isFocused ? 100 : 0).duration(400)}
        >
          <CustomView style={[styles.row, styles.btnContainer]}>
            <IconButtonWithLabel
              icon={
                <IconButton
                  icon="settings"
                  color={theme.pallet.gray500}
                  onPress={() => router.push(screenRoutes.SETTINGS)}
                />
              }
              label="Settings"
              onPress={() => router.push(screenRoutes.SETTINGS)}
            />
            <IconButtonWithLabel
              icon={<SVG.DumbellBtnIcon />}
              label="Log"
              onPress={() =>
                handlePremiumFeature(() => router.push(screenRoutes.LOGS))
              }
            />
          </CustomView>
        </Animated.View>
        <Animated.View
          entering={FadeInUp.delay(isFocused ? 200 : 0).duration(500)}
        >
          <CustomView style={styles.row}>
            <IconButtonWithLabel
              icon={<SVG.MeasureIcon />}
              label="Measure"
              onPress={() =>
                handlePremiumFeature(() =>
                  router.push(screenRoutes.MEASUREMENTS_LOG)
                )
              }
            />
            <IconButtonWithLabel icon={<SVG.StatIcon />} label="Statistics" />
          </CustomView>
        </Animated.View>
      </CustomScrollView>
    </Screen>
  );
}

type IconButtonWithLabelProps = {
  icon: React.ReactNode;
  label: string;
  onPress?: () => void;
  style?: any;
  textStyle?: any;
};

const IconButtonWithLabel: React.FC<IconButtonWithLabelProps> = ({
  icon,
  label,
  onPress,
  style,
  textStyle,
}) => {
  const styles = useThemedStyle(styleProvider);

  const { handler } = usePreventDoubleClick(onPress);

  return (
    <TouchableOpacity style={[styles.btn, style]} onPress={handler}>
      {icon}
      <CustomText style={[styles.btnText, textStyle]} type="secondaryDefault">
        {label}
      </CustomText>
    </TouchableOpacity>
  );
};

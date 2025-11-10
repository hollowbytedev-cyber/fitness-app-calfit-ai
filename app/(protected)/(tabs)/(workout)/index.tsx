import { SVG } from "@/assets/svg/RootSVG";
import { AnimatedTabBar } from "@/components/animated-tab-bar/AnimatedTabBar";
import { RNTabBarOption } from "@/components/animated-tab-bar/AnimatedTabBarOptions";
import { Card } from "@/components/card/Card";
import { CollapsibleSupplementCard } from "@/components/collapsible-supplement-card/CollapsibleSupplementCard";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import DaysCalander from "@/components/days-calander/DaysCalander";
import IconButton from "@/components/icon-button/IconButton";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { screenRoutes } from "@/constants/screenRoutes";
import { useAppleHealth } from "@/hooks/useAppleHealthData";
import { useOnFocusEffect } from "@/hooks/useOnFocusEffect";
import { RangeType } from "@/services/HealthService.ios";
import { useWorkoutPlan } from "@/store/workoutPlan";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { formatMinutes, getNextThreeWeekdays } from "@/utils/dateUtils";
import { format } from "date-fns";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { TouchableOpacity, ViewStyle } from "react-native";
import { styleProvider } from "./workout.styles";
import { formatNumber } from "@/constants/stringUtils";
import { handlePremiumFeature, handlePremiumPlusFeature } from "@/utils/subscriptionCheck";

// ✅ Animations
import Animated, { FadeInUp } from "react-native-reanimated";
import { useWorkout } from "./useWorkout";

const Workout = () => {
  const router = useRouter();
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const { customWorkoutsList = [] } = useWorkout();

  const [selectedDate, setSelectedDate] = useState(
    format(new Date(), "yyyy-MM-dd")
  );
  const { workoutPlan } = useWorkoutPlan((state) => state);

  const weekdays = getNextThreeWeekdays(selectedDate);
  const [day1, day2, day3] = weekdays.map((day) => workoutPlan?.[day.day]);
  const [rangeType, setRangeType] = useState<RangeType>("today");
  const { healthData, fetchHealthData } = useAppleHealth({ range: rangeType });
  const columnsPerRow = 3;
  const data = [
    {
      isTitleInMins: true,
      title: healthData?.cardio?.cardioInMinutes,
      unit: "min",
      subtitle: "Cardio Time",
      status: healthData?.cardio?.status,
    },
    {
      isTitleInMins: true,
      title: healthData?.exercise?.totalMinutes,
      unit: "min",
      subtitle: "Exercise Min",
      status: healthData?.exercise?.status,
    },
    {
      title: formatNumber(healthData?.cardioFitness?.value, true, true),
      unit: "VO2 max",
      subtitle: "Cardio Fitness",
      status: healthData?.cardioFitness?.status,
    },
    {
      title: formatNumber(healthData?.latestHRV?.value, true, true),
      unit: "ms",
      subtitle: "HR Variability",
      status: healthData?.latestHRV?.status,
    },
    {
      title: formatNumber(healthData?.respiratoryRate?.value, true, true),
      unit: "Breaths/min",
      subtitle: "Respiratory Rate",
      status: healthData?.respiratoryRate?.status,
    },
    {
      title: formatNumber(healthData?.walkingHRA?.value, true, true),
      unit: "BPM",
      subtitle: "Walking HRA",
      status: healthData?.walkingHRA?.status,
    },
  ].map((item) => ({
    ...item,
    isGreenBorder: item.status === "Excellent",
  }));

  const chunkArray = <T,>(arr: T[], chunkSize: number): T[][] =>
    Array.from({ length: Math.ceil(arr.length / chunkSize) }, (_, i) =>
      arr.slice(i * chunkSize, i * chunkSize + chunkSize)
    );

  const chunkedData = chunkArray(data, columnsPerRow);

  useOnFocusEffect(() => {
    fetchHealthData();
  }, [rangeType]);

  return (
    <Screen ignoreBottomInsets ignoreTopInsets>
      <CustomView style={styles.innerContainer}>
        <PrimaryHeader
          showBackButton
          rightBtnText="Save"
          leftIcon={
            <CustomText type="title" fontWeight="bold">
              PHYSIIQ
            </CustomText>
          }
          rightIcon={
            <IconButton
              icon="bell"
              size={ss(24)}
              onPress={() =>
                router.push({
                  pathname: screenRoutes.NOTIFICATIONS,
                })
              }
            />
          }
          leftSectionStyle={styles.headerLeftSection}
        />

        <DaysCalander
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          containerStyle={styles.daysCalanderContainer}
        >
          <CustomScrollView
            contentContainerStyle={styles.scrollContainer}
            onRefresh={fetchHealthData}
          >
            {/* Workout Summary Card */}
            <Animated.View entering={FadeInUp.duration(500)}>
              <Card
                innerContainerStyle={styles.innerContainerGradient}
                removeShadow
              >
                <CustomText textColor="gray" style={styles.label}>
                  Today's Workout
                </CustomText>
                <CustomText style={styles.heading} fontWeight="semibold">
                  {day1?.workoutName ?? "Rest Day"}
                </CustomText>

                <CustomText style={styles.subHeading} textColor="gray">
                  Upcoming
                </CustomText>

                {[day2, day3].map((day, index) => (
                  <CustomView key={index} style={styles.upcomingItem}>
                    <CustomView style={styles.verticalLine} />
                    <CustomView>
                      <CustomText type="small" textColor="gray">
                        {index === 0 ? "Tomorrow" : weekdays[2].date}
                      </CustomText>
                      <CustomText type="medium">
                        {day?.workoutName ?? "Rest Day"}
                      </CustomText>
                    </CustomView>
                  </CustomView>
                ))}

                <TouchableOpacity
                  style={styles.button}
                  onPress={() =>
                    handlePremiumFeature(() =>
                      router.push(screenRoutes.WORKOUT_SCHEDULE)
                    )
                  }
                >
                  <CustomText
                    type="secondaryDefault"
                    fontWeight="semibold"
                    style={styles.showScheduleText}
                  >
                    Show Schedule
                  </CustomText>
                  <SVG.CalanderIcon />
                </TouchableOpacity>
              </Card>
            </Animated.View>

            {/* Start Workout Button */}
            <Animated.View entering={FadeInUp.delay(100).duration(500)}>
              {/* <CustomView > */}
              <CustomWorkOutCard
                title="Start Workout"
                onPress={() =>
                  handlePremiumFeature(() =>
                    router.push({
                      pathname: screenRoutes.START_WORKOUT,
                      params: { selectedDate },
                    })
                  )
                }
              />
              {/* </CustomView> */}
            </Animated.View>

            {/* Create your own */}
            <Animated.View entering={FadeInUp.delay(150).duration(500)}>
              <CustomView style={styles.goalContainer}>
                <CreateWorkOutCard
                  title="Custom Workout"
                  onPress={() =>
                    handlePremiumFeature(() =>
                      router.push(screenRoutes.MY_WORKOUTS)
                    )
                  }
                  icon={<SVG.EditIcon />}
                />
              </CustomView>
            </Animated.View>

            {/* Supplements Section */}
            {/* <Animated.View entering={FadeInUp.delay(200).duration(500)}>
              <CollapsibleSupplementCard
                title="Supplements Checklist"
                containerStyle={styles.stepsCardContainer}
              >
                <CustomText fontWeight="semibold" style={styles.checkinDesc}>
                  Our AI coaches analyze your nutrition and training data to
                  recommend evidence-based supplements.
                </CustomText>
                <CustomText style={styles.checkinDesc}>
                  Remember, supplements are tools to support your journey, not
                  replacements.
                </CustomText>
                <TouchableOpacity
                  style={styles.startBtn}
                  onPress={() =>
                    handlePremiumPlusFeature(() => {
                      console.log("Navigate to supplements checklist");
                    })
                  }
                >
                  <CustomText fontWeight="semibold" textColor="white">
                    Coming Soon
                  </CustomText>
                </TouchableOpacity>
              </CollapsibleSupplementCard>
            </Animated.View> */}

            {/* Stats Section */}
            <Animated.View entering={FadeInUp.delay(300).duration(500)}>
              <Card innerContainerStyle={styles.healthMainCardContainer}>
                <CustomView style={[styles.row, styles.statsCardHeader]}>
                  <CustomView row centerContentVertically>
                    <SVG.HealthStatIcon />
                    <CustomText fontWeight="semibold" style={styles.statText}>
                      Stats
                    </CustomText>
                  </CustomView>
                  <AnimatedTabBar>
                    <RNTabBarOption onPress={() => setRangeType("today")}>
                      <CustomText>Daily</CustomText>
                    </RNTabBarOption>
                    <RNTabBarOption onPress={() => setRangeType("week")}>
                      <CustomText>Weekly</CustomText>
                    </RNTabBarOption>
                  </AnimatedTabBar>
                </CustomView>

                {chunkedData.map((row, rowIndex) => (
                  <CustomView key={rowIndex} style={styles.row}>
                    {row.map(
                      (
                        {
                          title,
                          unit,
                          isGreenBorder,
                          status,
                          subtitle,
                          isTitleInMins,
                        },
                        colIndex
                      ) => (
                        <HealthCard
                          title={title}
                          unit={unit}
                          subtitle={subtitle}
                          status={status}
                          isGreenBorder={isGreenBorder}
                          isTitleInMins={isTitleInMins}
                        />
                      )
                    )}
                  </CustomView>
                ))}

                <TouchableOpacity
                  style={styles.row}
                  onPress={() => router.push(screenRoutes.HEALTH_DETAILS)}
                >
                  <CustomText textColor="gray" style={styles.seeDetailsText}>
                    See Details
                  </CustomText>
                  <IconButton
                    iconLibrary="MaterialIcons"
                    icon="keyboard-double-arrow-right"
                    color="gray"
                    style={styles.doubleArrow}
                    size={ss(20)}
                  />
                </TouchableOpacity>
              </Card>
            </Animated.View>
          </CustomScrollView>
        </DaysCalander>
      </CustomView>
    </Screen>
  );
};

// ✅ CustomWorkOutCard (kept inline for now)
export const CustomWorkOutCard: React.FC<{
  title: string;
  onPress: () => void;
  containerStyle?: ViewStyle;
  icon?: React.ReactElement;
}> = ({ title, onPress, containerStyle, icon }) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      colors={[theme.pallet.yellow, theme.pallet.yellow]}
      style={[styles.workoutGradientBorder, containerStyle]}
    >
      <Card innerContainerStyle={styles.innerGoalContainer} removeShadow>
        <TouchableOpacity style={styles.row} onPress={onPress}>
          <CustomView style={styles.row}>
            <TouchableOpacity style={styles.filterIcon}>
              {icon ? icon : <SVG.YellowDumbellIcon />}
            </TouchableOpacity>
            <CustomText
              type="secondaryDefault"
              style={[styles.cardTitle]}
              fontWeight="semibold"
            >
              {title}
            </CustomText>
          </CustomView>
          <IconButton
            icon="chevron-right"
            pointerEvents="none"
            color={theme.pallet.yellow}
            size={ss(24)}
          />
        </TouchableOpacity>
      </Card>
    </LinearGradient>
  );
};

export const StartWorkOutCard: React.FC<{
  title: string;
  onPress: () => void;
  icon?: React.ReactElement;
}> = ({ title, onPress, icon }) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      colors={[theme.pallet.yellow, theme.pallet.yellow]}
      style={styles.workoutGradientBorder}
    >
      <Card innerContainerStyle={styles.innerGoalContainer} removeShadow>
        <TouchableOpacity onPress={onPress}>
          {/* <CustomView style={styles.row}> */}
          <TouchableOpacity style={styles.iconContainerTransparent}>
            {icon ? icon : <SVG.YellowDumbellIcon />}
          </TouchableOpacity>
          <CustomView row centerContentVertically>
            <CustomText
              type="secondaryDefault"
              style={[styles.cardTitle]}
              fontWeight="semibold"
            >
              {title}
            </CustomText>
            <IconButton
              icon="chevron-right"
              pointerEvents="none"
              color={theme.pallet.yellow}
              size={ss(24)}
            />
          </CustomView>
        </TouchableOpacity>
      </Card>
    </LinearGradient>
  );
};

export const CreateWorkOutCard: React.FC<{
  title: string;
  onPress: () => void;
  icon?: React.ReactElement;
}> = ({ title, onPress, icon }) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      colors={[theme.pallet.skip, theme.pallet.skip]}
      style={styles.workoutGradientBorder}
    >
      <Card innerContainerStyle={styles.innerGoalContainer} removeShadow>
        <TouchableOpacity onPress={onPress}>
          <CustomView row spaceBetween centerContentVertically>
            <CustomView row centerContentVertically>
              <TouchableOpacity style={styles.iconContainer}>
                {icon ? icon : null}
              </TouchableOpacity>
              <CustomText
                type="secondaryDefault"
                style={[styles.cardTitle]}
                fontWeight="semibold"
              >
                {title}
              </CustomText>
            </CustomView>
            <IconButton
              icon="chevron-right"
              pointerEvents="none"
              color={"#979797"}
              size={ss(24)}
            />
          </CustomView>
        </TouchableOpacity>
      </Card>
    </LinearGradient>
  );
};


const HealthCard = ({
  isGreenBorder = false,
  title,
  unit,
  subtitle,
  status,
  isTitleInMins,
}: {
  isGreenBorder?: boolean;
  title: string | number;
  unit: string;
  subtitle: string;
  status: string;
  isTitleInMins: boolean;
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  const { hrs, mins } = isTitleInMins
    ? formatMinutes(title)
    : { hrs: 0, mins: 0 };

  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      colors={
        isGreenBorder
          ? [theme.pallet.aquaGreen, theme.pallet.aquaGreen]
          : [theme.pallet.yellow, theme.pallet.yellow]
      }
      style={styles.healthCardGradientBox}
    >
      <Card
        innerContainerStyle={[
          styles.healthCardContainer,
          isGreenBorder && styles.greenBorder,
        ]}
      >
        <CustomText textAlignment="center" fontWeight="semibold">
          {isTitleInMins ? (
            <>
              {hrs > 0 && (
                <>
                  {hrs}
                  <CustomText type="extraSmall" textColor="gray">
                    hr{" "}
                  </CustomText>
                </>
              )}
              {mins > 0 || (hrs === 0 && mins === 0) ? (
                <>
                  {mins}
                  <CustomText type="extraSmall" textColor="gray">
                    min
                  </CustomText>
                </>
              ) : null}
            </>
          ) : (
            <>
              {title}
              <CustomText type="extraSmall" textColor="gray">
                {" "}
                {unit}
              </CustomText>
            </>
          )}
        </CustomText>

        <CustomText
          textAlignment="center"
          type="small"
          fontWeight="semibold"
          style={styles.subTitle}
          numberOfLines={1}
        >
          {subtitle}
        </CustomText>

        <CustomText textAlignment="center" type="small" textColor="gray">
          {status}
        </CustomText>
      </Card>
    </LinearGradient>
  );
};

export default Workout;

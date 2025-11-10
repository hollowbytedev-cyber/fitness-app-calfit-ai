import { DailyBreakdownEntry } from "@/api/apiTypes";
import { SVG } from "@/assets/svg/RootSVG";
import { AnimatedTabBar } from "@/components/animated-tab-bar/AnimatedTabBar";
import { RNTabBarOption } from "@/components/animated-tab-bar/AnimatedTabBarOptions";
import { DashboardBarChart } from "@/components/bar-chart/BarChart";
import { Card } from "@/components/card/Card";
import { CollapsibleCheckInCard } from "@/components/collapsible-checkin-card/CollapsibleCheckinCard";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import IconButton from "@/components/icon-button/IconButton";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import StepCard from "@/components/steps-card/StepsCard";
import { screenRoutes } from "@/constants/screenRoutes";
import { capitalizeFirstLetter, formatNumber } from "@/constants/stringUtils";
import { RangeType } from "@/services/HealthService.ios";
import { useAuth } from "@/store/auth";
import { useWeeklyCheckinStore } from "@/store/weeklyCheckIn";
import { useWorkoutPlan } from "@/store/workoutPlan";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { restDayDesc } from "@/utils/constants";
import {
  formatMinutesToTimeString,
  getCustomWeekRanges,
  getNextThreeWeekdays,
  timeToDecimalString,
} from "@/utils/dateUtils";
import { showSuccessToast } from "@/utils/toastUtils";
import { format } from "date-fns";
import { useRouter } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import { TouchableOpacity } from "react-native";
import { useNutrition } from "../(nutrition)/useNutrition";
import { styleProvider } from "./home.styles";
import { useHome } from "./useHome";
import { handlePremiumFeature } from "@/utils/subscriptionCheck";
import WeightInputModal from "@/components/weight-input-modal/WeightInputModal";
import { CollapsibleWeightin } from "@/components/collapsible-weightin/CollapsibleWeightin";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { weightSchema } from "@/constants/validationSchema";
import ControlledTextInput from "@/components/form-wrappers/ControlledTextInput";
import Animated, { FadeInUp } from "react-native-reanimated"; // ✅ Added animations import
import { AICard } from "@/components/ai-card/AICard";

const date = format(new Date(), "yyyy-MM-dd");

const { lastWeek, thisWeek, threeWeeksAgo, twoWeeksAgo } =
  getCustomWeekRanges();

interface FormData {
  weight: number;
}

export default function HomeScreen() {
  const router = useRouter();
  const { firstName } = useAuth((state) => state);
  const {
    isCompleted,
    weeklyChecklistId,
    isCrossed,
    setIsWeeklyCheckinCardCrossed,
  } = useWeeklyCheckinStore((state) => state);
  const scrollYRef = useRef(0);

  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  const { caloricDetailsData, achievedGoalData } = useNutrition(date);
  const caloricGoalData = caloricDetailsData?.data?.[0];

  const [weeklyDates, setWeeklyDates] = useState({
    startDate: thisWeek.startDate,
    endDate: thisWeek.endDate,
  });

  const weekdays = getNextThreeWeekdays(date);
  const [rangeType, setRangeType] = useState<RangeType>("today");
  const { workoutPlan } = useWorkoutPlan((state) => state);
  const currentDay = workoutPlan?.[weekdays[0].day];
  const isCurrentDayWorkoutAvailable = currentDay?.workoutDuration;

  const methods = useForm<FormData>({
    defaultValues: { weight: 0 },
    resolver: zodResolver(weightSchema),
  });

  const { handleSubmit, reset } = methods;

  const {
    weeklyMacronutrientsGraphData,
    handleSubmitCheckInAnswers,
    customSleepDataLoading,
    updateCustomSleepData,
    goalData,
    refetchAppleHealthData,
    showWeightModal,
    handleWeightSubmit,
    handleWeightModalClose,
    isSubmittingWeight,
  } = useHome(weeklyDates.startDate, weeklyDates.endDate, rangeType);

  const totalGoal = rangeType === "week" ? 4200 : 600;
  const actualCalories = goalData?.totalCalories ?? 0;
  const displayedLeft = Math.min(actualCalories, totalGoal);
  const cappedProgress = Math.min(actualCalories, totalGoal);

  function formatNutritionChartData(apiData: DailyBreakdownEntry[]) {
    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const result = [];
    let maxTotal = 0;

    const apiDataMap = apiData.reduce((map, entry) => {
      const day = new Date(entry.date).getUTCDay();
      map[day] = entry;
      return map;
    }, {} as Record<number, DailyBreakdownEntry>);

    for (let i = 0; i < 7; i++) {
      const entry = apiDataMap[i];
      const protein = entry?.total_protein_kcal ?? 0;
      const carbs = entry?.total_carbs_kcal ?? 0;
      const fats = entry?.total_fats_kcal ?? 0;
      const fiber = entry?.total_fiber ?? 0;

      const proteinInGrams = entry?.total_protein ?? 0;
      const carbsInGrams = entry?.total_carbs ?? 0;
      const fatsInGrams = entry?.total_fats ?? 0;
      const totalCalories =
        formatNumber(entry?.total_calories, false, true) ?? 0;

      const total = protein + carbs + fats;
      if (total > maxTotal) {
        maxTotal = total;
      }

      result.push({
        stacks: [
          {
            title: "Fiber",
            gramValue: formatNumber(fiber, true, true),
            value: fiber,
            color: theme.pallet.primaryBtn,
            barBorderTopLeftRadius: 20,
            totalCalories,
          },
          {
            title: "Fats",
            gramValue: formatNumber(fatsInGrams, true, true),
            value: fats,
            color: theme.pallet.yellow,
            barBorderTopLeftRadius: 20,
            totalCalories,
          },
          {
            title: "Carbs",
            gramValue: formatNumber(carbsInGrams, true, true),
            value: carbs,
            color: theme.pallet.orange,
            barBorderTopLeftRadius: 20,
            totalCalories,
          },
          {
            title: "Protein",
            gramValue: formatNumber(proteinInGrams, true, true),
            value: protein,
            color: theme.pallet.aquaGreen,
            barBorderTopLeftRadius: 20,
            totalCalories: formatNumber(totalCalories, true, true),
            radiusTopLeft: 8,
            radiusTopRight: 8,
          },
        ],
        label: dayLabels[i],
      });
    }

    return { chartData: result, maxValue: maxTotal };
  }

  const barChartData = useMemo(
    () =>
      formatNutritionChartData(
        weeklyMacronutrientsGraphData?.daily_breakdown ?? []
      ),
    [weeklyMacronutrientsGraphData?.daily_breakdown]
  );

  const onFormSubmit = async (data: FormData) => {
    try {
      await handleWeightSubmit(data.weight);
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  return (
    <Screen
      screenWithDefaultHorizontalPadding
      containerStyle={styles.screenContainer}
      ignoreBottomInsets
    >
      <CustomScrollView
        scrollYRef={scrollYRef}
        onRefresh={refetchAppleHealthData}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInUp.duration(500)}>
          <PrimaryHeader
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
        </Animated.View>

        {/* <AICard /> */}

        <Animated.View entering={FadeInUp.delay(100).duration(500)}>
          <CustomText style={styles.title} numberOfLines={2}>
            Hi {capitalizeFirstLetter(firstName ?? "")},
            <CustomText textColor="gray" style={styles.title}>
              {" "}
              let's make today count!
            </CustomText>
          </CustomText>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(200).duration(500)}>
          <DashboardBarChart
            scrollYRef={scrollYRef}
            title="Calories"
            unit="kcal"
            totalValue={
              formatNumber(
                weeklyMacronutrientsGraphData?.total_calories_intake,
                true,
                true
              ) ?? 0
            }
            data={barChartData?.chartData}
            maxValue={Math.max(
              barChartData?.maxValue,
              caloricGoalData?.caloric_goal
            )}
            onWeekChange={(week) => {
              if (week === "last") setWeeklyDates(lastWeek);
              else if (week === "current") setWeeklyDates(thisWeek);
              else if (week === "2wks") setWeeklyDates(twoWeeksAgo);
              else setWeeklyDates(threeWeeksAgo);
            }}
          />
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(300).duration(500)}>
          {showWeightModal && (
            <CustomView style={{ marginTop: 20 }}>
              <CollapsibleWeightin
                title="Quick weigh-in?"
                footerText={"Log your weight so your AI plan stays on point"}
              >
                <CustomView style={styles.collapsibleWeightContainer}>
                  <CustomText>
                    Pro tip: For the most accurate weight, step on the scale
                    first thing in the morning, after the restroom, no clothes,
                    no shoes. Just you and gravity 😉.
                  </CustomText>
                  <FormProvider {...methods}>
                    <CustomView
                      row
                      style={styles.collapsibleWeightContainerRow}
                    >
                      <ControlledTextInput
                        name="weight"
                        placeholder={"Enter your weight"}
                        keyboardType="numeric"
                        containerStyle={styles.inputContainer}
                      />
                      <CustomButton
                        type="lightBG"
                        title="Save"
                        onPress={handleSubmit(onFormSubmit)}
                        containerStyle={styles.weightSaveBtnContainer}
                        textStyle={styles.weightSaveBtnTextContainer}
                        isLoading={isSubmittingWeight}
                      />
                    </CustomView>
                  </FormProvider>
                </CustomView>
              </CollapsibleWeightin>
            </CustomView>
          )}
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(400).duration(500)}>
          {isCrossed === false && (
            <CollapsibleCheckInCard
              title="Weekly Check-in"
              containerStyle={styles.stepsCardContainer}
              footerText={
                isCompleted ? "Weekly Check-in saved" : "Weekly Check-in due."
              }
              isCompleted={isCompleted}
              onPressCross={async () => {
                try {
                  await handleSubmitCheckInAnswers({
                    isCross: true,
                    weekly_checklist_id: weeklyChecklistId,
                  });
                  setIsWeeklyCheckinCardCrossed(true);
                } catch (error) {
                  setIsWeeklyCheckinCardCrossed(false);
                }
              }}
            >
              <CustomText fontWeight="semibold">
                Why Weekly Check-ins Matter
              </CustomText>
              <CustomText textColor="gray" style={styles.cehckinDesc}>
                Your check-ins help our AI adjust your workouts and calories
                based on real progress. Stay on track, see results faster.
              </CustomText>
              <TouchableOpacity
                style={styles.startBtn}
                onPress={() =>
                  handlePremiumFeature(() =>
                    router.push(screenRoutes.WEEKLY_CHECKIN)
                  )
                }
              >
                <CustomText fontWeight="semibold">
                  {isCompleted ? "OK" : "Start"}
                </CustomText>
              </TouchableOpacity>
            </CollapsibleCheckInCard>
          )}
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(500).duration(500)}>
          <Card innerContainerStyle={styles.stepsCardContainer}>
            <CustomView row spaceBetween>
              <CustomText type="title">Goals</CustomText>
              <AnimatedTabBar>
                <RNTabBarOption onPress={() => setRangeType("today")}>
                  <CustomText>Daily</CustomText>
                </RNTabBarOption>
                <RNTabBarOption onPress={() => setRangeType("week")}>
                  <CustomText>Weekly</CustomText>
                </RNTabBarOption>
              </AnimatedTabBar>
            </CustomView>
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: screenRoutes.GOALS,
                  params: { currentTab: "Steps" },
                })
              }
            >
              <StepCard
                rightValue={rangeType === "week" ? 56140 : 8020}
                leftLabel="Step taken"
                leftValue={
                  formatNumber(goalData?.totalSteps, true, true) ?? "0"
                }
                icon={<SVG.StepsIcon height={ss(45)} />}
                progressValue={goalData?.totalSteps || 0}
                containerStyle={styles.card}
                totalProgress={rangeType === "week" ? 7 * 8020 : 8020}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: screenRoutes.GOALS,
                  params: { currentTab: "Sleep" },
                })
              }
            >
              <StepCard
                rightValue={rangeType === "week" ? "56h" : "8h"}
                leftLabel="Sleep Hours"
                leftValue={formatMinutesToTimeString(goalData?.totalSleep || 0)}
                icon={<SVG.BedIcon height={ss(45)} />}
                progressValue={goalData?.totalSleep || 0}
                containerStyle={styles.card}
                progressColor={theme.pallet.babyBlue}
                totalProgress={rangeType === "week" ? 3360 : 480}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: screenRoutes.GOALS,
                  params: { currentTab: "Calories" },
                })
              }
            >
              <StepCard
                rightValue={`${totalGoal}`}
                leftLabel="Calories Burn"
                leftValue={formatNumber(displayedLeft, true, true)}
                icon={<SVG.BurnIcon height={ss(45)} />}
                progressValue={cappedProgress}
                containerStyle={styles.card}
                progressColor={theme.pallet.yellow}
                totalProgress={totalGoal}
              />
            </TouchableOpacity>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(600).duration(500)}>
          <Card
            innerContainerStyle={[styles.stepsCardContainer, styles.lastCard]}
          >
            <CustomText type="title">
              {!isCurrentDayWorkoutAvailable ? "Rest Day" : "Today's Workout"}
            </CustomText>
            <CustomView style={styles.row}>
              {isCurrentDayWorkoutAvailable && (
                <CustomText fontWeight="semibold" textColor="gray">
                  {currentDay?.workoutName}
                </CustomText>
              )}
              {isCurrentDayWorkoutAvailable && (
                <CustomText
                  fontWeight="semibold"
                  textColor="gray"
                  style={styles.exercises}
                >
                  {parseInt(currentDay?.workoutDuration?.match(/\d+/)?.[0], 10)}{" "}
                  Min
                </CustomText>
              )}
            </CustomView>
            {!isCurrentDayWorkoutAvailable && (
              <CustomText style={styles.restDayDesc}>{restDayDesc}</CustomText>
            )}
            {isCurrentDayWorkoutAvailable &&
              currentDay?.exercises?.map((item) => {
                return (
                  <CustomView style={[styles.row, styles.exercises]}>
                    <CustomText
                      fontWeight="semibold"
                      numberOfLines={1}
                      style={styles.leftTitle}
                    >
                      {item.name}
                    </CustomText>

                    <CustomView style={styles.rightSection}>
                      <CustomText
                        numberOfLines={1}
                        style={styles.reps}
                        textColor="gray"
                        type="medium"
                      >
                        {item.reps} Reps
                      </CustomText>
                      <CustomText
                        numberOfLines={1}
                        style={styles.chip}
                        textColor="gray"
                        type="medium"
                      >
                        {item.sets} Sets
                      </CustomText>
                    </CustomView>
                  </CustomView>
                );
              })}

            <CustomButton
              title="See More"
              containerStyle={styles.btnContainer}
              textStyle={styles.btnText}
              onPress={() =>
                handlePremiumFeature(() =>
                  router.push({
                    pathname: screenRoutes.START_WORKOUT,
                    params: {
                      selectedDate: date,
                    },
                  })
                )
              }
            />
          </Card>
        </Animated.View>
      </CustomScrollView>
    </Screen>
  );
}

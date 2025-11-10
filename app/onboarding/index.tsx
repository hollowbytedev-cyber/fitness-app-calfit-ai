import { WorkoutPreferences } from "@/api/apiFunctions";
import { AgePicker } from "@/components/age-picker/AgePicker";
import AuthHeader from "@/components/auth-header/AuthHeader";
import { BottomHeightPicker } from "@/components/Bottom-Height-picker/BottomHeightPicker";
import { BottomSheetDropdown } from "@/components/bottom-sheet-dropdown/BottomSheetDropdown";
import { BottomWeightPicker } from "@/components/bottom-weight-picker/BottomWeightPicker";
import CountryPickerComponent from "@/components/country-picker/CountryPicker";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomImage } from "@/components/custom-image/CustomImage";
import CustomTextInput from "@/components/custom-text-input/CustomTextInput";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import { MultiSelectQuestion } from "@/components/multi-selection-question/MultiSelectQuestion";
import ProgressBar from "@/components/progress-bar/ProgressBar";
import { Screen } from "@/components/screen/Screen";
import { SingleSelectQuestion } from "@/components/single-select-question/SingleSelectQuestion";
import { WorkoutCounter } from "@/components/workout-counter/WorkoutCounter";
import { screenRoutes } from "@/constants/screenRoutes";
import { useAppleHealth } from "@/hooks/useAppleHealthData";
import { UserData } from "@/services/HealthService.ios";
import { useAssessmentStore } from "@/store/assessment";
import { useAuth } from "@/store/auth";
import { ss, useThemedStyle } from "@/theme";
import {
  calculateStrengthScore,
  generateUserNutritionData,
  getCardioLevel,
  getInjuries,
} from "@/utils/assessmentUtils";
import { mapBooleanOptions } from "@/utils/mapUtils";
import { capitalizeFirstLetter } from "@/utils/stringHelpers";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Platform, ScrollView, View, KeyboardAvoidingView } from "react-native";
import { styleProvider } from "./onboarding.styles";
import { useOnboarding } from "./useOnboarding";
import OnBoardingProgress from "../onboarding-progress";
import SubscriptionService from "@/services/SubscriptionService";
import { SVG } from "@/assets/svg/RootSVG";
import HealthReminderModal from "@/components/health-reminder-modal/HealthReminderModal";
import { useCampaignStore } from "@/store/campaignStore";

const Onboarding = () => {
  const styles = useThemedStyle(styleProvider);
  const {
    screens,
    currentStep,
    answers,
    setAnswer,
    nextStep,
    prevStep,
    isNextEnabled,
    setAnswers,
  } = useAssessmentStore();
  const {
    loading,
    caloricDetailLoading,
    updateOnboardingLoading,
    handleAddOnboarding,
    handleAddCaloricDetail,
    handleUpdateOnboarding,
    handleAddWorkout,
    addWorkoutLoading,
    handleUpdateCurrentWeight,
    updateCurrentWeightLoading,
  } = useOnboarding();
  const { setUserId, userId, setOnBoardingComplete, firstName } = useAuth(
    (state) => state
  );

  const campaign = useCampaignStore(state => state.campaign);

  const { healthData, fetchHealthData, isLoading } = useAppleHealth({
    onSuccess: handleSetHealDataInOnboarding,
    range: "today",
  });
  const router = useRouter();
  const isNextEnable = useMemo(() => isNextEnabled(), [answers, currentStep]);
  const isLastStep = currentStep === screens.length - 1;
  const isFirstStep = currentStep === 0;
  const isSecondStep = currentStep === 1;
  const currentScreen = screens[currentStep];
  const [isShowProgressScreen, setShowProgressScreen] = useState(false);

  function handleSetHealDataInOnboarding(userData: UserData | void) {
    try {
      if (!userData) {
        console.log("No health data available, proceeding to manual entry");
        nextStep();
        return;
      }
      const validAnswers: any = {};
      if (
        userData.gender &&
        userData.gender.toLowerCase() !== "unknown" &&
        userData.gender.trim() !== ""
      ) {
        validAnswers.gender = capitalizeFirstLetter(userData.gender);
      }
      // Check units - only set if valid
      // if (userData.unit && userData.unit.trim() !== "") {
      //   validAnswers.units = capitalizeFirstLetter(userData.unit);
      // }

      if (userData.age && userData.age > 0) {
        validAnswers.age = userData.age;
      }

      // if (
      //   userData.heightInInches &&
      //   userData.heightInInches > 0
      // ) {
      //   validAnswers.height = userData.heightInInches.toString();
      // }

      // Check weight - only set if valid (greater than 0 and reasonable)
      // if (
      //   userData.weightInPounds &&
      //   userData.weightInPounds > 0
      // ) {
      //   validAnswers.weight = userData.weightInPounds.toString();
      // }

      if (Object.keys(validAnswers).length > 0) {
        setAnswers(validAnswers);
      }
      nextStep();
    } catch (error) { }
  }


  useEffect(() => {
    if (healthData && Platform.OS === "ios") {
      console.log("healthData------>", healthData);
    }
  }, [healthData]);

  useEffect(() => {
    if (campaign && !answers.referral_code) {
      setAnswer('referral_code', campaign);
    }
  }, [campaign]);

  const handleFinish = async () => {
    setShowProgressScreen(true);
    try {
      //add or update onboarding assessment api call
      const res = userId
        ? await handleUpdateOnboarding(answers)
        : await handleAddOnboarding(answers);

      handleUpdateCurrentWeight({
        current_weight: answers?.weight,
        user_id: res?.user_id,
      });

      //Create Workout api call
      const { country, name, units, target_weight, ...rest } = answers;
      console.log("rest------->", rest);
      await handleAddWorkout({
        ...rest,
        user_id: res?.user_id,
      } as WorkoutPreferences);

      //set userId Globally
      if (!userId) {
        setUserId(res?.user_id);
        SubscriptionService.getInstance().initialize(res?.user_id)
      } else {
        //Asuming if userId already exists
        SubscriptionService.getInstance().initialize(userId)
      }

      const date = new Date();
      const { BMR, MACROS, TDEE } = generateUserNutritionData(answers);
      console.log("Hello workddddd_---", {
        userId: userId ? userId : res?.user_id,
        BMR,
        TDEE,
        caloricGoal: MACROS?.calories,
        proteinIntakeGoal: MACROS?.protein,
        carbsIntakeGoal: MACROS?.carbs,
        fatsIntakeGoal: MACROS?.fat,
        date: date?.toISOString(),
        fiberIntakeGoal: answers.gender === "Male" ? 30 : 20,
      });
      await handleAddCaloricDetail({
        userId: userId ? userId : res?.user_id,
        BMR,
        TDEE,
        caloricGoal: MACROS?.calories,
        proteinIntakeGoal: MACROS?.protein,
        carbsIntakeGoal: MACROS?.carbs,
        fatsIntakeGoal: MACROS?.fat,
        date: date?.toISOString(),
        fiberIntakeGoal: answers.gender === "Male" ? 30 : 20,
      });

      setOnBoardingComplete();

      setTimeout(() => {
        console.log("i am reading --->", {
          pathname: screenRoutes.ONBOARDING_STATS,
          params: {
            name: firstName,
            goal: answers.goal_expected,
            age: answers.age.toString(),
            strengthScore: calculateStrengthScore(
              answers.age,
              answers.gender,
              answers.goal_expected
            ).toString(),
            gender: answers.gender,
            weight: `${answers.weight} ${answers?.units == "Metric" ? "Kg" : "lbs"
              }`,
            cardioFitness: getCardioLevel(answers?.cardio_type),
            optimalIntensity: "Moderate",
            injuries: getInjuries(answers?.injuries),
          },
        });

        router.replace({
          pathname: screenRoutes.ONBOARDING_STATS,
          params: {
            goal: answers.goal_expected,
            workoutDays: answers.preferred_workout_days?.length ?? 0,
            workoutTime: answers.workout_length,
            calories: MACROS?.calories,
            protein: MACROS?.protein,
            carbs: MACROS?.carbs,
            fat: MACROS?.fat,
          },
        });
        setShowProgressScreen(false);
      }, 200);
    } catch (error) {
      console.log("error:--_", error);
      setShowProgressScreen(false);
    }
  };

  return isShowProgressScreen ||
    updateCurrentWeightLoading ||
    loading ||
    updateOnboardingLoading ||
    caloricDetailLoading ||
    addWorkoutLoading ? (
    <OnBoardingProgress
      isLoading={
        loading ||
        updateOnboardingLoading ||
        caloricDetailLoading ||
        addWorkoutLoading
      }
    />
  ) : (
    <Screen ignoreTopInsets>
      <CustomView style={styles.container}>
        <AuthHeader
          onBackPress={prevStep}
          showBackButton={!isFirstStep}
          rightText="Skip"
          showRightText={currentStep === 1}
          rightTextStyle={styles.skip}
          onPressRightText={nextStep}
        >
          <ProgressBar
            totalSteps={screens?.length ?? 0}
            currentStep={currentStep}
            containerStyle={styles.progressBar}
          />
        </AuthHeader>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : -100}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}
          >
            <CustomView>
              {currentScreen.key === "disclaimer" && (
                <>
                  <View style={styles.imageWrapper}>
                    <SVG.Disclamer height={ss(100)} width={ss(100)} />
                  </View>
                </>
              )}
              <CustomText
                type="title"
                style={[
                  styles.title,
                  currentScreen.textAlignment === "center"
                    ? styles.horizontalPadding
                    : undefined,
                ]}
                textAlignment={currentScreen.textAlignment}
              >
                {currentScreen.title === "name"
                  ? `${capitalizeFirstLetter(
                    firstName ?? ""
                  )}, is all the data below correct?`
                  : currentScreen.title}
              </CustomText>
            </CustomView>

            {/* Render each question in the current screen */}
            {currentScreen.questions.map((q, i) => {
              const selectedValue = answers[q.key];
              console.log("selectedValue", selectedValue);
              return (
                <View key={`${q.key}-${i}`} style={styles.innerContainer}>
                  {q.question && (
                    <CustomText
                      type="subtext"
                      style={[
                        styles.textQuestionTitle,
                        i === 1 ? styles.marginBottom : undefined,
                        currentScreen.textAlignment === "center"
                          ? styles.horizontalPadding
                          : undefined,
                      ]}
                      textAlignment={currentScreen.textAlignment}
                    >
                      {q.question}
                    </CustomText>
                  )}

                  {q.type === "text" && (
                    <CustomTextInput
                      containerStyle={styles.marginTop}
                      placeholder={q.placeholder ?? "Type your answer"}
                      value={selectedValue || ""}
                      onChangeText={(text) => setAnswer(q.key, text)}
                    />
                  )}

                  {q.type === "country" && (
                    <CountryPickerComponent
                      onCountrySelect={(selectedCountry) => {
                        setAnswer(q.key, selectedCountry);
                      }}
                      mainContainerStyle={styles.marginTop}
                      initialCountryName={selectedValue}
                    />
                  )}

                  {q.type === "health" && (
                    <>
                      <View style={styles.imageWrapper}>
                        <View style={styles.imageContainer}>
                          <CustomImage
                            source={require("@/assets/images/watchandmobile.png")}
                            style={styles.phoneImage}
                            resizeMode="contain"
                          />
                        </View>
                      </View>
                    </>
                  )}

                  {q.type === "options" && (
                    <>
                      <BottomSheetDropdown
                        snapPoints={q.bottomSheetSnapPoint} // use strings instead of numbers
                        items={q.options ?? []}
                        selectedValues={answers[q.key]}
                        onSelect={(selectedOption) => {
                          setAnswer(q.key, selectedOption);
                        }}
                        placeholder="Select an option"
                        title="Choose one"
                        buttonTitle={capitalizeFirstLetter(q.key)}
                        containerStyle={styles.marginTop}
                      />
                    </>
                  )}

                  {q.type === "date" && (
                    <AgePicker
                      label={capitalizeFirstLetter(q.key)}
                      setSelected={(selectedOption) => {
                        setAnswer(q.key, selectedOption);
                      }}
                      containerStyle={styles.marginTop}
                      initialValue={selectedValue}
                    />
                  )}

                  {q.type === "height-picker" && (
                    <>
                      <BottomHeightPicker
                        initialValue={selectedValue}
                        key={`height-picker-${q.key}`}
                        containerStyle={styles.marginTop}
                        label={
                          q.question ? q?.question : capitalizeFirstLetter(q.key)
                        }
                        unit={answers?.units?.toLowerCase()}
                        onValueChange={function (selectedVal: string): void {
                          console.log("val--->", parseFloat(selectedVal));
                          setAnswer(q.key, parseFloat(selectedVal));
                        }}
                        onClose={function (): void {
                          // throw new Error("Function not implemented.");
                        }}
                        disabled={!answers?.units}
                      />

                      {/* <BottomRulerPicker
                    key={`picker-${q.key}`}
                    containerStyle={styles.marginTop}
                    label={
                      q.question ? q?.question : capitalizeFirstLetter(q.key)
                    }
                    unit={q.key === "height" ? "''" : "lbs"}
                    min={q.key === "height" ? 4.0 : 50}
                    max={q.key === "height" ? 10.0 : 350}
                    step={q.key === "height" ? 0.1 : 1}
                    pickerValue={selectedValue}
                    onValueChange={(selectedVal) => {
                      setAnswer(q.key, parseFloat(selectedVal));
                    }}
                    open={false}
                    fractionDigits={q.key === "height" ? 1 : 0}
                  /> */}
                    </>
                  )}
                  {q.type === "weight-picker" && (
                    <>
                      <BottomWeightPicker
                        initialValue={
                          typeof selectedValue === "string"
                            ? parseInt(selectedValue)
                            : selectedValue
                        }
                        key={`weight-picker-${q.key}`}
                        containerStyle={styles.marginTop}
                        label={
                          q.question ? q?.question : capitalizeFirstLetter(q.key)
                        }
                        unit={answers?.units?.toLowerCase()}
                        onValueChange={function (selectedVal: string): void {
                          console.log("val--->", selectedVal);
                          setAnswer(q.key, parseFloat(selectedVal));
                        }}
                        disabled={!answers?.units}
                        onClose={function (): void {
                          // throw new Error("Function not implemented.");
                        }}
                      />
                    </>
                  )}

                  {q.type === "single-select" && (
                    <CustomView
                      style={
                        q.key === "workout_days" ? styles.paddingBottom : undefined
                      }
                    >
                      <SingleSelectQuestion
                        data={mapBooleanOptions(q?.options) ?? []}
                        selection={selectedValue}
                        onSelectionChange={(item) => {
                          setAnswer(q.key, item.key);
                        }}
                      />
                    </CustomView>
                  )}

                  {q.type === "multi-select" && (
                    <MultiSelectQuestion
                      data={mapBooleanOptions(q?.options) ?? []}
                      selectedOptions={selectedValue ?? []}
                      onSelectionChange={(items) => {
                        setAnswer(
                          q.key,
                          items.map((i) => i.key)
                        );
                      }}
                    />
                  )}

                  {q.type === "sheet" && (
                    <>
                      {/* <WorkoutCounter
                    count={
                      answers["workout_days_count"]
                        ? parseInt(answers["workout_days_count"])
                        : 0
                    }
                    onChange={(newCount: number) =>
                      setAnswer("workout_days_count", newCount?.toString())
                    }
                    max={7}
                  /> */}
                      {/* <CustomText
                    type="title"
                    style={[styles.title, { marginTop: ss(30) }]}
                  >
                    Choose Your Preferred Workout Days
                  </CustomText> */}
                      <MultiSelectQuestion
                        data={mapBooleanOptions(q.options ?? [])}
                        selectedOptions={selectedValue ?? []}
                        onSelectionChange={(items) => {
                          setAnswer(
                            q.key,
                            items.map((i) => i.key)
                          );
                        }}
                        titleStyle={styles.daysContainer}
                      />
                      {/* <WorkSheet
                    label="Custom Workout"
                    onWorkoutDaysSelected={(selectedDays) => {
                      setAnswer(q.key, selectedDays);
                    }}
                    workoutDaysOptions={q.options ?? []}
                    selectedWorkoutDays={selectedValue}
                    onCountChange={(newCount: number) => {
                      setAnswer("workout_days_count", newCount?.toString());
                    }}
                    currentCount={
                      answers["workout_days_count"]
                        ? parseInt(answers["workout_days_count"])
                        : 0
                    }
                  /> */}
                    </>
                  )}
                </View>
              );
            })}
          </ScrollView>
        </KeyboardAvoidingView>
      </CustomView>
      <View style={styles.bottomContainer}>
        <CustomButton
          title={isFirstStep ? "Accept & Continue" : isSecondStep ? "Continue" : isLastStep ? "Finish" : "Next"}
          onPress={
            isSecondStep ? fetchHealthData : isLastStep ? handleFinish : nextStep
          }
          disabled={!isNextEnable && !isFirstStep && !isSecondStep}
          isLoading={
            loading ||
            updateOnboardingLoading ||
            caloricDetailLoading ||
            addWorkoutLoading || isLoading
          }
        />
      </View>

      {/* below is the health reminder modal */}
      <HealthReminderModal visible={false} />

    </Screen>
  );
};

export default Onboarding;
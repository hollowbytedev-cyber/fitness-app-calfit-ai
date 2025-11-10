import { SVG } from "@/assets/svg/RootSVG";
import { BottomSheetDropdown } from "@/components/bottom-sheet-dropdown/BottomSheetDropdown";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import SelectContainer from "@/components/select-container/SelectContainer";
import { useTheme, useThemedStyle } from "@/theme";
import {
  gymTypes,
  preferredWorkoutDaysOptions,
  primaryGoalOptions,
  workoutDurationTypes,
} from "@/utils/constants";
import React, { useEffect, useState } from "react";
import Constants from "expo-constants";
import { styleProvider } from "./settings.styles";
import { screenRoutes } from "@/constants/screenRoutes";
import { useRouter } from "expo-router";
import { CustomView } from "@/components/custom-view/CustomView";
import CustomButton from "@/components/custom-button/CustomButton";
import { useSettings } from "./useSettings";
import { WorkSheet } from "@/components/workout-sheet/WorkSheet";
import { WorkoutPreferences } from "@/api/apiFunctions";
import {
  generateUserNutritionData,
  getFitnessGoal,
} from "@/utils/assessmentUtils";
import { useAuth } from "@/store/auth";
import { apiKeys } from "@/constants/apiRoutes";
import { useQueryClient } from "@tanstack/react-query";
import { Linking, Platform } from "react-native";
import IconButton from "@/components/icon-button/IconButton";
import { useWorkoutPlan } from "@/store/workoutPlan";
import { useLoggedWorkoutStore } from "@/store/loggedWorkoutPlanStore";
import { showSuccessToast, showErrorToast } from "@/utils/toastUtils";
import { useAssessmentStore } from "@/store/assessment";
import { useWeeklyCheckinStore } from "@/store/weeklyCheckIn";
import { handleGoogleLogout } from "@/services/googleAuth";
import { handleAppleLogout } from "@/services/AppleAuth.ios";
import { handlePremiumFeature } from "@/utils/subscriptionCheck";
import { useActiveWorkoutSessionStore } from "@/store/activeWorkoutSessionStore";

type initialDataType = {
  goal_expected: string;
  training_place: string;
  workout_length: number;
  preferred_workout_days: string[];
  // workout_days_count: number;
};

const Profile = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const styles = useThemedStyle(styleProvider);
  const { clearWorkoutPlan, resetWorkoutStore } = useWorkoutPlan(
    (state) => state
  );
  const { resetSessions } = useActiveWorkoutSessionStore((state) => state)
  const { clearLoggedWorkoutPlan } = useLoggedWorkoutStore();
  const { clearWeeklyCheckin } = useWeeklyCheckinStore.getState();

  const { logout, userId, isSocialLogin, isFree } = useAuth((s) => s);
  const theme = useTheme();
  const {
    addWorkoutLoading,
    caloricDetailLoading,
    onboardingData,
    updateOnboardingLoading,
    handleUpdateOnboarding,
    handleAddWorkout,
    handleAddCaloricDetail,
  } = useSettings();
  const { resetAssessment } = useAssessmentStore((s) => s);
  console.log("onboardingData", onboardingData);

  const [data, setData] = useState<initialDataType>({
    goal_expected: "",
    training_place: "",
    workout_length: 0,
    preferred_workout_days: [],
    // workout_days_count: 0,
  });
  console.log("DATA", data);

  useEffect(() => {
    if (onboardingData) {
      setData({
        goal_expected: onboardingData.goal_expected,
        preferred_workout_days: onboardingData.preferred_workout_days,
        training_place: onboardingData.training_place,
        // workout_days_count: onboardingData.workout_days_count ?? 1,
        workout_length: onboardingData.workout_length,
      });
    }
  }, [onboardingData]);

  const handleSave = async () => {
    try {
      const { updated_at, _id, ...rest } = onboardingData;

      // const workout_days_count = data.workout_days_count?.toString();
      const updateOnboardingPayload = {
        ...rest,
        ...data,
        // workout_days_count,
      };

      const { country, name, units, ...restWorkoutData } =
        updateOnboardingPayload;

      const date = new Date();
      const { BMR, MACROS, TDEE } = generateUserNutritionData(
        updateOnboardingPayload
      );
      const { userId } = useAuth.getState();

      const caloricDetailPayload = {
        userId: userId ?? "",
        BMR,
        TDEE,
        caloricGoal: MACROS?.calories,
        proteinIntakeGoal: MACROS?.protein,
        carbsIntakeGoal: MACROS?.carbs,
        fatsIntakeGoal: MACROS?.fat,
        date: date.toISOString(),
        fiberIntakeGoal: onboardingData?.gender === "Male" ? 30 : 20,
      };
      // Call all functions in parallel

      await Promise.all([
        handleUpdateOnboarding(updateOnboardingPayload),
        handleAddWorkout({
          ...restWorkoutData,
          user_id: userId,
        } as unknown as WorkoutPreferences),
        handleAddCaloricDetail(caloricDetailPayload),
      ]);
      //refetch these apis in router to sync data in global state management
      queryClient.invalidateQueries({ queryKey: [apiKeys.WORKOUT_DETAILS] });
      queryClient.invalidateQueries({ queryKey: [apiKeys.CALORIC_DETAILS] });
      queryClient.invalidateQueries({ queryKey: [apiKeys.ONBOARDING] });
      showSuccessToast("Settings have been updated successfully!");
      // ✅ All done
      console.log("All API calls completed!");
      // e.g. show a success toast or navigate
      // toast.success("Saved successfully!");
      // navigation.navigate("NextScreen");
    } catch (error) {
      console.log("error---->", error);
    }
  };

  const handleLogout = async () => {
    clearWorkoutPlan();
    clearLoggedWorkoutPlan();
    resetAssessment();
    clearWeeklyCheckin();
    handleGoogleLogout();
    handleAppleLogout();
    logout();
    resetWorkoutStore();
    resetSessions();
    router.dismissAll();
    router.replace("/splash");
  };

  const handleHelpCenter = async () => {
    try {
      const email = 'developer@physiiq.com';
      const subject = 'Support Request - CalfitAI Mobile';
      const body = 'Hi,\n\nI need help with:\n\n';

      const emailUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      const canOpen = await Linking.canOpenURL(emailUrl);
      if (canOpen) {
        await Linking.openURL(emailUrl);
      } else {
        showErrorToast('Please contact us directly at developer@physiiq.com');
      }
    } catch (error) {
      showErrorToast('Unable to open email client. Please contact us at developer@physiiq.com');
    }
  };

  return (
    <Screen screenWithDefaultHorizontalPadding>
      <PrimaryHeader title="Account" isShowRightBtn={false} />
      <CustomScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.contentContainer}
      >
        {!isFree && <SelectContainer
          onPress={() =>
            router.push({
              pathname: screenRoutes.SUBSCRIPTION,
              params: { isShowCrossIcon: "false", isBackIcon: "true" },
            })
          }
          title="Plan Settings"
          arrowType="right"
          subtitle="Update or Cancel your Plan here"
          containerStyle={styles.container}
        />}
        <SelectContainer
          onPress={() =>
            router.push({
              pathname: screenRoutes.EDIT_PROFILE,
              params: {
                age: onboardingData?.age,
                country: onboardingData?.country,
              },
            })
          }
          title="Profile"
          arrowType="right"
          subtitle="Edit your name, profile, etc here"
          containerStyle={styles.container}
        />
        {/* <SelectContainer
          onPress={() => {}}
          title="Payment Method"
          arrowType="right"
          subtitle="Manage your payment here"
          containerStyle={styles.container}
        /> */}
        <CustomText textColor="gray" style={styles.title}>
          Fitness
        </CustomText>

        <BottomSheetDropdown
          buttonTitle="Primary Goal"
          arrowType="right"
          snapPoints={["35%"]}
          items={primaryGoalOptions}
          selectedValues={data.goal_expected}
          onSelect={(data) => {
            setData((prev) => ({
              ...prev,
              goal_expected: data?.toString() ?? "",
            }));
          }}
          containerStyle={styles.container}
          leftTitleStyle={styles.leftTitle}
          rightLabelStyle={styles.rightLabelStyle}
        />
        <BottomSheetDropdown
          buttonTitle="Equipment Access"
          arrowType="right"
          snapPoints={["30%"]}
          items={gymTypes}
          selectedValues={data.training_place}
          onSelect={(data) => {
            setData((prev) => ({
              ...prev,
              training_place: data?.toString() ?? "",
            }));
          }}
          containerStyle={styles.container}
          leftTitleStyle={styles.leftTitle}
          rightLabelStyle={styles.rightLabelStyle}
        />
        <BottomSheetDropdown
          buttonTitle="Workout Duration"
          arrowType="right"
          snapPoints={["35%"]}
          items={workoutDurationTypes}
          selectedValues={data.workout_length}
          onSelect={(data: number) => {
            setData((prev) => ({
              ...prev,
              workout_length: data,
            }));
          }}
          containerStyle={styles.container}
          leftTitleStyle={styles.leftTitle}
          rightLabelStyle={styles.rightLabelStyle}
        />

        <WorkSheet
          label="Workout Days"
          workoutDaysOptions={preferredWorkoutDaysOptions}
          containerStyle={styles.container}
          onWorkoutDaysSelected={(selectedDays) => {
            setData((prev) => ({
              ...prev,
              preferred_workout_days: selectedDays,
            }));
          }}
          selectedWorkoutDays={data.preferred_workout_days}
          // onCountChange={(newCount: number) => {
          //   setData((prev) => ({
          //     ...prev,
          //     workout_days_count: newCount,
          //   }));
          // }}
          // currentCount={data.workout_days_count}
          rightLabel={`${data.preferred_workout_days?.length} Days`}
          rightLabelStyle={styles.rightLabelStyle}
        />
        <CustomText textColor="gray" style={styles.title}>
          Nutrition Goals
        </CustomText>
        <SelectContainer
          onPress={() => {
            const fitnessGoal = getFitnessGoal(
              onboardingData?.goal_expected ?? ""
            );
            router.push({
              pathname: screenRoutes.NUTRITION_DETAILS,
              params: {
                onboardingData: JSON.stringify(onboardingData),
                activityLevel: onboardingData?.activity_level,
                age: onboardingData?.age,
                fitnessGoal,
                gender: onboardingData?.gender,
                height: onboardingData?.height,
                weight: onboardingData?.weight,
              },
            });
          }}
          title="Nutrition Details"
          arrowType="right"
          subtitle="Customize your default or daily goals"
          containerStyle={styles.container}
        />
        <CustomText textColor="gray" style={styles.title}>
          More
        </CustomText>
        {!isSocialLogin && (
          <SelectContainer
            onPress={() => router.push(screenRoutes.CHANGE_PASSWORD)}
            title="Change Password"
            arrowType="right"
            containerStyle={styles.container}
            iconComponent={
              <IconButton
                icon="lock"
                color={theme.pallet.secondaryBackground}
              />
            }
          />
        )}
        <SelectContainer
          onPress={handleHelpCenter}
          title="Help Center"
          arrowType="right"
          containerStyle={styles.container}
          iconComponent={<SVG.LegalDocumentIcon />}
        />
        <SelectContainer
          onPress={() => router.push("/legal")}
          title="Legal"
          arrowType="right"
          containerStyle={styles.container}
          iconComponent={<SVG.FAQSIcon />}
        />
        <SelectContainer
          onPress={() => { }}
          title="FAQs"
          arrowType="right"
          containerStyle={styles.container}
          iconComponent={<SVG.HeadsetIcon />}
        />
        <SelectContainer
          onPress={handleLogout}
          title="Logout"
          arrowType="right"
          containerStyle={styles.container}
          iconComponent={
            <IconButton
              icon="log-out"
              color={theme.pallet.secondaryBackground}
            />
          }
        />
      </CustomScrollView>
      <CustomView style={styles.bottomContainer}>
        <CustomButton
          title={"Save"}
          onPress={() =>
            handlePremiumFeature(() => {
              handleSave();
            })
          }
          isLoading={
            updateOnboardingLoading || addWorkoutLoading || caloricDetailLoading
          }
        />
        <CustomView style={styles.versionCodeContainer}>
          <CustomText type="defaultSemiBold" textAlignment="center">
            Version: {Constants.expoConfig?.version}(
            {Platform.OS === "android"
              ? Constants.expoConfig?.android?.versionCode
              : Constants.expoConfig?.ios?.buildNumber}
            )
          </CustomText>
        </CustomView>
      </CustomView>
    </Screen>
  );
};

export default Profile;

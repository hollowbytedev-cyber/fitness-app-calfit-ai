import { Question, WeeklyCheckInQuestionnaireType } from "@/api/apiTypes";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomKeyboardAwareScrollView } from "@/components/custom-keyboard-aware-scroll-view/CustomKeyboardAwareScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import IconButton from "@/components/icon-button/IconButton";
import { RenderQuestion } from "@/components/render-questions/RenderQuestions";
import { Screen } from "@/components/screen/Screen";
import { WithProgress } from "@/components/with-progress/WithProgress";
import { convertNumbersToStrings } from "@/constants/stringUtils";
import { useWeeklyCheckinStore } from "@/store/weeklyCheckIn";
import { ss, useThemedStyle } from "@/theme";
import { showSuccessToast } from "@/utils/toastUtils";
import { format } from "date-fns";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { StyleSheet, TouchableOpacity } from "react-native";
import { z } from "zod";
import { useWeeklyCheckin } from "./useWeeklyCheckin";
import { styleProvider } from "./WeeklyCheckin.styles";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams } from "expo-router";
import { Card } from "@/components/card/Card";

function generateZodSchema(
  formData: WeeklyCheckInQuestionnaireType["question_sections"]
) {
  const shape: Record<string, any> = {};

  formData.forEach((section) => {
    section.questions.forEach((question) => {
      const id = question.id;

      if (question.required) {
        switch (question.type) {
          case "text":
          case "singleselect":
            shape[id] = z
              .string()
              .min(1, { message: `${question.label} is required` });
            break;
          default:
            shape[id] = z.any(); // fallback if unknown type
        }
      } else {
        switch (question.type) {
          case "text":
          case "singleselect":
            shape[id] = z.string().optional();
            break;
          default:
            shape[id] = z.any().optional();
        }
      }

      // Handle conditional follow-up
      if (question.conditional_followup) {
        const followup = question.conditional_followup.question;
        const followupId = `${question.id}_followup`;

        if (followup.required) {
          shape[followupId] = z
            .string()
            .min(1, { message: `Follow-up for ${question.label} is required` });
        } else {
          shape[followupId] = z.string().optional();
        }
      }
    });
  });

  return z.object(shape);
}

type WeeklyCheckInScreenParams = {
  submittedAnswers: string;
  isEditEnabled: string;
};

const WeeklyCheckin = () => {
  const router = useRouter();
  const styles = useThemedStyle(styleProvider);

  const { submittedAnswers, isEditEnabled } =
    useLocalSearchParams<WeeklyCheckInScreenParams>();

  const {
    isCompleted,
    weeklyCheckinAnswers,
    setWeeklyCheckinCompleteStatus,
    weeklyChecklistId,
  } = useWeeklyCheckinStore((state) => state);

  const canUpdateCheckIn = isEditEnabled !== "false";
  const answers = submittedAnswers
    ? JSON.parse(submittedAnswers)
    : weeklyCheckinAnswers;

  const [isEditMode, setIsEditMode] = useState(false);

  const {
    weeklyCheckInLoading,
    weeklyCheckInQuestions,
    handleSubmitCheckInAnswers,
    isLoadingWeeklyCheckIn,
  } = useWeeklyCheckin();

  const validationSchema = useMemo(() => {
    if (weeklyCheckInQuestions?.question_sections) {
      return generateZodSchema(weeklyCheckInQuestions?.question_sections);
    }
    // Fallback schema if data isn't ready yet
    return z.object({});
  }, [weeklyCheckInQuestions?.question_sections]);

  const methods = useForm<FormData>({
    resolver: zodResolver(validationSchema),
    defaultValues: isCompleted ? convertNumbersToStrings(answers) : {},
    mode: "onBlur",
  });

  console.log("initialValues------->", answers);
  // console.log("validaiton schema-------->", JSON.stringify());
  const handleSubmit = methods.handleSubmit(
    async (values) => {
      console.log("✅ Submitted values:", values);
      setWeeklyCheckinCompleteStatus(true, values);
      await handleSubmitCheckInAnswers({
        payload: values,
        isCompleted: true,
        weekly_checklist_id: weeklyChecklistId,
      });
      router.back();
      showSuccessToast("Weekly check-in saved successfully.");
    },
    (errors) => {
      console.log("❌ Validation errors:", errors);
    }
  );
  const today = new Date(); // or any other date
  const formatted = format(today, "MMMM d");

  return (
    <>
      <CustomView style={StyleSheet.absoluteFill}>
        <Screen
          screenWithDefaultHorizontalPadding
          containerStyle={styles.screen}
        >
          <WithProgress isLoading={weeklyCheckInLoading} centered>
            <CustomView style={[styles.row, styles.headerContainer]}>
              <TouchableOpacity
                style={styles.crossContainer}
                onPress={() => router.back()}
              >
                <IconButton icon="x" size={ss(22)} pointerEvents="none" />
              </TouchableOpacity>
              {isCompleted && canUpdateCheckIn && (
                <TouchableOpacity
                  style={styles.editContainer}
                  onPress={() => setIsEditMode(true)}
                >
                  <IconButton
                    icon="edit-2"
                    size={ss(18)}
                    pointerEvents="none"
                  />
                </TouchableOpacity>
              )}
            </CustomView>

            <CustomKeyboardAwareScrollView
              contentContainerStyle={styles.scrollContainer}
            >
              <CustomText type="title" style={styles.title}>
                What's happening today, {formatted}?
              </CustomText>
              <FormProvider {...methods}>
                {weeklyCheckInQuestions?.question_sections?.map(
                  (section, index) => (
                    <React.Fragment key={section.title}>
                      <CustomText
                        style={styles.sectionTitle}
                        fontWeight="semibold"
                      >
                        {index + 1}. {section.title}
                      </CustomText>
                      <Card
                        innerContainerStyle={styles.gradientBox}
                        removeShadow
                      >
                        {section?.questions?.map((question) => (
                          <RenderQuestion
                            key={question.id}
                            question={question}
                            watch={methods.watch}
                            disabled={isCompleted && !isEditMode}
                          />
                        ))}
                      </Card>
                    </React.Fragment>
                  )
                )}
              </FormProvider>
            </CustomKeyboardAwareScrollView>
            {(!isCompleted || isEditMode) && (
              <CustomView style={styles.bottomContainer}>
                <CustomButton
                  title="Save Journal"
                  onPress={handleSubmit}
                  isLoading={isLoadingWeeklyCheckIn}
                />
              </CustomView>
            )}
          </WithProgress>
        </Screen>
      </CustomView>
    </>
  );
};

export default WeeklyCheckin;

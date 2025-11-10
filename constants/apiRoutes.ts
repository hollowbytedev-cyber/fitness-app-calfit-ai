import config from "@/config";

export const apiRoutes = {
  BASE_URL: config.baseURL,
  AUTH: {
    SIGNUP: "/auth/signup",
    LOGIN: "/auth/login",
    FORGOT_PASSWORD: "/auth/forgot-password",
    CHANGE_PASSWORD: "/auth/change-password-app",
    DELETE_ACCOUNT: "/auth/delete-account",
    VALIDATE_TOKEN: "/auth/validate-token",
    LOGOUT: "/auth/logout",
    REFRESH_TOKEN: "/auth/refresh-token",
    SOCIAL_AUTH_USER_MAPPING: "/auth/add-user-mapping",
    RESEND_EMAIL_OTP: "/auth/resend-signup-otp",
    VERIFY_EMAIL_OTP: "/auth/verify-signup-otp",
  },
  ONBOARDING: {
    ADD_ONBOARDING_USER: "/onboarding/add-onboarding-user/",
    GET_ONBOARDING_USER: "/onboarding/get-onboarding-user/",
    UPDATE_ONBOARDING_USER: "/onboarding/update-onboarding-user/",
    DELETE_ONBOARDING_USER: "/onboarding/delete-onboarding-user/",
    GET_USER_ID: "/onboarding/get-user-id/",
    WEIGHT_GRAPH: "/onboarding/get-user-current-weights/",
    UPDATE_CURRENT_WEIGHT: "/onboarding/add-user-current-weight/",
    CHECK_WEEKLY_POP_UP_WEIGHT: "/onboarding/check-weekly-popup-for-week/",
    SUBMIT_WEEKLY_POP_UP_WEIGHT: "/onboarding/submit-weekly-weight-for-week/"
  },
  NUTRITION: {
    GET_CALORIC_DETAILS: "/caloric/get-caloric-detail",
    ADD_CALORIC_DETAILS: "/caloric/add-caloric-detail/",
    UPDATE_CALORIC_DETAILS: "/caloric/update-caloric-details/",
    GET_ALL_FOOD_DETAILS: "/food/get-all-food-details/",
    GET_FOOD_BY_ID: "/food/get-food-detail",
    ADD_FOOD_CONSUMPTION: "/food_history/add-food-consumption/",
    UPDATE_FOOD_CONSUMPTION: "/food_history/update-food-consumption/",
    GET_FOOD_CONSUMPTION: "/food_history/get-food-consumption",
    GET_ACHIEVED_GOAL: "/food_history/get-achieved_goal",
    SEARCH_FOOD_LIST: "/food/search-food-detail/",
    SEARCH_FOOD_DETAIL: "/food/get-food-detail-by-id/",
    DELETE_FOOD_CONSUMPTION: "/food_history/delete-food-consumption/",
    CREATE_FOOD: "/food/add-food-detail/",
    GET_FOOD_CONSUMPTION_HISTORY: "/food_history/get-food-consumption-history",
    BARCODE_SCAN: "/food/get-food-detail-by-barcode/",
    WEEKLY_FOOD_HISTORY: "/food_history/get-weekly-achieved-goal",
    GET_MACRONUTRIENTS_SUMMARY: "food_history/get-macronutrients-summary",
    GET_NUTRITION_DETAILS: "admin/nutrition/get-achieved-goal",
  },
  WORKOUT: {
    ADD_WORKOUT: "/workout_creation/create-workout-plan/",
    GET_WORKOUT_DETAILS: "/workout_creation/get-latest-workout-plan/",
    GET_WORKOUT_DETAILS_PROGRESSION: "/workout_creation/get-workout-with-progression/",
    LOG_WORKOUT: "/workout_history/add-or-update-workout-history/",
    ADD_MANUAL_EXERCISE_TO_WORKOUT: "/workout_creation/add-manual-exercises",
    UPDATE_EXERCISE_STATUS_IN_WORKOUT: "/workout_creation/update-exercise-status-by-index",
    REPLACE_EXERCISE_IN_WORKOUT: "/workout_creation/replace-exercise",

    GET_LOGGED_WORKOUT: "/workout_history/get-workout-history/",
    WORKOUT_LOGS_LISTING: "workout_history/get-all-workout-history",

    GET_EXERCISE_LIST: "/custom/get-exercise-list",
    ADD_CUSTOM_WORKOUT: "/custom/add-custom-workout",
    GET_CUSTOM_WORKOUT_LIST: "custom/get-custom-workouts",
    DELETE_CUSTOM_WORKOUT: "custom/delete-custom-workout",
    GET_CUSTOM_WORKOUT: "custom/get-custom-workout",
    UPDATE_CUSTOM_WORKOUT: "custom/update-custom-workout/",
    REORDER_EXERCISES: "/workout_creation/reorder-exercises",
  },
  CHECKIN: {
    GET_WEEKLY_CHECKIN_QUESTIONS:
      "weekly_checklist/get-weekly-questions-sections/",
    SUBMIT_WEEKLY_CHECKIN:
      "submitted_checklist/add-or-update-weekly-checklist/",
    GET_WEEKLY_CHECKIN_ID:
      "submitted_checklist/get-latest-weekly-checklist-id/",
    GET_WEEKLY_CHEKIN_ANSWERS: "submitted_checklist/get-weekly-checklist/",
  },

  MEASUREMENTS: {
    ADD_MEASUREMENT: "measurements/add-or-update-body-measurements",
    MEASUREMENTS_LIST: "measurements/get-all-body-measurements",
  },
  DASHBOARD: {
    ADD_UPDATE_CUSTOM_SLEEP_DATA: "goals/add-or-update-custom-sleep-data/",
    ADD_APPLE_HEALTH_DATA: "goals/add-apple-health-data/",
    GET_APPLE_HEALTH_DATA: "goals/get-apple-health-data/",
  },
  NOTIFICATIONS: {
    REGISTER_TOKEN: "admin/notification/register-token",
    NOTIFICATIONS_LIST: "admin/notification/user-history",
    MARK_NOTIFICATION_OPENED: "admin/notification/mark-opened"
  },
  CONFIG: {
    APP_CONFIG_DATA: "Config/get-app-config-data"
  }
};

export const apiKeys = {
  CALORIC_DETAILS: "caloricDetails",
  ACHIEVED_GOALS: "achievedGoals",
  FOOD_HISTORY: "foodHistory",
  FOOD_HISTORY_LIST: "foodHistoryList",
  ALL_FOOD_LIST: "allFoodList",
  FOOD_DETAIL: "foodDetail",
  BARCODE: "barcode",
  CUSTOM_BAR_CODE: "customBarcode",
  WEEKLY_INTAKE_CALORIES: "weeklyIntakeCalories",
  WORKOUT_DETAILS: "workoutDetails",
  WORKOUT_DETAILS_WITH_PROGRESSION: "workoutDetailsProgression",
  LOGGED_WORKOUT_DETAILS: "loggedWorkoutDetails",
  SEARCH_FOOD_HISTORY: "searchFoodHistory",
  ONBOARDING: "onboarding",
  WEEKLY_CALORIES_SUMMARY_CHART: "weeklyCaloriesSummaryChart",
  WEEKLY_CHECKIN_QUESTIONS: "weeklyCheckInQuestions",
  IS_WEEKLY_CHECKIN_COMPLETE: "isWeeklyCheckinComplete",
  GET_WEIGHT_GRAPH_DATA: "getWeightGraphData",
  UPDATE_CURRENT_WEIGHT: "onboarding/add-user-current-weight/",
  weeklyCheckInLogsList: "weeklyCheckinLogsList",
  measurementList: "measurementList",
  workoutLogsList: "workoutLogsList",
  NUTRITION_DETAILS: "nutritionDetails",
  APPLE_HEALTH_GOALS: "appleHealthGoals",
  APPLE_HEALTH_SLEEP_GOALS: "appleHealthSleepGoals",
  CHECK_WEEKLY_WEIGHT_POPUP: "checkWeeklyWeightPopup",
  NOTIFICATIONS_LIST: "notificationsList",
  EXERCISE_LIST: "exerciseList",
  CREATE_CUSTOM_WORKOUT: "createCustomWorkout",
  CUSTOM_WORKOUT_LIST: "customWorkoutList",
  ADD_MANUAL_EXERCISE_TO_WORKOUT: "addManualExerciseToWorkout",
  UPDATE_EXERCISE_STATUS_IN_WORKOUT: "updateExerciseStatusInWorkout",
  REPLACE_EXERCISE_IN_WORKOUT: "replaceExerciseInWorkout",
  APP_CONFIG: 'app-config',
};

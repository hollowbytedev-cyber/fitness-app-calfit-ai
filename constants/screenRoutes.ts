export const screenRoutes = {
  //AUTH
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
  VERIFY_OTP: "/verify-otp",

  //Onboarding
  ONBOARDING: "/onboarding",
  ONBOARDING_PROGRESS: "/onboarding-progress",
  ONBOARDING_STATS: "/onboarding-stats",
  SUBSCRIPTION: "/subscription",

  //Nutrition
  MEAL_PLAN: "/meal-plan",
  Food_History: "/food-history",
  LOG_FOOD: "/log-food",
  ADD_MEAL: "/add-meal",
  HOME: "/",
  ADD_FOOD: "/add-food",

  //Workout
  START_WORKOUT: "/start-workout",
  WORKOUT_DETAILS: "/workout-details",
  WORKOUT_SCHEDULE: "/workout-schedule",
  HEALTH_DETAILS: "/health-details",
  CREATE_WORKOUT: "/create-workout",
  MY_WORKOUTS: "/my-workout",
  START_MY_WORKOUT: "/start-my-workout",

  //Profile
  SETTINGS: "/settings",
  NUTRITION_DETAILS: "/nutrition-details",
  EDIT_PROFILE: "/edit-profile",
  DELETE_ACCOUNT: "/delete-account",
  LOGS: "/logs",
  LOGS_WORKOUT_HISTORY: "/workout-history",
  LOGS_CHECKIN_HISTORY: "/weekly-checkin-log",
  MEASUREMENTS_LOG: "/measurements-log",
  MEASUREMENTS_LIST: "/measurements-list",
  ADD_MEASUREMENT: "/add-measurements",
  WORKOUT_LOG_DETAILS: "/log-exercise-detail",
  CHANGE_PASSWORD: "/change-password",
  LEGAL: "/legal",

  //Home
  WEEKLY_CHECKIN: "/weekly-checkin",
  GOALS: "/goals",
  NOTIFICATIONS:"/notifications"
} as const;

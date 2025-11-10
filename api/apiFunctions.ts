const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
import { apiRoutes } from "@/constants/apiRoutes";
import { makeParams } from "@/constants/apiUtils";
import { useAuth } from "@/store/auth";
import { ExerciseSet } from "@/store/workoutPlan";
import { ROLES } from "@/utils/constants";
import {
  AddMeasurementType,
  AppleHealthGoalDataBody,
  AppleHealthResponse,
  CustomSleepData,
  ExerciseMediaType,
  MacronutrientsSummaryResponse,
  MeasurementsResponse,
  NutritionDetailsResponse,
  onboardingDataType,
  UserMapping,
  WeeklyCheckin,
  WeeklyCheckInQuestionnaireType,
  WeightRecordsResponse,
  WorkoutHistoryApiResponse,
} from "./apiTypes";
import { axiosInstance } from "./axiosConfiguration";
import config from '@/config';

interface LoginPayload {
  email: string;
  password: string;
}

interface SignUpPayload {
  firstName: string;
  lastName: string;
  // country: string;
  email: string;
  password: string;
}
interface AddOnboardingPayload {
  name: string;
  country: string;
  gender: string;
  units: string;
  age: number;
  height: number;
  weight: number;
  target_weight?: number;
  goal_expected: string;
  injuries: string[];
  training_place: string;
  gym_type: string;
  equipment_type: string[];
  cardio_type: string[];
  preferred_workout_days?: string[];
  workout_days?: string;
  workout_length: number;
  activity_level: string;
  workout_method: string;
  created_at: string;
}

interface AddCaloricDetailApiPayload {
  userId: string;
  caloricGoal: number;
  BMR: number;
  TDEE: number;
  proteinIntakeGoal: number;
  carbsIntakeGoal: number;
  fatsIntakeGoal: number;
  date: string;
  fiberIntakeGoal: number;
}
export interface FoodListResponseType {
  food_id: string;
  food_name: string;
  food_description: string;
  food_type: string;
  food_url: string;
  brand_name?: string;
}

export type MealEntry = {
  mealId: string;
  name: string;
  numberOfServings: number;
  servingSize: string;
  totalMealCalories: number;
  proteinIntake: number;
  fatsIntake: number;
  carbsIntake: number;
  fiberIntake: number;
  mealType: string;
  description?: string;

  sugarIntake?: number;
  saturatedFatIntake?: number;
  polyunsaturatedFatIntake?: number;
  transFatIntake?: number;
  cholesterolIntake?: number;
  sodiumIntake?: number;
  potassiumIntake?: number;
  vitaminAIntake?: number;
  vitaminCIntake?: number;
  calciumIntake?: number;
  ironIntake?: number;
  brandName?: string;
  dateCreated: string;
};

export interface Serving {
  serving_id: string;
  serving_description: string;
  measurement_description: string;
  metric_serving_amount: string;
  metric_serving_unit: string;
  number_of_units: string;
  calories: string;
  fat: string;
  carbs: string;
  protein: string;
  fiber: string;
  [key: string]: string; // For other nutrition fields
}

export interface FoodData {
  food_id: string;
  food_name: string;
  food_type: string;
  servings: {
    serving: Serving[];
  };
}

export type FoodEntry = {
  food_name: string;
  serving_size: string;
  number_of_serving: number;
  brand_name: string;
  barcode_id: string;
  carbs: number;
  fats: number;
  saturated_fat: number;
  polyunsaturated_fat: number;
  trans_fat: number;
  cholesterol: number;
  sodium: number;
  potassium: number;
  total_calroies: number;
  sugar: number;
  protein: number;
  vitamin_a: number;
  vitamin_c: number;
  calcium: number;
  iron: number;
  fiber: number;
};

export interface FoodHistoryItem {
  sugar: any;
  _id: string;
  description: string;
  meal_id: string;
  number_of_serving: number;
  meals: string;
  total_meal_calories?: number | null;
  serving_size?: string | null;
  fats_intake?: number | null;
  carbs_intake?: number | null;
  protein_intake?: number | null;
  fiber_intake?: number | null;
  created_at: string;
}

export type WorkoutPreferences = {
  user_id: string;
  gender: string;
  age: number;
  height: number;
  weight: number;
  goal_expected: string;
  injuries: string[];
  training_place: string;
  gym_type: string;
  equipment_type: string[];
  cardio_type: string[];
  preferred_workout_days: string[];
  workout_days: string;
  workout_length: number;
  activity_level: string;
  workout_method: string;
  created_at: string; // ISO string date
};

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  duration: string;
  detail_instructions: string[];
  abbreviations: {
    [key: string]: string;
  } | null;
  weightPlaceholder?: string;
  repsPlaceholder?: string;
  media?: ExerciseMediaType;
}

interface StrengthTraining {
  exercises: Exercise[];
}

interface Cardio {
  type: string | null;
  duration: string | null;
}

interface WarmupCoolDown {
  duration: string | null;
  exercises: string[];
  instructions: string | null;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  warmup: WarmupCoolDown;
  strengthTraining: StrengthTraining;
  cardio: Cardio;
  coolDown: WarmupCoolDown;
}

export type WarmUpExercisesType = {
  duration: string | null;
  exercises: string[];
  instructions?: string | null;
  isCompleted?: boolean;
};

export interface WorkoutPlanResponse {
  workoutPlan: {
    name: string;
    description: string;
    goal: string;
    duration: string;
    activityLevel: string;
    injuryConsiderations: string;
    equipment_needed: string[];
    workoutSchedule: {
      day: string;
      focus: string;
      warmup: WarmUpExercisesType;
      strengthTraining: {
        exercises: Exercise[];
      };
      cardio: WarmUpExercisesType;
      coolDown: WarmUpExercisesType;
    }[];
    generalNotes: string[];
  };
  user_id: string;
  created_at: string;
  id: string;
}
type LoggedWarmUpExercisesType = {
  duration: string;
  isCompleted?: boolean;
};
export interface LoggedWorkoutPlanResponse {
  cardio: null | LoggedWarmUpExercisesType;
  coolDown: null | LoggedWarmUpExercisesType;
  warmup: null | LoggedWarmUpExercisesType;
  created_at: string;
  day: string;
  exercises: { name: string; sets: ExerciseSet[] };
  userId: string;
  workout_id: string;
  workout_name: string;
  _id: string;
}

export type LogWorkoutType = {
  workout_id: string;
  day: string;
  workout_name: string;
  exercises: any[]; // or define a specific Exercise[] type if available
  created_at: string; // ISO date string
};

export type FoodItemType = {
  _id: string;
  calcium: number;
  carbs: number;
  cholesterol: number;
  created_at: string; // ISO 8601 datetime string
  description: string | null;
  fats: number;
  fiber: number | null;
  food_name: string;
  iron: number;
  number_of_serving: number;
  polyunsaturated_fat: number;
  potassium: number;
  protein: number;
  saturated_fat: number;
  serving_size: string;
  sodium: number;
  sugar: number;
  total_calroies: number; // assuming this is not a typo
  trans_fat: number;
  vitamin_a: number;
  vitamin_c: number;
};

type FoodDetailResponse = {
  food_detail: FoodItemType;
  message: string;
};

export const loginApi = async ({ email, password }: LoginPayload) => {
  const response = await axiosInstance.post(apiRoutes.AUTH.LOGIN, {
    email,
    password,
  });
  return response.data; // access_token, user, etc.
};

export const signUpApi = async ({
  firstName,
  lastName,
  email,
  password,
  // country,
}: SignUpPayload) => {
  console.log("i am calling---->", {
    first_name: firstName,
    last_name: lastName,
    email,
    password,
  });
  const response = await axiosInstance.post(apiRoutes.AUTH.SIGNUP, {
    email,
    first_name: firstName,
    last_name: lastName,
    // country,
    password,
    role: ROLES.USER,
  });
  return response.data; // access_token, user, etc.
};

export const changePasswordApi = async ({
  currentPassword,
  newPassword,
}: {
  currentPassword: string;
  newPassword: string;
}) => {
  const response = await axiosInstance.post(apiRoutes.AUTH.CHANGE_PASSWORD, {
    current_password: currentPassword,
    new_password: newPassword,
    invalidate_other_sessions: true
  });
  return response.data;
};

export const forgotPasswordApi = async (email: string) => {
  const response = await axiosInstance.post(apiRoutes.AUTH.FORGOT_PASSWORD, {
    email,
  });
  return response.data;
};

export const verifyEmailOtpApi = async ({
  email,
  otp,
}: {
  email: string;
  otp: string;
}) => {
  try {
    const response = await axiosInstance.post(apiRoutes.AUTH.VERIFY_EMAIL_OTP, {
      email: email,
      otp_code: otp,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const resendEmailOtpApi = async ({
  email,
}: {
  email: string;
}) => {
  try {
    const response = await axiosInstance.post(apiRoutes.AUTH.RESEND_EMAIL_OTP, {
      email: email,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteAccountApi = async (confirmation: string) => {
  const response = await axiosInstance.delete(apiRoutes.AUTH.DELETE_ACCOUNT, {
    data: {
      confirmation: "DELETE",
    },
  });
  return response.data;
};

export const addOnboardingApi = async (payload: AddOnboardingPayload) => {
  try {
    console.log("payload add onboarding", payload);
    const response = await axiosInstance.post(
      apiRoutes.ONBOARDING.ADD_ONBOARDING_USER,
      payload
    );
    return response.data; // access_token, user, etc.
  } catch (error) {
    console.log("error))))))))))))", error);
    throw error;
  }
};

export const updateOnboardingApi = async (payload: AddOnboardingPayload) => {
  console.log("payload------__>", payload);
  try {
    const response = await axiosInstance.put(
      apiRoutes.ONBOARDING.UPDATE_ONBOARDING_USER,
      payload
    );
    return response.data; // access_token, user, etc.
  } catch (error) { }
};

export const addWorkoutApi = async (payload: WorkoutPreferences) => {
  try {
    // const { userId } = useAuth.getState();
    console.log("workout creation  payload------>", {
      ...payload,
      // user_id: userId,
      gym_type: "",
    });
    const response = await axiosInstance.post(apiRoutes.WORKOUT.ADD_WORKOUT, {
      ...payload,
      // user_id: userId,
      gym_type: "",
    });

    console.log("response.data===>", response.data);
    return response.data; // access_token, user, etc.
  } catch (error) { }
};

export const addCaloricDetailApi = async (
  payload: AddCaloricDetailApiPayload
) => {
  console.log("checking------>", {
    user_id: payload.userId,
    caloric_goal: payload.caloricGoal,
    BMR: payload.BMR,
    TDEE: payload.TDEE,
    macronutrient_goal: {
      protein_intake_goal: payload.proteinIntakeGoal,
      carbs_intake_goal: payload.carbsIntakeGoal,
      fats_intake_goal: payload.fatsIntakeGoal,
      fiber_intake_goal: payload.fiberIntakeGoal,
    },
    date: payload.date,
  });
  const response = await axiosInstance.post(
    apiRoutes.NUTRITION.ADD_CALORIC_DETAILS,
    {
      user_id: payload.userId,
      caloric_goal: payload.caloricGoal,
      BMR: payload.BMR,
      TDEE: payload.TDEE,
      macronutrient_goal: {
        protein_intake_goal: payload.proteinIntakeGoal,
        carbs_intake_goal: payload.carbsIntakeGoal,
        fats_intake_goal: payload.fatsIntakeGoal,
        fiber_intake_goal: payload.fiberIntakeGoal,
      },
      date: payload.date,
    }
  );

  return response;
};

export const getCaloricDetailApi = async () => {
  const { userId } = useAuth.getState();
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.GET_CALORIC_DETAILS}/${userId}?limit=1`
  );

  return response;
};

export const getAchievedGoalApi = async (date: string) => {
  const { userId } = useAuth.getState();
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.GET_ACHIEVED_GOAL}?user_id=${userId}&date=${date}`
  );

  return response;
};

export const getFoodHistoryApi = async (
  date?: string,
  limit?: number,
  query?: string
) => {
  const { userId } = useAuth.getState();
  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "date", value: date },
    { key: "limit", value: limit },
    { key: "search", value: query },
  ]);
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.GET_FOOD_CONSUMPTION}?${params}`
  );

  return response;
};

export const getCustomFoodListApi = async (
  search?: string,
  barcode_id?: string | number
) => {
  const params = makeParams([
    { key: "search", value: search },
    { key: "barcode_id", value: barcode_id },
  ]);
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.GET_ALL_FOOD_DETAILS}?${params}`
  );
  console.log("response---->", response);
  return response;
};

export const getFoodListApi = async (
  query: string
): Promise<FoodListResponseType[]> => {
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.SEARCH_FOOD_LIST}?query=${query}`
  );

  return response?.data?.results;
};

// export const getFoodDetailApi = async (id: number): Promise<FoodData> => {
//   const response = await axiosInstance.get(
//     `${apiRoutes.NUTRITION.SEARCH_FOOD_DETAIL}?food_id=${id}`
//   );

//   return response?.data?.food_detail;
// };

export const getFoodDetailApi = async (id: number): Promise<FoodData> => {
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.SEARCH_FOOD_DETAIL}?food_id=${id}`
  );

  const foodDetail = response?.data?.food_detail;

  // Normalize servings to always be an array
  if (foodDetail?.servings?.serving) {
    if (!Array.isArray(foodDetail.servings.serving)) {
      // If it's a single object, convert it to an array
      foodDetail.servings.serving = [foodDetail.servings.serving];
    }
  } else {
    // Ensure servings exists with empty array if not present
    foodDetail.servings = { serving: [] };
  }

  return foodDetail;
};

export const addFoodConsumptionApi = async (payload: MealEntry) => {
  const { userId } = useAuth.getState();

  console.log("CHECKING--->", {
    user_id: userId,
    meal_id: payload.mealId,
    description: payload.name,
    number_of_serving: payload.numberOfServings,
    serving_size: payload.servingSize,
    meals: payload.mealType,
    total_meal_calories: payload.totalMealCalories,
    protein_intake: payload.proteinIntake,
    fats_intake: payload.fatsIntake,
    carbs_intake: payload.carbsIntake,
    fiber_intake: payload.fiberIntake,
    brand_name: payload.brandName,
    date_created: payload.dateCreated,

    sugar: payload?.sugarIntake,
    saturated_fat: payload?.saturatedFatIntake,
    polyunsaturated_fat: payload?.polyunsaturatedFatIntake,
    trans_fat: payload?.transFatIntake,
    cholesterol: payload?.cholesterolIntake,
    sodium: payload?.sodiumIntake,
    potassium: payload?.potassiumIntake,
    vitamin_a: payload?.vitaminAIntake,
    vitamin_c: payload?.vitaminCIntake,
    calcium: payload?.calciumIntake,
    iron: payload?.ironIntake,
  });

  const response = await axiosInstance.post(
    apiRoutes.NUTRITION.ADD_FOOD_CONSUMPTION,
    {
      user_id: userId,
      meal_id: payload.mealId,
      description: payload.name,
      number_of_serving: payload.numberOfServings,
      serving_size: payload.servingSize,
      meals: payload.mealType,
      total_meal_calories: payload.totalMealCalories,
      protein_intake: payload.proteinIntake,
      fats_intake: payload.fatsIntake,
      carbs_intake: payload.carbsIntake,
      fiber_intake: payload.fiberIntake,
      brand_name: payload.brandName,
      date_created: payload.dateCreated,

      sugar: payload?.sugarIntake,
      saturated_fat: payload?.saturatedFatIntake,
      polyunsaturated_fat: payload?.polyunsaturatedFatIntake,
      trans_fat: payload?.transFatIntake,
      cholesterol: payload?.cholesterolIntake,
      sodium: payload?.sodiumIntake,
      potassium: payload?.potassiumIntake,
      vitamin_a: payload?.vitaminAIntake,
      vitamin_c: payload?.vitaminCIntake,
      calcium: payload?.calciumIntake,
      iron: payload?.ironIntake,
    }
  );
  return response;
};

export const updateFoodConsumptionApi = async ({
  foodConsumptionId,
  payload,
}: {
  foodConsumptionId: string;
  payload: MealEntry;
}) => {
  const { userId } = useAuth.getState();

  console.log("CHECKING--->", {
    user_id: userId,
    mealId: payload.mealId,
    number_of_serving: payload.numberOfServings,
    serving_size: payload.servingSize,
    meals: payload.mealType,
    total_meal_calories: payload.totalMealCalories,
    protein_intake: payload.proteinIntake,
    fats_intake: payload.fatsIntake,
    carbs_intake: payload.carbsIntake,
    fiber_intake: payload.fiberIntake,
    brand_name: payload.brandName,
    date_created: payload.dateCreated,

    sugar: payload?.sugarIntake,
    saturated_fat: payload?.saturatedFatIntake,
    polyunsaturated_fat: payload?.polyunsaturatedFatIntake,
    trans_fat: payload?.transFatIntake,
    cholesterol: payload?.cholesterolIntake,
    sodium: payload?.sodiumIntake,
    potassium: payload?.potassiumIntake,
    vitamin_a: payload?.vitaminAIntake,
    vitamin_c: payload?.vitaminCIntake,
    calcium: payload?.calciumIntake,
    iron: payload?.ironIntake,
  });

  const response = await axiosInstance.put(
    `${apiRoutes.NUTRITION.UPDATE_FOOD_CONSUMPTION}${foodConsumptionId}`,
    {
      user_id: userId,
      meal_id: payload.mealId,
      description: payload.name,
      number_of_serving: payload.numberOfServings,
      serving_size: payload.servingSize,
      meals: payload.mealType,
      total_meal_calories: payload.totalMealCalories,
      protein_intake: payload.proteinIntake,
      fats_intake: payload.fatsIntake,
      carbs_intake: payload.carbsIntake,
      fiber_intake: payload.fiberIntake,
      brand_name: payload.brandName,
      date_created: payload.dateCreated,

      sugar: payload?.sugarIntake,
      saturated_fat: payload?.saturatedFatIntake,
      polyunsaturated_fat: payload?.polyunsaturatedFatIntake,
      trans_fat: payload?.transFatIntake,
      cholesterol: payload?.cholesterolIntake,
      sodium: payload?.sodiumIntake,
      potassium: payload?.potassiumIntake,
      vitamin_a: payload?.vitaminAIntake,
      vitamin_c: payload?.vitaminCIntake,
      calcium: payload?.calciumIntake,
      iron: payload?.ironIntake,
    }
  );

  return response;
};

export const deleteFoodConsumptionApi = async (id: string) => {
  const response = await axiosInstance.delete(
    `${apiRoutes.NUTRITION.DELETE_FOOD_CONSUMPTION}${id}`
  );

  return response;
};

export const addFoodApi = async (
  payload: FoodEntry
): Promise<FoodDetailResponse> => {
  console.log("payload------>add food", payload);
  const response = await axiosInstance.post(
    apiRoutes.NUTRITION.CREATE_FOOD,
    payload
  );

  return response.data;
};

export const getFoodHistoryListApi = async (
  searchQuery?: string,
  date?: string
): Promise<FoodHistoryItem[]> => {
  const { userId } = useAuth.getState();
  console.log("searchQuery", searchQuery);
  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "food_search", value: searchQuery },
    { key: "date", value: date },
  ]);
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.GET_FOOD_CONSUMPTION_HISTORY}?${params}`
  );
  console.log("RESPONSE------>", response);
  return response.data;
};

export const getBarcodeScanApi = async (barcode?: number): Promise<string> => {
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.BARCODE_SCAN}?barcode=${barcode}&response_format=json`
  );
  console.log("RESPONSE------>", response);
  return response.data.food_id.value;
};

export const getWeeklyCaloriesIntake = async (): Promise<{
  total_calories_intake: number;
}> => {
  const { userId } = useAuth.getState();

  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.WEEKLY_FOOD_HISTORY}?user_id=${userId}`
  );
  console.log("RESPONSE------>", response);
  return response.data;
};

export async function refreshTokenRequest(refreshToken: string) {
  try {
    const response = await axiosInstance.post(apiRoutes.AUTH.REFRESH_TOKEN, {
      refresh_token: refreshToken,
    });
    console.log("response9999", response);
    return response.data;
  } catch (error) {
    console.error("Token refresh failed:", error);
    throw error;
  }
}

export const getWorkoutDetailsApi = async (): Promise<WorkoutPlanResponse> => {
  const { userId } = useAuth.getState();

  const response = await axiosInstance.get(
    `${apiRoutes.WORKOUT.GET_WORKOUT_DETAILS}${userId}`
  );
  console.log("RESPONSE------>", response.data);
  return response.data;
};

export const getWorkoutDetailsWithProgressionApi = async (workoutId: string, day: string): Promise<WorkoutPlanResponse> => {
  const { userId } = useAuth.getState();
  const params = makeParams([
    { key: "day", value: day },
  ]);

  const response = await axiosInstance.get(
    `${apiRoutes.WORKOUT.GET_WORKOUT_DETAILS_PROGRESSION}${userId}/${workoutId}?${params}`
  );
  console.log("RESPONSE------>", response.data);
  return response.data;
};

export const logWorkoutApi = async ({
  payload,
  workout_history_id,
}: {
  payload: LogWorkoutType;
  workout_history_id?: string;
}) => {
  console.log(
    "payload------>log workout",
    JSON.stringify(payload),
    workout_history_id
  );
  const { userId } = useAuth.getState();
  const params = makeParams([
    { key: "workout_history_id", value: workout_history_id },
  ]);

  const response = await axiosInstance.post(
    `${apiRoutes.WORKOUT.LOG_WORKOUT}?${params}`,
    { ...payload, user_id: userId }
  );

  return response;
};

export const getLoggedWorkoutDetailsApi = async (
  workout_id: string | null,
  date?: string
): Promise<LoggedWorkoutPlanResponse[]> => {
  const { userId } = useAuth.getState();

  const params = makeParams([
    { key: "workout_id", value: workout_id },
    { key: "user_id", value: userId }, // Adjust limit as needed
    { key: "date", value: date },
    { key: "timezone", value: userTimeZone }
    // { key: "date", value: new Date() },
  ]);

  const response = await axiosInstance.get(
    `${apiRoutes.WORKOUT.GET_LOGGED_WORKOUT}?${params}`
  );

  console.log("RESPONSE WORKOUT^^^--->", JSON.stringify(response.data));
  return response?.data?.data;
};

export const getOnboardingData = async (): Promise<onboardingDataType> => {
  const response = await axiosInstance.get(
    `${apiRoutes.ONBOARDING.GET_ONBOARDING_USER}`
  );
  console.log(
    "Onboarding Response:",
    JSON.stringify(response?.data?.latest_weight)
  );
  return {
    ...(response?.data?.user_data ?? {}),
    latest_weight: response?.data?.latest_weight,
  };
};

export const getMacronutrientsSummary = async (
  startDate: string,
  endDate: string
): Promise<MacronutrientsSummaryResponse> => {
  const { userId } = useAuth.getState();
  const params = makeParams([
    { key: "start_date", value: startDate },
    { key: "end_date", value: endDate },
    { key: "user_id", value: userId },
  ]);
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.GET_MACRONUTRIENTS_SUMMARY}?${params}`
  );

  return response.data;
};

export const _getWeeklyCheckinQuestions =
  async (): Promise<WeeklyCheckInQuestionnaireType> => {
    const response = await axiosInstance.get(
      `${apiRoutes.CHECKIN.GET_WEEKLY_CHECKIN_QUESTIONS}`
    );

    return response.data;
  };

export const _submitWeeklyCheckInApi = async ({
  payload,
  isCompleted,
  weekly_checklist_id,
}: {
  payload: Record<string, string | string[] | undefined>;
  isCompleted?: boolean;
  weekly_checklist_id: string | undefined;
}) => {
  const { userId } = useAuth.getState();

  const params = makeParams([
    { key: "weekly_checklist_id", value: weekly_checklist_id },
  ]);

  console.log(
    "weekly check in payload---->",
    params,
    `${apiRoutes.CHECKIN.SUBMIT_WEEKLY_CHECKIN}?${params}`,
    {
      weekly_checklist_submit: payload,
      user_id: userId,
      is_completed: isCompleted,
    }
  );

  const response = await axiosInstance.post(
    `${apiRoutes.CHECKIN.SUBMIT_WEEKLY_CHECKIN}?${params}`,
    {
      weekly_checklist_submit: payload,
      user_id: userId,
      is_completed: isCompleted,
    }
  );

  return response;
};

export const _crossWeeklyCheckinCardApi = async ({
  weekly_checklist_id,
  isCross,
}: {
  weekly_checklist_id: string | undefined;
  isCross?: boolean;
}) => {
  const { userId } = useAuth.getState();

  const params = makeParams([
    { key: "weekly_checklist_id", value: weekly_checklist_id },
  ]);
  console.log(
    "checking---------->",
    `${apiRoutes.CHECKIN.SUBMIT_WEEKLY_CHECKIN}?${params}`,
    {
      user_id: userId,
      is_cross: isCross,
    }
  );
  const response = await axiosInstance.post(
    `${apiRoutes.CHECKIN.SUBMIT_WEEKLY_CHECKIN}?${params}`,
    {
      user_id: userId,
      weekly_checklist_submit: {},
      is_cross: isCross,
      is_completed: true,
    }
  );

  return response;
};

export const _getWeeklyCheckInId = async (): Promise<string | undefined> => {
  try {
    const { userId } = useAuth.getState();
    const response = await axiosInstance.get(
      `${apiRoutes.CHECKIN.GET_WEEKLY_CHECKIN_ID}?user_id=${userId}`
    );

    return response.data.weekly_checklist_id;
  } catch (error) { }
};

export const _isWeeklyCheckpointSubmitted = async (): Promise<
  WeeklyCheckin & { weekly_checklist_id: string | undefined; is_cross: boolean }
> => {
  const weekly_checklist_id = await _getWeeklyCheckInId();

  const { userId } = useAuth.getState();
  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "weekly_checklist_id", value: weekly_checklist_id },
    { key: "complete", value: false },
  ]);
  console.log("params-------->", params);
  const response = await axiosInstance.get(
    `${apiRoutes.CHECKIN.GET_WEEKLY_CHEKIN_ANSWERS}?${params}`
  );

  return { ...response?.data?.data, weekly_checklist_id };
};

export const _getWeightGraphData = async ({
  startDate,
  endDate,
}: {
  startDate: string;
  endDate: string;
}): Promise<WeightRecordsResponse | undefined> => {
  try {
    const params = makeParams([
      { key: "latest", value: false },
      { key: "start_date", value: startDate },
      { key: "end_date", value: endDate },
    ]);
    const response = await axiosInstance.get(
      `${apiRoutes.ONBOARDING.WEIGHT_GRAPH}?${params}`
    );

    return response.data;
  } catch (error) { }
};

export const _updateCurrentWeight = async ({
  current_weight,
  user_id,
}: {
  current_weight: number;
  user_id?: string;
}) => {
  const { userId } = useAuth.getState();
  try {
    console.log("payload add onboarding", userId, current_weight);
    const response = await axiosInstance.post(
      apiRoutes.ONBOARDING.UPDATE_CURRENT_WEIGHT,
      { user_id: user_id ?? userId, current_weight }
    );
    return response.data; // access_token, user, etc.
  } catch (error) {
    console.log("error))))))))))))", error);
    throw error;
  }
};

export const _weeklyCheckinLogs = async (): Promise<{
  data: WeeklyCheckin[];
  weekly_checklist_id: string | undefined;
}> => {
  const weekly_checklist_id = await _getWeeklyCheckInId();

  const { userId } = useAuth.getState();
  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "sort", value: "-created_at" },
  ]);
  console.log("params-------->", params);
  const response = await axiosInstance.get(
    `${apiRoutes.CHECKIN.GET_WEEKLY_CHEKIN_ANSWERS}?${params}`
  );

  console.log("response?.data?.data--->", response?.data?.data);
  return {
    data: response?.data?.data,
    weekly_checklist_id,
  };
};

export const _addMeasurement = async (payload: AddMeasurementType) => {
  const { userId } = useAuth.getState();
  console.log("add measuremtn ", { ...payload, user_id: userId });
  const response = await axiosInstance.post(
    apiRoutes.MEASUREMENTS.ADD_MEASUREMENT,
    { ...payload, user_id: userId }
  );
  return response.data; // access_token, user, etc.
};

export const _fetchMeasurements = async ({
  pageParam = 1,
}): Promise<MeasurementsResponse> => {
  const { userId } = useAuth.getState();

  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "page", value: pageParam },
    { key: "limit", value: 10 },
  ]);
  const response = await axiosInstance.get(
    `${apiRoutes.MEASUREMENTS.MEASUREMENTS_LIST}?${params}`
  );

  console.log("response.data;", response.data);
  return response.data;
};

export const _fetchWorkoutLogs = async ({
  pageParam = 1,
  source = "physiiq"
}): Promise<WorkoutHistoryApiResponse> => {
  const { userId } = useAuth.getState();

  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "page", value: pageParam },
    { key: "limit", value: 10 },
    { key: "timezone", value: userTimeZone },
    { key: "workout_source", value: source }
  ]);
  const response = await axiosInstance.get(
    `${apiRoutes.WORKOUT.WORKOUT_LOGS_LISTING}?${params}`
  );

  console.log("response.data;", response.data);
  return response.data;
};

export const _fetchNutritionDetails = async (
  date: string
): Promise<NutritionDetailsResponse> => {
  const { userId } = useAuth.getState();

  const params = makeParams([{ key: "date", value: date }]);
  const response = await axiosInstance.get(
    `${apiRoutes.NUTRITION.GET_NUTRITION_DETAILS}/${userId}?${params}`
  );

  console.log("response.data;", response.data);
  return response.data;
};

export const _addUpdateCustomSleepData = async (payload: CustomSleepData) => {
  const { userId } = useAuth.getState();
  const { custom_sleep_id, ...rest } = payload;

  const params = makeParams([
    { key: "custom_sleep_id", value: custom_sleep_id },
  ]);

  const response = await axiosInstance.post(
    `${apiRoutes.DASHBOARD.ADD_UPDATE_CUSTOM_SLEEP_DATA}?${params}`,
    { ...rest, user_id: userId }
  );
  return response.data;
};

export const _addUpdateAppleHealthData = async (
  payload: AppleHealthGoalDataBody
) => {
  const { userId } = useAuth.getState();

  const response = await axiosInstance.post(
    `${apiRoutes.DASHBOARD.ADD_APPLE_HEALTH_DATA}`,
    { ...payload, user_id: userId }
  );
  return response.data;
};

export const _fetchAppleHealthDetails = async ({
  start_date,
  end_date,
}: {
  start_date: string;
  end_date: string;
}): Promise<AppleHealthResponse> => {
  const { userId } = useAuth.getState();

  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "start_date", value: start_date },
    { key: "end_date", value: end_date },
  ]);

  const response = await axiosInstance.get(
    `${apiRoutes.DASHBOARD.GET_APPLE_HEALTH_DATA}?${params}`
  );

  console.log("response.data;", response.data.data);
  return response.data.data;
};

export const _fetchUserOnboardingId = async (
  userAuthId: string
): Promise<{
  user_id: string | null;
}> => {
  try {
    // const { userId } = useAuth.getState();

    const params = makeParams([{ key: "user_auth_id", value: userAuthId }]);

    const response = await axiosInstance.get(
      `${apiRoutes.ONBOARDING.GET_USER_ID}?${params}`
    );

    console.log("response.data;", response);
    return response.data;
  } catch (error) {
    return { user_id: null };
    console.log("ERRO:::::::::", error);
  }
};

export const _addUpdateSocialMapping = async (payload: UserMapping) => {
  const response = await axiosInstance.post(
    `${apiRoutes.AUTH.SOCIAL_AUTH_USER_MAPPING}`,
    payload
  );
  return response.data;
};

export const checkWeeklyPopupWeight = async (weekStartDate: string) => {
  try {
    const params = makeParams([{ key: "week_start", value: weekStartDate }]);
    const response = await axiosInstance.get(
      `${apiRoutes.ONBOARDING.CHECK_WEEKLY_POP_UP_WEIGHT}?${params}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const submitWeeklyWeight = async (
  weekStartDate: string,
  weight: number
) => {
  try {
    const params = makeParams([{ key: "week_start", value: weekStartDate }]);
    const response = await axiosInstance.post(
      `${apiRoutes.ONBOARDING.SUBMIT_WEEKLY_POP_UP_WEIGHT}?${params}`,
      {
        weight: weight,
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const registerToken = async (payload) => {
  try {
    const response = await axiosInstance.post(
      `${config.baseURL}/${apiRoutes.NOTIFICATIONS.REGISTER_TOKEN}`,
      payload
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};


export const _getNotificationsList = async (pageParam = 1,) => {
  const { userId } = useAuth.getState();
  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "page", value: pageParam },
    { key: "limit", value: 10 },
  ]);
  const response = await axiosInstance.get(
    `${config.baseURL}/${apiRoutes.NOTIFICATIONS.NOTIFICATIONS_LIST}?${params}`
  );
  return response.data;
};

export const _markNotificationOpened = async (payload) => {
  try {
    const response = await axiosInstance.post(
      `${config.baseURL}/${apiRoutes.NOTIFICATIONS.MARK_NOTIFICATION_OPENED}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error marking notification as opened:", error);
    throw error;
  }
};

export const getExerciseListApi = async (muscleGroup, searchQuery, page = 1, limit = 10, substitution_for = "") => {
  const { userId } = useAuth.getState();

  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "muscle_group", value: muscleGroup },
    { key: "search", value: searchQuery },
    { key: "page", value: page },
    { key: "limit", value: limit },
    { key: "substitution_for", value: substitution_for },
  ]);

  const response = await axiosInstance.get(
    `${apiRoutes.WORKOUT.GET_EXERCISE_LIST}?${params}`
  );

  console.log("EXERCISE LIST RESPONSE--->", JSON.stringify(response.data));

  return {
    data: response?.data?.data || [],
    pagination: {
      current_page: response?.data?.pagination?.current_page || page,
      total: response?.data?.pagination?.total || 0,
      limit: response?.data?.pagination?.limit || limit,
      has_next: response?.data?.pagination?.has_next || false,
    }
  };
};

export const createCustomWorkoutApi = async (payload) => {
  const { userId } = useAuth.getState();

  const requestPayload = {
    ...payload,
    user_id: userId,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  console.log("CREATE WORKOUT PAYLOAD--->", JSON.stringify(requestPayload));

  const response = await axiosInstance.post(
    apiRoutes.WORKOUT.ADD_CUSTOM_WORKOUT,
    requestPayload
  );

  console.log("CREATE WORKOUT RESPONSE--->", JSON.stringify(response.data));
  return response.data;
};
export const getCustomWorkoutsList = async () => {
  try {
    const { userId } = useAuth.getState();
    const response = await axiosInstance.get(
      `${apiRoutes.WORKOUT.GET_CUSTOM_WORKOUT_LIST}?user_id=${userId}`
    );

    console.log("response.data;", response);
    return response.data.data;
  } catch (error) {

  }
};

export const getCustomWorkoutsListPaginated = async (
  page = 1,
  limit = 10
) => {
  try {
    const { userId } = useAuth.getState();

    const params = makeParams([
      { key: "user_id", value: userId },
      { key: "page", value: page },
      { key: "limit", value: limit },
    ]);

    const response = await axiosInstance.get(
      `${apiRoutes.WORKOUT.GET_CUSTOM_WORKOUT_LIST}?${params}`
    );

    console.log("CUSTOM WORKOUTS PAGINATED RESPONSE--->", JSON.stringify(response.data));

    return {
      data: response?.data?.data || [],
      pagination: {
        current_page: response?.data?.pagination?.current_page || page,
        total: response?.data?.pagination?.total || 0,
        limit: response?.data?.pagination?.limit || limit,
        has_next: response?.data?.pagination?.has_next || false,
      },
    };
  } catch (error) {
    console.error("Error fetching custom workouts:", error);
    throw error;
  }
};

export const getCustomWorkout = async (id) => {
  const { userId } = useAuth.getState();
  const params = makeParams([
    { key: "user_id", value: userId },
    { key: "workout_id", value: id },
  ]);
  try {
    const response = await axiosInstance.get(
      `${apiRoutes.WORKOUT.GET_CUSTOM_WORKOUT}?${params}`
    );

    console.log("response.data;", response);
    return response?.data?.data;
  } catch (error) {

  }
};

export const deleteCustomWorkout = async (workoutId) => {
  try {
    const { userId } = useAuth.getState();
    const response = await axiosInstance.delete(
      `${apiRoutes.WORKOUT.DELETE_CUSTOM_WORKOUT}/${workoutId}`
    );

    console.log("response.data;", response);
    return response.data
  } catch (error) {

  }
};

export const updateCustomWorkoutApi = async (workoutId: string, payload: any) => {
  try {
    const response = await axiosInstance.put(
      `${apiRoutes.WORKOUT.UPDATE_CUSTOM_WORKOUT}${workoutId}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error updating custom workout:", error);
    throw error;
  }
};

export const updateWorkoutWithManualExerciseApi = async (payload) => {
  try {
    const response = await axiosInstance.post(
      `${apiRoutes.WORKOUT.ADD_MANUAL_EXERCISE_TO_WORKOUT}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error updating custom workout:", error);
    throw error;
  }
};
export const deleteWorkoutExerciseApi = async (payload) => {
  try {
    const response = await axiosInstance.patch(
      `${apiRoutes.WORKOUT.UPDATE_EXERCISE_STATUS_IN_WORKOUT}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error updating custom workout:", error);
    throw error;
  }
};
export const substituteWorkoutExerciseApi = async (payload) => {
  try {
    const response = await axiosInstance.patch(
      `${apiRoutes.WORKOUT.REPLACE_EXERCISE_IN_WORKOUT}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error updating custom workout:", error);
    throw error;
  }
};

export const reorderExercisesApi = async (payload: {
  user_id: string;
  workout_plan_id: string;
  day: string;
  new_order: number[];
}) => {
  try {
    const response = await axiosInstance.patch(
      `${apiRoutes.WORKOUT.REORDER_EXERCISES}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error reordering exercises:", error);
    throw error;
  }
};

export const getAppConfigData = async (userId: string) => {
  try {
    const response = await axiosInstance.get(
      apiRoutes.CONFIG.APP_CONFIG_DATA, {
        params: {user_id: userId}
      }
    );
    return response.data;
  } catch (error) {}
};
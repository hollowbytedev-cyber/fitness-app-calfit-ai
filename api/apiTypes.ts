import { GoalType } from "@/services/HealthService.android";

export type onboardingDataType = {
  target_weight: number;
  _id: string;
  name: string;
  country: string;
  gender: "Male" | "Female";
  units: "Imperial" | "Metric";
  age: number;
  height: number;
  weight: number;
  goal_expected:
    | "Muscle Gain (Bulking)"
    | "Fat Loss (Cutting)"
    | "Endurance"
    | "General Fitness"
    | string; // add fallback for any custom goal
  injuries: string[];
  training_place: "Gym" | "Home" | "Mix" | string;
  gym_type: "Big Gym" | "Small Gym" | "None" | string;
  equipment_type: string[]; // Could be further typed if you know all options
  cardio_type: string[];
  preferred_workout_days: string[]; // e.g., ["Monday", "Wednesday"]
  workout_days: string;
  // workout_days_count: number | null;
  workout_length: number; // in minutes
  activity_level:
    | "Sedentary"
    | "Lightly Active"
    | "Moderately Active"
    | "Very Active"
    | "Extremely Active"
    | string;
  workout_method: "Split" | "Full Body" | "Mix" | string;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
  latest_weight?: {
    current_weight: number;
    created_at: string;
    weight_record_id: string;
  };
};

export interface DailyBreakdownEntry {
  date: string; // ISO date format e.g., "2025-06-18"
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fats: number;
  total_fiber: number;
  total_records: number;
}

export interface MacronutrientBreakdown {
  protein_percentage: number;
  carbs_percentage: number;
  fats_percentage: number;
}

export interface MacronutrientsSummaryResponse {
  user_id: string;
  start_date: string; // ISO format
  end_date: string; // ISO format
  date_range_days: number;
  days_with_records: number;
  total_records: number;
  total_calories_intake: number;
  total_protein_intake: number;
  total_carbs_intake: number;
  total_fats_intake: number;
  total_fiber_intake: number;
  average_daily_protein: number;
  average_daily_carbs: number;
  average_daily_fats: number;
  macronutrient_breakdown: MacronutrientBreakdown;
  daily_breakdown: DailyBreakdownEntry[];
}

export type QuestionType = "text" | "singleselect";

export interface QuestionOption {
  label: string;
  value: string;
}

export interface ConditionalFollowUp {
  trigger_value: string;
  question: Question;
}

export interface Question {
  id: string;
  type: QuestionType;
  label: string | null;
  placeholder: string | null;
  required: boolean;
  options: QuestionOption[] | null;
  conditional_followup: ConditionalFollowUp | null;
}

export interface QuestionSection {
  _id: string;
  title: string;
  questions: Question[];
  created_at: string;
}

export interface WeeklyCheckInQuestionnaireType {
  question_sections: QuestionSection[];
}

export type WeeklyChecklistSubmit = Record<string, string>;

export interface WeeklyCheckin {
  _id: string;
  user_id: string;
  weekly_checklist_submit: WeeklyChecklistSubmit;
  is_completed: boolean;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
}

export interface WeightRecord {
  _id: string;
  user_id: string;
  current_weight: number;
  created_at: string; // ISO date string
}

export interface DailySummary {
  date: string; // e.g., "2025-07-14"
  weight_records: WeightRecord[];
  total_records_for_date: number;
  latest_weight: number;
  first_weight: number;
}

export interface WeightRecordsResponse {
  message: string;
  daily_summary: DailySummary[];
  total_records: number;
  unique_dates: number;
}

export interface AddMeasurementType {
  neck?: number;
  chest?: number;
  navel?: number;
  arms?: number;
  foreArms?: number;
  thighs?: number;
  calves?: number;
}

export interface Measurement {
  _id: string;
  user_id: string;
  neck: number;
  chest: number;
  navel: number;
  arms: number;
  forearms: number;
  thighs: number;
  calves: number;
  created_at: string; // ISO date string
}

export interface Pagination {
  current_page: number;
  per_page: number;
  total_measurements: number;
  total_pages: number;
  has_next: boolean;
  has_previous: boolean;
}

export interface MeasurementsResponse {
  message: string;
  data: Measurement[];
  pagination: Pagination;
}

type WorkoutSet = {
  reps: string;
  weight: number;
  isCompleted: boolean;
};

export type Exercise = {
  name: string;
  sets: WorkoutSet[];
};
type WorkoutPhase = {
  duration: string;
  isCompleted: boolean;
};

export type WorkoutHistoryType = {
  _id: string;
  user_id: string;
  workout_id: string;
  day: string;
  workout_name: string;
  exercises: Exercise[];
  warmup: WorkoutPhase | null;
  cardio: WorkoutPhase | null;
  coolDown: WorkoutPhase | null;
  created_at: string; // Or Date if you plan to parse it
  number_of_exercises: number;
};

type WorkoutLogsPagination = {
  current_page: number;
  has_next: boolean;
  has_previous: boolean;
  per_page: number;
  total_pages: number;
  total_workouts: number;
};

export type WorkoutHistoryApiResponse = {
  message: string;
  data: WorkoutHistoryType[];
  pagination: WorkoutLogsPagination;
};

export type NutritionDetailsResponse = {
  date: string;
  total_calories_intake: number;
  total_carbs_intake: number;
  total_fats_intake: number;
  total_fiber_intake: number;
  total_protein_intake: number;
  user_id: string;
};

export type CustomSleepData = {
  sleep_hours: number;
  custom_sleep_id?: string; // Optional if updating existing data
};

export type APiGoalType = {
  startDate: string;
  endDate: string;
  value: number;
  record_id: string;
};

export type AppleHealthGoalDataBody = {
  calories: APiGoalType[];
  sleep: APiGoalType[];
  steps: APiGoalType[];
};

export interface AppleHealthRecord {
  _id: string;
  user_id: string;
  steps: APiGoalType[];
  sleep?: APiGoalType[];
  calories: APiGoalType[];
  created_at: string; // ISO date string
}

interface AppleHealthFilters {
  date: string | null;
  start_date: string; // in YYYY-MM-DD format
  end_date: string; // in YYYY-MM-DD format
  latest: boolean;
}

export interface CustomSleepRecord {
  _id: string;
  user_id: string;
  sleep_hours: number | null;
  created_at: string; // ISO date string
}

export interface AppleHealthResponse {
  steps: APiGoalType[];
  sleep?: APiGoalType[];
  calories: APiGoalType[];
}

export type ExerciseMediaType = {
  gif_url: string;
  quality: "180p" | "360p" | "720p" | "1080p"; // restricts to known values
  all_qualities: {
    [key in "180p" | "360p" | "720p" | "1080p"]: string;
  };
  display_name: string;
  file_sizes: {
    [key in "180p" | "360p" | "720p" | "1080p"]: number;
  };
  exercise_id: string;
};

export interface UserMapping {
  user_auth_id: string;
  mongo_pid: string | null;
  display_name: string;
}

import { DropdownItem } from "@/components/bottom-sheet-dropdown/BottomSheetDropdown";
import {
  activityLevelOptions,
  gymTypes,
  preferredWorkoutDaysOptions,
  primaryGoalOptions,
  workoutDurationTypes,
} from "@/utils/constants";
import { create } from "zustand";

// Types of input fields
type QuestionType =
  | "options"
  | "multi-select"
  | "text"
  | "number"
  | "date"
  | "country"
  | "health"
  | "weight-picker"
  | "height-picker"
  | "single-select"
  | "sheet";

// All answer keys
type AssessmentKey =
  | "name"
  | "country"
  | "gender"
  | "units"
  | "age"
  | "height"
  | "weight"
  | "target_weight"
  | "goal_expected"
  | "injuries"
  | "training_place"
  | "gym_type"
  | "equipment_type"
  | "cardio_type"
  | "preferred_workout_days"
  | "workout_days"
  | "workout_days_count"
  | "workout_length"
  | "referral_code"

  //last Question
  | "workout_level" //TODO need to remove this
  | "workout_method"
  | "activity_level"
  | "training_start_date" // date-type key
  | "health";

// A single question structure
type QuestionBlock = {
  bottomSheetSnapPoint?: string[];
  key: AssessmentKey;
  question?: string;
  type: QuestionType;
  options?: DropdownItem[];
  isOptional?: boolean;
};

// A screen contains title and one or more questions
type ScreenBlock = {
  title: string;
  questions: QuestionBlock[];
  textAlignment?: "left" | "center" | "right";
};

// Store interface
interface AssessmentState {
  currentStep: number;
  screens: ScreenBlock[];
  answers: Partial<Record<AssessmentKey, any>>;
  setAnswer: (key: AssessmentKey, value: any) => void;
  setAnswers: (data: Record<string, any>) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetAssessment: () => void;
  isNextEnabled: () => boolean;
  isLastStep: boolean;
  isFirstStep: boolean;
}

const shouldShowGymTypeScreen = (
  answers: Partial<Record<AssessmentKey, any>>
) => {
  return [
    "Home",
    // "Gym", "Mix"
  ].includes(answers["training_place"]);
};

const shouldShowEquipmentTypeScreen = (
  answers: Partial<Record<AssessmentKey, any>>
) => {
  return ["Gym"];
};

export const useAssessmentStore = create<AssessmentState>((set, get) => ({
  currentStep: 0,

  // 🧠 Hardcoded screens with mixed question types
  screens: [
    // {
    //   title: "To get started, what should we call you?",
    //   questions: [
    //     {
    //       key: "name",
    //       question: "Enter your name you’d like to go by.",
    //       type: "text",
    //     },
    //     {
    //       key: "country",
    //       question: "Select country",
    //       type: "country",
    //     },
    //   ],
    // },
    {
      key: "disclaimer",
      textAlignment: "center",
      title: "Disclaimer",
      questions: [
        {
          key: "disclaimer",
          question:
            "By proceeding you acknowledge that our workout and nutrition plans do not contain any medical or health advice and information. All content has been aggregated by in-house fitness professionals and nutritionists for information purposes only. Your meal plan is a guide. It is your responsibility to ensure that you tailor any meals specific to your requirements, allergies, intolerances, deficiencies, medical conditions or opposing medical advice. You must always follow the guidance and advice of your doctor before following any nutrition and exercise plan. Bodybuilding and weight training recommendations do not always align with public health nutrition guidelines and by embarking on this plan you are accepting full responsibility that you are aware of this. Please read our FAQs for further information.",
          type: "disclaimer",
        },
      ],
    },
    {
      textAlignment: "center",
      title: "Enrich Your Fitness Experience",
      questions: [
        {
          key: "health",
          question:
            "Improve your plan with accurate activity insights by enabling Physiiq to access detailed data from Apple Health.",
          type: "health",
        },
      ],
    },

    {
      title: `name`,
      textAlignment: "center",
      questions: [
        {
          bottomSheetSnapPoint: ["30%"],
          key: "gender",
          question:
            "Physiiq can unlock your body's hidden potential, but to do that it needs the most accurate info from you.",
          type: "options",
          options: [
            { label: "Male", value: "Male" },
            { label: "Female", value: "Female" },
          ],
        },
        {
          bottomSheetSnapPoint: ["30%"],
          key: "units",
          // question: "What results do you expect from training?",
          type: "options",
          options: [
            { label: "Imperial (lb, ft)", value: "Imperial" },
            { label: "Metric (kg, cm)", value: "Metric" },
          ],
        },
        {
          bottomSheetSnapPoint: ["30%"],
          key: "age",
          type: "date",
        },
        {
          bottomSheetSnapPoint: ["30%"],
          key: "height",
          type: "height-picker",
        },
        {
          key: "weight",
          type: "weight-picker",
        },
        {
          key: "country",
          type: "country",
        },
        {
          key: "referral_code",
          type: "text",
          placeholder: "Type referral code.",
          isOptional: true,
        },
      ],
    },
    {
      title: "Your health training journey begins here.",
      questions: [
        {
          key: "goal_expected",
          question: "What results do you expect from training",
          type: "single-select",
          options: primaryGoalOptions,
        },
      ],
    },
    {
      title: "What weight are you aiming to achieve?",
      questions: [
        {
          question: "Target Weight",
          key: "target_weight",
          type: "weight-picker",
        },
      ],
    },
    {
      title: "Do you have any injures?",
      questions: [
        {
          key: "injuries",
          question: "What results do you expect from training",
          type: "multi-select",
          options: [
            { label: "No Issues", value: "No Issues" },
            {
              label: "Back",
              value: "Back",
              numberOfColumns: 2,
            },
            { label: "Knee", value: "Knee", numberOfColumns: 2 },
            {
              label: "Shoulder",
              value: "Shoulder",
              numberOfColumns: 2,
            },
            { label: "Neck", value: "Neck", numberOfColumns: 2 },
            { label: "Arms", value: "Arms", numberOfColumns: 2 },
            { label: "Elbow", value: "Elbow", numberOfColumns: 2 },
            { label: "Legs", value: "Legs", numberOfColumns: 2 },
            { label: "Ankle", value: "Ankle", numberOfColumns: 2 },
          ],
        },
      ],
    },
    {
      title: "Where do you prefer to train?",
      questions: [
        {
          key: "training_place",
          question: "What results do you expect from training",
          type: "single-select",
          options: gymTypes,
        },
      ],
    },
    // {
    //   title: "What type of Gym do you exercise at?",
    //   questions: [
    //     {
    //       key: "gym_type",
    //       question:
    //         "We suggest a starter equipment list based on the type of gym you pick.",
    //       type: "single-select",
    //       options: [
    //         {
    //           label: "Large Gym",
    //           subtitle: "Full-service fitness clubs with an array of equipment",
    //           value: "Large Gym",
    //         },
    //         {
    //           label: "Small Gym",
    //           value: "Small Gym",
    //           subtitle: "Compact gym with limited equipment",
    //         },
    //         {
    //           label: "Garage Gym",
    //           value: "Garage Gym",
    //           subtitle: "Barbell, squat rack, dumbbells, etc.",
    //         },
    //       ],
    //     },
    //   ],
    // },
    {
      title: "What type of Gym do you exercise at?",
      questions: [
        {
          isOptional: true,
          key: "equipment_type",
          question:
            "We suggest a starter equipment list based on the type of gym you pick.",
          type: "multi-select",
          options: [
            {
              label: "Treadmill",
              value: "Treadmill",
              numberOfColumns: 1,
              imageUrl: require("@/assets/images/treadmill.png"),
            },
            // {
            //   label: "Stationary Bike",
            //   value: "Stationary Bike",
            //   numberOfColumns: 1,
            //   imageUrl: require("@/assets/images/stationary_bike.png"),
            // },
            {
              label: "Assault Bike",
              value: "Assault Bike",
              numberOfColumns: 1,
              imageUrl: require("@/assets/images/assault_bike.png"),
            },
            // {
            //   label: "Elliptical",
            //   value: "Elliptical",
            //   numberOfColumns: 1,
            //   imageUrl: require("@/assets/images/elliptical.png"),
            // },
            // {
            //   label: "Stepper",
            //   value: "Stepper",
            //   numberOfColumns: 1,
            //   imageUrl: require("@/assets/images/stepper.png"),
            // },
            {
              label: "Rower",
              value: "Rower",
              numberOfColumns: 1,
              imageUrl: require("@/assets/images/rower.png"),
            },
            {
              label: "Bench Press",
              value: "Bench Press",
              numberOfColumns: 1,
              imageUrl: require("@/assets/images/bench-press.png"),
            },
            {
              label: "Dumbbells",
              value: "Dumbbells",
              numberOfColumns: 1,
              imageUrl: require("@/assets/images/dumbbells-white.png"),
            },
            {
              label: "Pull-up bars",
              value: "Pull-up bars",
              numberOfColumns: 1,
              imageUrl: require("@/assets/images/pull-up-bars.png"),
            },
            {
              label: "Squat racks",
              value: "Squat racks",
              numberOfColumns: 1,
              imageUrl: require("@/assets/images/squat-rack.png"),
            },
            {
              label: "Barbell",
              value: "Barbell",
              numberOfColumns: 1,
              imageUrl: require("@/assets/images/barbell.png"),
            },
            // {
            //   label: "Jump rope ",
            //   value: "Jump rope ",
            //   numberOfColumns: 1,
            //   imageUrl: require("@/assets/images/jump-rope.png"),
            // },
          ],
        },
      ],
    },
    // {
    //   title: "What type of cardio do you prefer",
    //   questions: [
    //     {
    //       key: "cardio_type",
    //       // question: "What type of cardio do you prefer",
    //       type: "multi-select",
    //       options: [
    //         {
    //           label: "Walking",
    //           value: "Walking",
    //         },
    //         {
    //           label: "Running",
    //           value: "Running",
    //         },
    //         {
    //           label: "Sports",
    //           value: "Sports",
    //         },
    //         {
    //           label: "Other",
    //           value: "Other",
    //         },
    //       ],
    //     },
    //   ],
    // },
    {
      title: "How many days do you want to workout?",
      questions: [
        {
          isOptional: true,
          key: "preferred_workout_days",
          type: "sheet",
          question:
            "Physiiq Al dynamically adapts your schedule according to your activity and preferences.",
          options: preferredWorkoutDaysOptions,
        },

        // {
        //   key: "workout_days",
        //   type: "single-select",
        //   isOptional: true,
        //   options: [
        //     // {
        //     //   label: "1 Workout/week",
        //     //   value: "1 Workout/week",
        //     // },
        //     // {
        //     //   label: "2 Workout/week",
        //     //   value: "2 Workout/week",
        //     // },
        //     // {
        //     //   label: "3 Workout/week",
        //     //   value: "3 Workout/week",
        //     // },
        //     // {
        //     //   label: "4 Workout/week",
        //     //   value: "4 Workout/week",
        //     // },
        //     // {
        //     //   label: "5 Workout/week",
        //     //   value: "5 Workout/week",
        //     // },
        //     // {
        //     //   label: "6 Workout/week",
        //     //   value: "6 Workout/week",
        //     // },
        //     // {
        //     //   label: "7 Workout/week",
        //     //   value: "7 Workout/week",
        //     // },
        //   ],
        // },
      ],
    },
    {
      title: "Choose optimal length for your workout",
      questions: [
        {
          key: "workout_length",
          question:
            "Includes warm-up and cooldown, which can be removed before you start your workout.",
          type: "single-select",
          options: workoutDurationTypes,
        },
      ],
    },

    {
      title: "Fuel your progress with the right activity level",
      questions: [
        {
          key: "activity_level",
          type: "single-select",
          question: "How would you describe your daily activity level?",
          options: activityLevelOptions,
        },
      ],
    },

    // {
    //   title: "What workout method do you prefer?",
    //   questions: [
    //     {
    //       key: "workout_method",
    //       type: "single-select",
    //       options: [
    //         {
    //           label: "Push / Pull / Legs",
    //           value: "Push,Pull,Legs",
    //           subtitle: "Split Workouts between pushing and pulling movements",
    //           imageUrl: require("../assets/images/stepper.png"),
    //           imageDirection: "right",
    //           isBigImage: true,
    //         },
    //         {
    //           value: "Upper Body,Lower Body",
    //           label: "Upper Body / Lower Body",
    //           subtitle: "Alternate between upper and lower body workouts",
    //           imageUrl: require("../assets/images/stepper.png"),
    //           imageDirection: "right",
    //           isBigImage: true,
    //         },
    //         {
    //           label: "Split",
    //           value: "Split",
    //           subtitle: "Focus on different muscle group each workout",
    //           imageUrl: require("../assets/images/stepper.png"),
    //           imageDirection: "right",
    //           isBigImage: true,
    //         },
    //         {
    //           label: "Mix",
    //           value: "Mix",
    //           subtitle: "Combine different workout styles for variety",
    //           imageUrl: require("../assets/images/stepper.png"),
    //           imageDirection: "right",
    //           isBigImage: true,
    //         },
    //       ],
    //     },
    //   ],
    // },
  ],

  answers: {},

  // 🖊️ Set answer value
  setAnswer: (key, value) =>
    set((state) => {
      // Special handling for injuries multi-select
      if (key === "injuries") {
        const previousValue = state.answers[key] || [];
        let newValue = Array.isArray(value) ? [...value] : [value];

        // Check what was just selected by comparing with previous value
        const newlySelected = newValue.find(item => !previousValue.includes(item));

        if (newlySelected === "No Issues") {
          newValue = ["No Issues"];
        } else if (newlySelected && newlySelected !== "No Issues") {
          newValue = newValue.filter(item => item !== "No Issues");
        }
        return {
          answers: { ...state.answers, [key]: newValue },
        };
      }
      // Default behavior for other fields
      return {
        answers: { ...state.answers, [key]: value },
      };
    }),

  setAnswers: (newAnswers: Record<string, any>) =>
    set((state) => ({
      answers: {
        ...state.answers,
        ...newAnswers,
      },
    })),

  // In your store:
  nextStep: () =>
    set((state) => {
      const { answers, screens, currentStep } = state;
      let nextStep = currentStep + 1;

      // Skip gym_type screen if conditions aren't met

      if (screens[nextStep]?.questions[0]?.key === "equipment_type") {
        if (!shouldShowGymTypeScreen(answers)) {
          nextStep += 1;
        }
      }

      if (screens[nextStep]?.questions[0]?.key === "target_weight") {
        if (
          ![primaryGoalOptions[0].value, primaryGoalOptions[1].value].includes(
            answers["goal_expected"]
          )
        ) {
          nextStep += 1;
        }
      }

      //       if (screens[nextStep]?.questions[0]?.key === "equipment_type") {
      //  if (!shouldShowGymTypeScreen(answers)) {
      //           nextStep += 1;
      //         }
      //       }

      return {
        currentStep: Math.min(nextStep, screens.length - 1),
      };
    }),

  prevStep: () =>
    set((state) => {
      const { answers, screens, currentStep } = state;
      let prevStep = currentStep - 1;

      // Handle case where we might need to skip gym_type going backward
      if (screens[prevStep]?.questions[0]?.key === "equipment_type") {
        if (!shouldShowGymTypeScreen(answers)) {
          prevStep -= 1;
        }
      }

      if (screens[prevStep]?.questions[0]?.key === "target_weight") {
        if (
          ![primaryGoalOptions[0].value, primaryGoalOptions[1].value].includes(
            answers["goal_expected"]
          )
        ) {
          prevStep -= 1;
        }
      }

      // Special case: if current screen was reached by skipping gym_type
      // and we're going back, we might need to go back 2 steps
      if (
        currentStep > 1 &&
        screens[currentStep - 1]?.questions[0]?.key === "gym_type" &&
        !shouldShowGymTypeScreen(answers)
      ) {
        prevStep = currentStep - 2;
      }

      return {
        currentStep: Math.max(prevStep, 0),
      };
    }),

  // 🔁 Reset the assessment
  resetAssessment: () =>
    set({
      currentStep: 0,
      answers: {},
    }),

  // ✅ Enable Next button only when all required answers are filled
  // Zustand store
  isNextEnabled: () => {
    const { currentStep, screens, answers } = get();
    const currentQuestions = screens[currentStep]?.questions || [];

    return currentQuestions.every(({ key, type, isOptional }) => {
      if (type === "disclaimer" || type === "health") {
        return true;
      }
      if (isOptional) {
        return true;
      }
      const answer = answers[key];

      if (type === "multi-select") {
        return Array.isArray(answer) && answer.length > 0;
      }

      if (type === "number") {
        return typeof answer === "number" && !isNaN(answer);
      }

      return answer !== undefined && answer !== null && answer !== "";
    });
  },

  // 👇 Is this the last screen?
  get isLastStep() {
    const { currentStep, screens } = get();
    return currentStep === screens.length - 1;
  },

  // 👆 Is this the first screen?
  get isFirstStep() {
    return get().currentStep === 0;
  },
}));

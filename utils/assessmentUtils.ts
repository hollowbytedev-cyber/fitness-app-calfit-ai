export const calculateStrengthScore = (
  age: number,
  gender: string,
  trainingPurpose: string
) => {
  //   const state = get();
  let baseScore = 300;

  // Factor in age
  //   const age = parseInt(state.age);
  if (age < 25) baseScore += 100;
  else if (age < 35) baseScore += 75;
  else if (age < 45) baseScore += 50;

  // Factor in gender
  if (gender === "Male") baseScore += 50;

  // Factor in training purpose
  if (trainingPurpose === "Muscle Gain (Bulking)") baseScore += 50;

  // Calculate range
  const minScore = baseScore;
  const maxScore = baseScore + 195;

  return `${minScore}-${maxScore}`;
};

export const getInjuries = (injuries: string[]) => {
  if (injuries?.length === 0 || injuries?.includes("No Issues")) {
    return "None";
  }
  return injuries?.join(", ");
};

export const getCardioLevel = (cardioType: string) => {
  switch (cardioType) {
    case "Running":
      return "High";
    case "Cycling":
    case "Sports":
      return "Moderate";
    case "Walking":
      return "Low";
    case "Other":
    default:
      return "Moderate";
  }
};

export type Gender = "Male" | "Female";

export type ActivityLevel =
  | "Sedentary" // little/no exercise, desk job (1.2)
  | "Lightly Active" // light exercise/sports 1-3 days/week (1.375)
  | "Moderately Active" // moderate exercise/sports 3-5 days/week (1.55)
  | "Very Active" // hard exercise/sports 6-7 days/week (1.725)
  | "Super Active"; // athlete-level training, twice per day (1.9)

export type FitnessGoal =
  | "Fat Loss"
  | "Recomp"
  | "Muscle Gain"
  | "Athletic Performance";

export interface NutritionProfile {
  gender: Gender;
  age: number;
  weight: number; // in kg
  height: number; // in cm
  activityLevel: ActivityLevel;
  fitnessGoal: FitnessGoal;
}

export interface MacroBreakdown {
  calories: number;
  protein: number; // in grams
  carbs: number; // in grams
  fat: number; // in grams
}

// Get activity level multiplier
export const getActivityMultiplier = (activityLevel: ActivityLevel): number => {
  switch (activityLevel) {
    case "Sedentary":
      return 1.2;
    case "Lightly Active":
      return 1.375;
    case "Moderately Active":
      return 1.55;
    case "Very Active":
      return 1.725;
    case "Super Active":
      return 1.9;
    default:
      return 1.2;
  }
};

// Calculate BMR using Mifflin-St Jeor Equation
export const calculateBMR = (
  gender: Gender,
  weight: number, // in kg
  height: number, // in cm
  age: number
): number => {
  if (weight <= 0 || height <= 0 || age <= 0) return 0;
  // Base calculation: (10 × weight in kg) + (6.25 × height in cm) - (5 × age)
  const base = 10 * weight + 6.25 * height - 5 * age;

  // Gender adjustment: +5 for men, -161 for women
  return gender === "Male" ? base + 5 : base - 161;
};

// Calculate TDEE (Total Daily Energy Expenditure)
export const calculateTDEE = (
  bmr: number,
  activityLevel: ActivityLevel
): number => {
  const activityMultiplier = getActivityMultiplier(activityLevel);
  return Math.round(bmr * activityMultiplier);
};

// Adjust calories based on fitness goal
export const getAdjustedCalories = (
  tdee: number,
  fitnessGoal: FitnessGoal
): number => {
  switch (fitnessGoal) {
    case "Fat Loss":
      return Math.round(tdee - 500); // 500 calorie deficit
    case "Recomp":
      return tdee; // Maintenance calories
    case "Muscle Gain":
      return Math.round(tdee + 300); // Slight surplus
    case "Athletic Performance":
      return Math.round(tdee + 300); // Slight surplus
    default:
      return tdee;
  }
};

// Calculate protein requirements based on bodyweight and goal
export const calculateProtein = (
  weightKg: number,
  fitnessGoal: FitnessGoal
): number => {
  // Convert kg to lbs for calculation
  const weightLbs = weightKg * 2.20462;
  //   const weightLbs = weightKg;

  // Base protein calculation (1g per lb bodyweight)
  let protein = weightLbs;

  // Adjust based on goal
  if (fitnessGoal === "Fat Loss") {
    protein = weightLbs - 25; // Lower for fat loss
  }

  return Math.round(protein);
};

// Calculate fat requirements (25% of total calories)
export const calculateFat = (totalCalories: number): number => {
  // Fat has 9 calories per gram
  return Math.round((totalCalories * 0.25) / 9);
};

// Calculate carbs (remaining calories after protein and fat)
export const calculateCarbs = (
  totalCalories: number,
  protein: number,
  fat: number
): number => {
  // Protein and carbs have 4 calories per gram, fat has 9 calories per gram
  const proteinCalories = protein * 4;
  const fatCalories = fat * 9;
  const remainingCalories = totalCalories - proteinCalories - fatCalories;

  // Convert remaining calories to grams of carbs
  return Math.max(0, Math.round(remainingCalories / 4));
};

// Main function to calculate all macro values based on user profile
export const calculateMacros = (profile: NutritionProfile): MacroBreakdown => {
  // Step 1: Calculate BMR
  const bmr = calculateBMR(
    profile.gender,
    profile.weight,
    profile.height,
    profile.age
  );

  // Step 2: Calculate TDEE
  const tdee = calculateTDEE(bmr, profile.activityLevel);

  // Step 3: Adjust calories based on fitness goal
  const calories = getAdjustedCalories(tdee, profile.fitnessGoal);

  // Step 4: Calculate macros
  const protein = calculateProtein(profile.weight, profile.fitnessGoal);
  const fat = calculateFat(calories);
  const carbs = calculateCarbs(calories, protein, fat);

  return {
    calories,
    protein,
    carbs,
    fat,
  };
};

// Convert height from feet/inches to cm
export const feetInchesToCm = (feet: number, inches: number): number => {
  const totalInches = feet * 12 + inches;
  return Math.round(totalInches * 2.54);
};

export function convertFeetAndInchesToCm(feetInput: number) {
  if (typeof feetInput !== "number") {
    throw new Error("Input must be a number");
  }

  const feet = Math.floor(feetInput); // Get the whole number part as feet
  const inches = Math.round((feetInput - feet) * 10); // Get the decimal part as inches
  const totalCm = feet * 30.48 + inches * 2.54;

  return totalCm;
}

export function convertInchesToCm(inches: number): number {
  if (typeof inches !== "number") {
    throw new Error("Input must be a number");
  }

  return Math.round(inches * 2.54 * 10) / 10; // Rounds to 1 decimal place
}

// Convert weight from pounds to kg
export const lbsToKg = (lbs: number): number => {
  return Math.round((lbs / 2.20462) * 10) / 10; // Round to 1 decimal place
};

// Convert weight from kg to pounds
export const kgToLbs = (kg: number): number => {
  return Math.round(kg * 2.20462);
};

export const getFitnessGoal = (trainingPurpose: string) => {
  switch (trainingPurpose) {
    case "Muscle Gain (Bulking)":
      return "Muscle Gain";
    case "Fat Loss":
      return "Fat Loss";
    case "Lose a Lot of Weight":
      return "Fat Loss";
    case "Recomp (Fat Loss + Muscle Gain)":
      return "Recomp";
    case "Athletic Performance":
      return "Athletic Performance";
    default:
      return "Recomp";
  }
};

type MacroInput = {
  carbs: number;
  protein: number;
  fat: number;
  totalCalories?: number;
};

type MacroPercentages = {
  carbs: number;
  protein: number;
  fat: number;
};

export function getMacroPercentages({
  carbs,
  protein,
  fat,
  totalCalories,
}: MacroInput): MacroPercentages {
  const CALORIES_PER_GRAM = {
    carbs: 4,
    protein: 4,
    fat: 9,
  };

  const carbsCalories = carbs * CALORIES_PER_GRAM.carbs;
  const proteinCalories = protein * CALORIES_PER_GRAM.protein;
  const fatCalories = fat * CALORIES_PER_GRAM.fat;

  const total = totalCalories ?? carbsCalories + proteinCalories + fatCalories;

  if (total === 0) {
    return {
      carbs: 0,
      protein: 0,
      fat: 0,
    };
  }

  return {
    carbs: parseFloat(((carbsCalories / total) * 100).toFixed(1)),
    protein: parseFloat(((proteinCalories / total) * 100).toFixed(1)),
    fat: parseFloat(((fatCalories / total) * 100).toFixed(1)),
  };
}

export function generateUserNutritionData(answers: any) {
  console.log("ANswers---->", answers);
  try {
    const weightInKg =
      answers?.units === "Metric"
        ? answers.weight
        : lbsToKg(parseInt(answers.weight));
    const heightInCm = convertInchesToCm(parseInt(answers.height));
    const fitnessGoal = getFitnessGoal(answers.goal_expected);

    const BMR = calculateBMR(
      answers.gender,
      weightInKg,
      heightInCm,
      answers.age
    );

    const TDEE = calculateTDEE(BMR, answers.activity_level);

    const MACROS = calculateMacros({
      gender: answers.gender,
      age: answers.age,
      weight: weightInKg,
      height: heightInCm,
      activityLevel: answers.activity_level,
      fitnessGoal,
    });

    console.log("IOIO", {
      gender: answers.gender,
      age: answers.age,
      weight: weightInKg,
      height: heightInCm,
      activityLevel: answers.activity_level,
      fitnessGoal,
    });

    return { BMR, TDEE, MACROS };
  } catch (error) {
    console.log("error-->", error);
  }
}

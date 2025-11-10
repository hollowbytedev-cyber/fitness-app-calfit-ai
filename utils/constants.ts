export const primaryGoalOptions = [
  {
    label: "Muscle Gain (Bulking)",
    value: "Muscle Gain (Bulking)", //
  },
  { label: "Fat Loss", value: "Fat Loss" }, //
  // { label: "Lose a Lot of Weight", value: "Lose a Lot of Weight" },
  {
    label: "Recomp (Fat Loss + Muscle Gain)", //
    value: "Recomp (Fat Loss + Muscle Gain)",
  },
  // { label: "Athletic Performance", value: "Athletic Performance" },
];

export const gymTypes = [
  {
    label: "Gym",
    subtitle: "Machine and free-weight exercises",
    value: "Gym",
  },
  {
    label: "Home",
    value: "Home",
    subtitle: "Bodyweight exercises with little or no equipment",
  },
];

export const workoutDurationTypes = [
  {
    label: "Brust",
    rightText: "20 min",
    value: 20,
  },
  {
    label: "Boost",
    rightText: "30 min",
    value: 30,
  },
  {
    label: "Typical",
    rightText: "40 min",
    value: 40,
  },
  {
    label: "Power",
    rightText: "50 min",
    value: 50,
  },
  // {
  //   label: "Endurance",
  //   rightText: "60 min",
  //   value: 60,
  // },
  // {
  //   label: "Extreme",
  //   rightText: "80 min",
  //   value: 80,
  // },
];

export const activityLevelOptions = [
  {
    value: "Sedentary",
    label: "Sedentary",
    subtitle: "Less than 5,000 steps per day.",
  },
  {
    value: "Lightly Active",
    label: "Lightly Active",
    subtitle: "5,000 to 7,499 steps per day.",
  },
  {
    value: "Moderately Active",
    label: "Moderately Active",
    subtitle: "7,500 to 9,999 steps per day.",
  },
  {
    value: "Very Active",
    label: "Very Active",
    subtitle: "10,000 to 12,499 steps per day.",
  },
  // { value: "Super Active", label: "Super Active" },
];

export const preferredWorkoutDaysOptions = [
  { value: "Monday", label: "Monday", numberOfColumns: 3 },
  { value: "Tuesday", label: "Tuesday", numberOfColumns: 3 },
  { value: "Wednesday", label: "Wednesday", numberOfColumns: 3 },
  { value: "Thursday", label: "Thursday", numberOfColumns: 3 },
  { value: "Friday", label: "Friday", numberOfColumns: 3 },
  { value: "Saturday", label: "Saturday", numberOfColumns: 3 },
  { value: "Sunday", label: "Sunday", numberOfColumns: 3 },
];

export const restDayDesc =
  "Today is your rest day!\n" +
  "Remember, rest is when your body recovers, repairs, and builds strength. It is just as important as your workout days.\n\n" +
  "Here’s what you can focus on:\n" +
  "- Light movement: gentle walk, stretching, or mobility work if you feel stiff\n" +
  "- Stay hydrated\n" +
  "- Hit your protein goal to support recovery\n" +
  "- Prioritize sleep\n" +
  "- Do something relaxing for mental recovery\n\n" +
  "Listen to your body today, and get ready to crush your next workout!";

export const ROLES = {
  USER: "User",
};


export const deleteAccountReasons = [
  { label: "I'm not using the app anymore", value: "not_using" },
  { label: "The app doesn't meet my needs", value: "doesnt_meet_needs" },
  { label: "I found a better alternative", value: "better_alternative" },
  { label: "Privacy concerns", value: "privacy_concerns" },
  { label: "I want to start fresh", value: "start_fresh" },
  { label: "Other", value: "other" },
];
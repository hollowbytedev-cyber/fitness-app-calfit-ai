import { RangeType } from "@/services/HealthService.ios";

export type Gender = "male" | "female" | "other" | "unknown";
export type HRVStatus = "Excellent" | "Good" | "Average" | "Below Average";
export type RespiratoryRateStatus =
  | "Excellent"
  | "Good"
  | "Average"
  | "Below Average";

export type VO2MaxStatus = "Excellent" | "Good" | "Average" | "Below Average";
export type WalkingHRAStatus =
  | "Excellent"
  | "Good"
  | "Average"
  | "Below Average";

export const calculateVO2MaxStatus = (
  average: number,
  age: number,
  gender: Gender
): VO2MaxStatus => {
  const ranges = {
    male: [
      { minAge: 20, maxAge: 29, excellent: 55, good: 45, average: 35 },
      { minAge: 30, maxAge: 39, excellent: 52, good: 43, average: 33 },
      { minAge: 40, maxAge: 49, excellent: 48, good: 39, average: 31 },
      { minAge: 50, maxAge: 59, excellent: 45, good: 36, average: 28 },
    ],
    female: [
      { minAge: 20, maxAge: 29, excellent: 49, good: 40, average: 31 },
      { minAge: 30, maxAge: 39, excellent: 45, good: 36, average: 29 },
      { minAge: 40, maxAge: 49, excellent: 42, good: 33, average: 25 },
      { minAge: 50, maxAge: 59, excellent: 38, good: 31, average: 23 },
    ],
  };

  const genderKey =
    gender?.toLocaleLowerCase() === "female" ? "female" : "male"; // fallback to 'male'
  const ageGroup =
    ranges[genderKey].find((g) => age >= g.minAge && age <= g.maxAge) ||
    ranges[genderKey][0];

  if (average >= ageGroup.excellent) return "Excellent";
  if (average >= ageGroup.good) return "Good";
  if (average >= ageGroup.average) return "Average";
  return "Below Average";
};

export const calculateHRVStatus = (average: number): HRVStatus => {
  if (average >= 70) return "Excellent";
  if (average >= 50) return "Good";
  if (average >= 30) return "Average";
  return "Below Average";
};

export const calculateRespiratoryRateStatus = (
  average: number
): RespiratoryRateStatus => {
  if (average >= 12 && average <= 16) return "Excellent"; // Normal adult range
  if (average > 16 && average <= 18) return "Good";
  if (average > 18 && average <= 20) return "Average";
  return "Below Average"; // Anything >20 or <12 could indicate abnormality
};

export const calculateWalkingHRAStatus = (
  average: number
): WalkingHRAStatus => {
  if (average < 80) return "Excellent";
  if (average < 90) return "Good";
  if (average < 100) return "Average";
  return "Below Average";
};

export const calculateAverage = (values: number[]): number => {
  return values.reduce((sum, val) => sum + val, 0) / values.length;
};

export const calculateWorkoutStatus = (
  minutes: number,
  range: RangeType
): string => {
  if (range === "today") {
    return minutes >= 60
      ? "Excellent"
      : minutes >= 30
      ? "Average"
      : "Below Average";
  }
  return minutes >= 300
    ? "Excellent"
    : minutes >= 150
    ? "Average"
    : "Below Average";
};

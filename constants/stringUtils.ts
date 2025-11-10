export function capitalizeFirstLetter(val: string) {
  return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

function parseFraction(value: string): number {
  if (value.includes("/")) {
    const [numerator, denominator] = value.split("/").map(Number);
    if (!isNaN(numerator) && !isNaN(denominator) && denominator !== 0) {
      return numerator / denominator;
    }
  }
  return parseFloat(value);
}

export function getTotalServing(
  serving_size: string,
  number_of_serving: number
): string {
  const [valueStr, ...unitParts] = serving_size.split(" ");
  const unit = unitParts.join(" ");
  const baseValue = parseFraction(valueStr);
  const total = baseValue * number_of_serving;
  const pluralUnit = total === 1 ? unit : `${unit}`;

  return `${formatNumber(total)} ${pluralUnit}`;
}

export function formatNumber(
  value?: number | string,
  useCommas: boolean = false,
  removeDecimal: boolean = false
): string {
  const num = Number(value);

  if (isNaN(num)) return "0"; // handle invalid numbers safely

  let formattedNumber: string;

  if (removeDecimal) {
    formattedNumber = Math.round(num).toString();
  } else {
    const hasDecimal = num % 1 !== 0;
    formattedNumber = hasDecimal
      ? num.toFixed(1).replace(/\.0$/, "")
      : Math.floor(num).toString();
  }

  if (useCommas) {
    const [intPart, decPart] = formattedNumber.split(".");
    const formattedInt = Number(intPart).toLocaleString();
    return decPart ? `${formattedInt}.${decPart}` : formattedInt;
  }

  return formattedNumber;
}

export function formatNumberWithCommas(number: number) {
  if (typeof number !== "number") return number;

  const formatter = new Intl.NumberFormat("en-US");
  return formatter.format(number);
}

export function shortenTimeString(timeStr: unknown): string {
  if (typeof timeStr !== "string") return "";

  return timeStr
    .replace(/\b(\d+)\s*seconds?\b/i, "$1s")
    .replace(/\b(\d+)\s*minutes?\b/i, "$1m")
    .trim();
}

export function formatServingSize(input: string): string {
  const trimmed = input.trim();

  // Normalize multiple spaces to a single space
  const normalized = trimmed.replace(/\s+/g, " ");

  // If it's already in correct format (number + single space + letters), return it
  if (/^\d+(\.\d+)?\s[a-zA-Z]+$/.test(normalized)) {
    return normalized;
  }

  // If it's in number+unit format with no space (e.g., 1egg), insert space
  const match = normalized.match(/^(\d+(\.\d+)?)([a-zA-Z]+)$/);
  if (match) {
    const [, num, , unit] = match;
    return `${num} ${unit}`;
  }

  // Return cleaned up string if no match
  return normalized;
}
//Input: "20 minutes" Output: 20
export function parseDuration(duration: string): number {
  const match = duration.match(/(\d+)\s*minutes?/i);
  return match ? parseInt(match[1], 10) : 0;
}

export function formatDurationFromText(input: string) {
  if (typeof input !== "string") return "0 sec";

  const text = input.toLowerCase();

  let hours = 0,
    minutes = 0,
    seconds = 0;

  const hrMatch = text.match(/(\d+)\s*hour/);
  const minMatch = text.match(/(\d+)\s*minute/);
  const secMatch = text.match(/(\d+)\s*second/);

  if (hrMatch) hours = parseInt(hrMatch[1]);
  if (minMatch) minutes = parseInt(minMatch[1]);
  if (secMatch) seconds = parseInt(secMatch[1]);

  const parts = [];
  if (hours > 0) parts.push(`${hours} hr`);
  if (minutes > 0) parts.push(`${minutes} min`);
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds} sec`);

  return parts.join(" ");
}

export function kgToLbs(kg: number) {
  const lbsPerKg = 2.20462;
  return Math.round(kg * lbsPerKg);
}

export function generateRandomId(length = 10) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function convertNumbersToStrings(
  obj: Record<string, string | number | string[]>
): Record<string, string> {
  const result: Record<string, string | string[]> = {};

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];
      result[key] = typeof value === "number" ? value.toString() : value;
    }
  }

  return result;
}

export function replaceQuality(url: string, from: string, to: string): string {
  return url?.replace(from, to);
}

export function generateIdUsingDates(startDate: string, endDate: string) {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  return `${start}-${end}`;
}

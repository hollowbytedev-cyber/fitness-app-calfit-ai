import { generateRandomId } from "./stringUtils";

type ServingData = Record<string, any>;

const OZ_TO_GRAMS = 28.3495;
const CUP_TO_ML = 240;

export function generateAllNormalizedServings(
  data: ServingData
): ServingData[] | null {
  if (!data || !data.metric_serving_unit) {
    console.warn("Missing metric_serving_unit or invalid data.");
    return null;
  }

  const originalUnit = data.metric_serving_unit.toLowerCase();
  let baseUnit: "g" | "ml";
  let baseAmount: number;

  if (originalUnit === "g" || originalUnit === "oz") {
    baseUnit = "g";
    baseAmount =
      originalUnit === "oz"
        ? parseFloat(data.metric_serving_amount) * OZ_TO_GRAMS
        : parseFloat(data.metric_serving_amount);
  } else if (originalUnit === "ml") {
    baseUnit = "ml";
    baseAmount = parseFloat(data.metric_serving_amount);
  } else {
    console.warn("Unsupported unit:", originalUnit);
    return null;
  }

  if (isNaN(baseAmount) || baseAmount === 0) {
    console.warn("Invalid base amount");
    return null;
  }

  const keysToIgnore = [
    "measurement_description",
    "metric_serving_amount",
    "metric_serving_unit",
    "serving_description",
    "serving_id",
    "serving_url",
    "number_of_units",
  ];
  
  const normalize = (
    targetBaseUnit: "g" | "ml",
    label: string,
    conversionFactor: number
  ): ServingData => {
    const normalized: ServingData = {};

    for (const key in data) {
      if (keysToIgnore.includes(key)) continue;

      const value = parseFloat(data[key]);
      if (!isNaN(value)) {
        // Normalize per 1 target unit (e.g. 1g, 1oz, 1ml, etc.)
        normalized[key] = parseFloat(
          ((value / baseAmount) * conversionFactor).toFixed(2)
        );
      } else {
        normalized[key] = data[key];
      }
    }

    normalized.metric_serving_amount = 1;
    normalized.metric_serving_unit = targetBaseUnit;
    normalized.serving_description = `1 ${label}`;
    normalized.measurement_description = `1 ${label}`;
    normalized.serving_id = generateRandomId(6);

    return normalized;
  };

  const servings: ServingData[] = [];

  if (baseUnit === "g") {
    servings.push(normalize("g", "g", 1)); // 1 g
    servings.push(normalize("g", "oz", OZ_TO_GRAMS)); // 1 oz
    // servings.push(normalize("g", "kg", 1000)); // 1 kg
  }

  if (baseUnit === "ml") {
    servings.push(normalize("ml", "ml", 1)); // 1 ml
    servings.push(normalize("ml", "cup", CUP_TO_ML)); // 1 cup
    servings.push(normalize("ml", "liter", 1000)); // 1 liter
  }

  return servings;
}

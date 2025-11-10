import { useState, useCallback } from "react";
import { Alert } from "react-native";
import { requestHealthPermissions, UserData } from "../services/HealthService";
import { RangeType } from "@/services/HealthService.ios";

type UseAppleHealthReturn = {
  healthData: UserData;
  isLoading: boolean;
  error: string | null;
  fetchHealthData: () => Promise<UserData | void>;
  refetch: () => Promise<UserData | void>;
};

export const useAppleHealth = ({
  range,
  onSuccess,
}: {
  onSuccess?: (res: UserData | void) => void;
  range: RangeType;
}): UseAppleHealthReturn => {
  console.log("range&&&", range);
  const [healthData, setHealthData] = useState<UserData>({
    gender: "male",
    unit: "imperial",
    age: 18,
    heightInInches: 0,
    weightInPounds: 0,
    steps: 0,
    sleep: 0,
    burnedCalories: "0",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHealthData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await requestHealthPermissions({ range });
      if (result) {
        setHealthData((prev) => ({ ...prev, ...result }));
      }
      onSuccess?.({ ...healthData, ...result });
      return { ...healthData, ...result };
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      Alert.alert("Health Data Error", "Failed to fetch health data");
    } finally {
      setIsLoading(false);
    }
  }, [range]);

  return {
    healthData,
    isLoading,
    error,
    fetchHealthData,
    refetch: fetchHealthData, // Alias for fetchHealthData
  };
};

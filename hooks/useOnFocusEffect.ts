import { useIsFocused } from "@react-navigation/native";
import { useEffect, EffectCallback, DependencyList } from "react";

export const useOnFocusEffect = (
  effect: EffectCallback,
  deps?: DependencyList
): void => {
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      return effect();
    }
  }, [isFocused, ...(deps ?? [])]);
};

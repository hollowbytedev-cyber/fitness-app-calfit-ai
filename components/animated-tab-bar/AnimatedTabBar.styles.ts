import { StyleSheet } from "react-native";
import { Theme } from "@/theme";

export const styleProvider = (
  theme: Theme,
  {
    width,
    height,
    padding,
    backgroundColor,
    borderRadius,
    activeColor,
    optionCount,
  }: {
    width: number;
    height: number;
    padding: number;
    backgroundColor: string;
    borderRadius: number;
    activeColor: string;
    optionCount: number;
  }
) => {
  const activeWidth = (width - 2 * padding) / optionCount;
  const activeHeight = height - 2 * padding;

  return StyleSheet.create({
    tabBarContainer: {
      width,
      height,
      padding,
      backgroundColor,
      borderRadius,
      flexDirection: "row",
      alignSelf: "center",
    },
    activeView: {
      width: activeWidth,
      height: activeHeight,
      backgroundColor: activeColor,
      borderRadius: borderRadius * (1 - (padding * 2) / height),
      position: "absolute",
      top: padding,
      left: 0,
    },
  });
};

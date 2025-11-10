import { ss, useTheme, useThemedStyle } from "@/theme";
import { CustomProgressBar } from "../custom-progress-bar-/CustomProgressBar";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./nutritionStatbox.styles";
import { ViewStyle } from "react-native";

interface NutrientStatBoxProps {
  progressLabel: string; // e.g. "50/64g"
  title: string; // e.g. "Fat"
  progress: number; // e.g. 70
  total?: number; // default 100
  color?: string; // progress bar color
  containerStyle?: ViewStyle;
  unit?: string;
}

export const NutrientStatBox = ({
  progressLabel,
  title,
  progress,
  total = 100,
  color,
  containerStyle,
  unit,
}: NutrientStatBoxProps) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme(); // if you're using a theme context

  return (
    <CustomView style={containerStyle}>
      <CustomText type="small" textColor="white" style={styles.title}>
        {title}
      </CustomText>
      <CustomText textColor="white">
        {progressLabel}
        <CustomText type="small" textColor="white">
          {unit}
        </CustomText>
      </CustomText>
      <CustomView style={styles.smallProgressContainer}>
        <CustomProgressBar
          height={ss(8)}
          currentProgress={progress}
          totalProgress={total}
          backgroundColor={theme.pallet.mercury}
          progressColor={color ?? theme.pallet.primaryBtn}
        />
      </CustomView>
    </CustomView>
  );
};

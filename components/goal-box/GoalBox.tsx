import { useThemedStyle } from "@/theme";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./goalBox.styles";
import { TextStyle, ViewStyle } from "react-native";

interface GoalBoxProps {
  label: string;
  value: number | string;
  unit?: string;
  containerStyle?: ViewStyle;
  valueColor?: "white" | "gray" | "default";
}

export const GoalBox = ({
  label,
  value,
  unit,
  containerStyle,
  valueColor = "white",
}: GoalBoxProps) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView style={containerStyle}>
      <CustomText style={styles.goalText} textColor="white">
        {label}
      </CustomText>
      <CustomView row style={styles.valueContainer}>
        <CustomText
          // type="secondaryDefault"
          fontWeight="semibold"
          style={styles.value}
          textColor={valueColor}
        >
          {value}{" "}
          <CustomText
            style={[styles.value]}
            fontWeight="semibold"
            textColor="white"
          >
            {unit}
          </CustomText>
        </CustomText>
      </CustomView>
    </CustomView>
  );
};

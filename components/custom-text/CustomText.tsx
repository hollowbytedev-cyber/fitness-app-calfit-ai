import { Text, type TextProps } from "react-native";

import { useThemedStyle } from "@/theme";
import { styleProvider } from "./customText.styles";

export type ThemedTextProps = TextProps & {
  textAlignment?: "left" | "center" | "right";
  isTextUnderLine?: boolean;
  type?:
    | "default"
    | "title"
    | "defaultSemiBold"
    | "subtitle"
    | "link"
    | "subtext"
    | "bigTitle"
    | "secondaryDefault"
    | "small"
    | "medium"
    | "extraSmall";
  textColor?: "gray" | "white" | "primary" | "default" | "green";
  fontWeight?: "bold" | "semibold" | "default";
};

export function CustomText({
  style,
  textAlignment = "left",
  isTextUnderLine = false,
  type = "default",
  textColor,
  fontWeight,
  ...rest
}: ThemedTextProps) {
  const styles = useThemedStyle(styleProvider);

  return (
    <Text
      // allowFontScaling={false}
      style={[
        type === "default" ? styles.default : undefined,
        type === "secondaryDefault" ? styles.secondaryDefault : undefined,
        type === "title" ? styles.title : undefined,
        type === "defaultSemiBold" ? styles.defaultSemiBold : undefined,
        type === "subtitle" ? styles.subtitle : undefined,
        type === "link" ? styles.link : undefined,
        type === "subtext" ? styles.subtext : undefined,
        type === "bigTitle" ? styles.bigTitle : undefined,
        type === "small" ? styles.smallText : undefined,
        type == "extraSmall" ? styles.extraSmallText : undefined,
        type === "medium" ? styles.mediumText : undefined,
        textAlignment === "center" ? styles.textCenter : undefined,
        textAlignment === "right" ? styles.textRight : undefined,
        isTextUnderLine ? styles.underlineText : undefined,
        textColor === "default" ? styles.textBlack : undefined,
        textColor === "gray" ? styles.grayText : undefined,
        textColor === "primary" ? styles.primaryText : undefined,
        textColor === "white" ? styles.whiteText : undefined,
        textColor === "green" ? styles.greenText : undefined,
        fontWeight === "bold" ? styles.boldText : undefined,
        fontWeight === "semibold" ? styles.semiBoldText : undefined,
        fontWeight === "default" ? styles.defaultText : undefined,

        style,
      ]}
      {...rest}
    />
  );
}

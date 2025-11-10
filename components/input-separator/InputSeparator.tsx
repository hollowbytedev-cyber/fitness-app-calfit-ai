import { ss, useThemedStyle } from "@/theme";
import React from "react";
import { View } from "react-native";
import { styleProvider } from "./inputSeparator.styles";

interface InputSeparatorProps {
  space: number;
  pixels?: boolean;
  direction?: "horizontal" | "vertical";
}

export const InputSeparator: React.FC<InputSeparatorProps> = ({
  space,
  pixels,
  direction = "vertical",
}) => {
  const spaceProp = direction == "horizontal" ? "width" : "height";
  const spaceValue = pixels ? space : ss(space);

  const styles = useThemedStyle(styleProvider);
  return <View style={{ [spaceProp]: spaceValue }}></View>;
};

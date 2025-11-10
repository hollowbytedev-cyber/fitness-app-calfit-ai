import React from "react";
import { ss, useTheme } from "@/theme";
import IconButton from "../icon-button/IconButton";

export const RequiredAsterisk: React.FC = () => {
  const theme = useTheme();
  return (
    <IconButton
      iconLibrary="MaterialIcons"
      icon="emergency"
      size={ss(theme.size.asterisk)}
      color={theme.pallet.error}
    />
  );
};

import { themeContext } from "@/theme/ThemeProvider";
import { useContext } from "react";

export const useTheme = () => {
  if (!themeContext) {
    throw "Theme Context doesn't exist. Please call createTheme first.";
  }
  return useContext(themeContext);
};

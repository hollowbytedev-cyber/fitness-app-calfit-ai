import _ from "lodash";
import React, {
  Context,
  createContext, 
  PropsWithChildren,
  useMemo,
} from "react";
import { Platform, useColorScheme } from "react-native";
import { ExtendedTheme, Theme } from "./theme";

export let themeContext: Context<Theme>;

let eTheme: ExtendedTheme;
export const createTheme = (extendedTheme: ExtendedTheme) => {
  eTheme = extendedTheme;
  themeContext = createContext(extendedTheme.defaultTheme);
};

export const ThemeProvider: React.FC<PropsWithChildren<unknown>> = ({
  children,
}) => {
  // const orientation = useOrientation();
  const colorScheme = useColorScheme();
  const { defaultTheme, light, dark, android, ios } = eTheme;

  // TODO: DISABLING THE ORIENTATION BASED THEM PROVIDER BELOW AS THIS IS AFFECTING TO VIMEOPLAYER. THIS IS NOT USED FOR ANY REASON AT THE MOMENT.
  // const orientationTheme =
  //   orientation == Orientation.PORTRAIT ? portrait : landscape;
  //TODO uncomment the below line to enable system dependent light/dark themes
  //TODO change light to dark when we enable the dark mode
  const colorTheme = colorScheme == "dark" ? light : light;
  const platformTheme = Platform.select({ android, ios });

  const combinedTheme = useMemo(
    () => _.merge({}, defaultTheme, colorTheme, platformTheme),
    [platformTheme, colorScheme]
  );

  if (!themeContext) {
    throw "Please create the theme first. Please call createTheme first.";
  }

  return (
    <themeContext.Provider value={combinedTheme}>
      {children}
    </themeContext.Provider>
  );
};

import { fonts } from "@/constants/Colors";
import { useFonts } from "expo-font";

export const useCustomFonts = () => {
  const [loaded] = useFonts({
    [fonts.primary]: require("../assets/fonts/SFProText-Regular.ttf"),
    [fonts.primaryBold]: require("../assets/fonts/SFProText-Bold.ttf"),
    [fonts.primarySemiBold]: require("../assets/fonts/SFProText-Semibold.ttf"),
    [fonts.primaryLight]: require("../assets/fonts/SFProText-Light.ttf"),
    [fonts.primaryExtraBold]: require("../assets/fonts/SFProText-Heavy.ttf"),
    [fonts.primaryBoldItalic]: require("../assets/fonts/Gilroy-BoldItalic.ttf"),

    // [fonts.primary]: require("../assets/fonts/Gilroy-Regular.ttf"),
    // [fonts.primaryBold]: require("../assets/fonts/Gilroy-Bold.ttf"),
    // [fonts.primarySemiBold]: require("../assets/fonts/Gilroy-SemiBold.ttf"),
    // [fonts.primaryLight]: require("../assets/fonts/Gilroy-Light.ttf"),
    // [fonts.primaryExtraBold]: require("../assets/fonts/Gilroy-ExtraBold.ttf"),
    // [fonts.primaryBoldItalic]: require("../assets/fonts/Gilroy-BoldItalic.ttf"),
  });

  return { isFontsLoaded: loaded };
};

import { useThemedStyle } from "@/theme";
import React, { useState } from "react";
import {
  Image,
  ImageProps,
  StyleProp,
  View,
  ViewStyle
} from "react-native";
import { CustomLoader } from "../custom-laoder/CustomLoader";
import { styleProvider } from "./customImage.styles";

interface CustomImageProps extends ImageProps {
  fallbackSource?: ImageProps["source"];
  containerStyle?: StyleProp<ViewStyle>;
  showLoader?: boolean;
}

export const CustomImage: React.FC<CustomImageProps> = ({
  source,
  fallbackSource,
  containerStyle,
  style,
  showLoader = false,
  ...rest
}) => {
  const styles = useThemedStyle(styleProvider);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <View style={[styles.container, containerStyle]}>
      {showLoader && isLoading && <CustomLoader fullScreen size="small" />}
      <Image
        source={isError && fallbackSource ? fallbackSource : source}
        style={[styles.image, style]}
        onError={() => setIsError(true)}
        onLoadEnd={() => setIsLoading(false)}
        resizeMode="cover"
        {...rest}
      />
    </View>
  );
};

import { ss, useTheme, useThemedStyle } from "@/theme";
import React from "react";
import {
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  ActivityIndicator,
} from "react-native";
import { CustomText } from "../custom-text/CustomText";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./socialSignInbuttons.styles";
import { CustomView } from "../custom-view/CustomView";

interface SocialButtonProps {
  type: "google" | "apple";
  onPress: () => void;
  customBtnText?: string;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  loading?: boolean;
}

const SocialSignInButton: React.FC<SocialButtonProps> = ({
  type,
  onPress,
  customBtnText,
  containerStyle,
  textStyle,
  loading = false,
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      style={[
        styles.button,
        type === "google" ? styles.googleContainer : styles.appleContainer,
        containerStyle,
        loading && styles.disabledContainer,
      ]}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator
            size="small"
            color={theme.pallet.black}
            style={styles.icon}
          />
        ) : type === "google" ? (
          <IconButton<"MaterialCommunityIcons">
            icon="google"
            iconLibrary="MaterialCommunityIcons"
            onPress={() => {}}
            style={styles.icon}
            size={ss(24)}
          />
        ) : (
          <IconButton<"FontAwesome">
            icon="apple"
            iconLibrary="FontAwesome"
            onPress={() => {}}
            color="black"
            style={styles.icon}
            size={ss(26)}
          />
        )}

        <CustomText style={[styles.text, textStyle]} type="defaultSemiBold">
          {customBtnText ? customBtnText : "Sign up with"}{" "}
          {type === "google" ? "Google" : "Apple"}
        </CustomText>

        <CustomView />
      </View>
    </TouchableOpacity>
  );
};

export default SocialSignInButton;

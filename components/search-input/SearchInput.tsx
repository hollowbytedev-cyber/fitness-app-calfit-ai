import { ss, useTheme, useThemedStyle } from "@/theme"; // Adjust based on your theme provider
import React from "react";
import { TextInput, TextStyle, View, ViewStyle } from "react-native";
import IconButton from "../icon-button/IconButton"; // Assuming your icon button component is correct
import { styleProvider } from "./searchInput.styles";

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  onSubmitEditing?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChangeText,
  placeholder,
  containerStyle,
  inputStyle,
  onSubmitEditing,
  onFocus,
  onBlur,
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme(); // Assuming you have a custom theme provider

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputContainer}>
        <IconButton
          icon="search"
          size={ss(16)} // Adjust size as per requirement
          color={theme.pallet.gray700} // Color based on your theme
          style={styles.icon} // Custom style for the icon if needed
          pointerEvents="none"
        />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          style={[styles.input, inputStyle]}
          onSubmitEditing={onSubmitEditing}
          placeholderTextColor={theme.pallet.subText}
          returnKeyType="search"
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {!!value && (
          <IconButton
            icon="x"
            size={ss(16)} // Adjust size as per requirement
            color={theme.pallet.gray700} // Color based on your theme
            style={styles.xicon} // Custom style for the icon if needed
            // pointerEvents="none"
            onPress={() => onChangeText("")}
          />
        )}
      </View>
    </View>
  );
};

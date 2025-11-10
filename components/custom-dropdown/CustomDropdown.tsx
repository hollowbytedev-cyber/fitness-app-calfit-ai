import { CustomText } from "@/components/custom-text/CustomText";
import { useTheme, useThemedStyle } from "@/theme";
import React, { ComponentPropsWithoutRef } from "react";
import { TextStyle, ViewStyle } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import ErrorText from "../error-text/ErrorText";
import { styleProvider } from "./customDropdown.styles";

export interface DropdownItem {
  label: string;
  value: string;
}

type DropdownComponentProps = ComponentPropsWithoutRef<typeof Dropdown>;

interface CustomDropdownProps extends DropdownComponentProps {
  error?: string;
  containerStyle?: ViewStyle;
  dropdownStyle?: ViewStyle;
  textStyle?: TextStyle;
}

export function CustomDropdown({
  error,
  containerStyle,
  dropdownStyle,
  textStyle,
  ...restProps
}: CustomDropdownProps) {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);

  return (
    <>
      <Dropdown
        {...restProps}
        style={[styles.dropdown, containerStyle]}
        placeholderStyle={[styles.placeholderStyle]}
        selectedTextStyle={[styles.selectedTextStyle, textStyle]}
        containerStyle={[styles.dropdownContainer, dropdownStyle]}
        itemTextStyle={{ color: theme.pallet.text }}
        activeColor={theme.pallet.background}
        itemContainerStyle={styles.itemsContainer}
        inputSearchStyle={styles.searchInput}
        renderItem={(item) => (
          <CustomText style={{ padding: 10 }}>{item.label}</CustomText>
        )}
      />
      {error ? <ErrorText error={error} style={styles.error} /> : null}
    </>
  );
}

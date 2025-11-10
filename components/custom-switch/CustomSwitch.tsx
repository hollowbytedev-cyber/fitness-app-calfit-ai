import React, { useState } from "react";
import { Switch, SwitchProps, View } from "react-native";
import { styleProvider } from "./customSwitch.styles";
import { useTheme, useThemedStyle } from "@/theme";

interface CustomSwitchProps extends Omit<SwitchProps, "onChange"> {
  onChange?: (value: boolean) => void;
}

export const CustomSwitch: React.FC<CustomSwitchProps> = ({
  onChange,
  value,
  ...props
}) => {
  const styles = useThemedStyle(styleProvider);
  const [localValue, setLocalValue] = useState(false);
  const theme = useTheme();
  const currValue = value ?? localValue;

  const onSwitchChange = () => {
    setLocalValue(!currValue);
    onChange?.(!currValue);
  };
  return (
    <View
      style={{
        ...styles.container,
        // backgroundColor: currValue ? theme.pallet.primary : theme.pallet.form,
      }}
    >
      <Switch
        {...props}
        onChange={onSwitchChange}
        value={currValue}
        trackColor={{
          // false: "transparent",
          true: theme.pallet.secondaryBackground,
        }}
        thumbColor={currValue ? theme.pallet.white : theme.pallet.white}
        ios_backgroundColor={theme.pallet.subText}
      />
    </View>
  );
};

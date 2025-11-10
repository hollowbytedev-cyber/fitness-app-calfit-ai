// CommonPopupMenu.tsx
import React, { useState } from "react";
import { Text, ViewStyle } from "react-native";
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from "react-native-popup-menu";
import { CustomText } from "../custom-text/CustomText";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./CommonPopupMenu.styles";

type MenuItem = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
};

type CommonPopupMenuProps = {
  options: MenuItem[];
  triggerText?: string;
  renderTrigger?: (selectedLabel?: string) => React.ReactNode;
  menuTriggerStyle?: ViewStyle
};

export const CommonPopupMenu: React.FC<CommonPopupMenuProps> = ({
  options,
  triggerText,
  renderTrigger,
  menuTriggerStyle,
}) => {
  const styles = useThemedStyle(styleProvider);
  const [selectedLabel, setSelectedLabel] = useState<string>();

  return (
    <Menu>
      <MenuTrigger
        customStyles={{
          triggerOuterWrapper: {
            ...menuTriggerStyle,
          },
        }}
      >
        {renderTrigger ? (
          renderTrigger(selectedLabel)
        ) : (
          <Text style={{ padding: 10 }}>{triggerText ?? "Open Menu"}</Text>
        )}
      </MenuTrigger>
      <MenuOptions optionsContainerStyle={styles.menu}>
        {options.map((item, index) => (
          <MenuOption
            key={index}
            onSelect={() => {
              setSelectedLabel(item.label);
              item.onPress?.();
            }}
            disabled={item.disabled}
            style={{ padding: 10 }}
          >
            <CustomText style={{ color: item.color ?? "black" }}>
              {item.label}
            </CustomText>
          </MenuOption>
        ))}
      </MenuOptions>
    </Menu>
  );
};

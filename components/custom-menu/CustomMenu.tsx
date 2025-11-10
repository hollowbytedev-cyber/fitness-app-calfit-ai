// CustomMenu.tsx
import React, { useState } from "react";
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from "react-native-popup-menu";
import { Text } from "react-native";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./customMenu.styles";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";

type MenuItem = {
  label: string;
  value: any;
};

type CustomMenuProps = {
  triggerTitle?: string;
  menuItems: MenuItem[];
  onSelect: (value: any) => void;
  triggerComponent?: React.ReactNode;
};

export const CustomMenu: React.FC<CustomMenuProps> = ({
  triggerTitle = "Open Menu",
  menuItems,
  onSelect,
  triggerComponent,
}) => {
  const styles = useThemedStyle(styleProvider);
  const [selectedLabel, setSelectedLabel] = useState<string>(triggerTitle);

  const handleSelect = (value: any) => {
    const selectedItem = menuItems.find((item) => item.value === value);
    if (selectedItem) {
      setSelectedLabel(selectedItem.label);
    }
    onSelect(value);
  };

  return (
    <Menu onSelect={handleSelect}>
      <MenuTrigger>
        {triggerComponent ? (
          triggerComponent
        ) : (
          <CustomView style={styles.triggerContainer}>
            <Text style={styles.selectedText}>{selectedLabel}</Text>
            <IconButton icon="chevron-down" />
          </CustomView>
        )}
      </MenuTrigger>

      <MenuOptions>
        {menuItems.map((item, index) => (
          <MenuOption key={index} value={item.value} text={item.label} />
        ))}
      </MenuOptions>
    </Menu>
  );
};

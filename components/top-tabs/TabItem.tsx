// components/TabItem.tsx
import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  TextStyle,
  ViewStyle,
} from "react-native";
import { CustomText } from "@/components/custom-text/CustomText";

type TabItemProps = {
  index: number;
  label: string;
  isActive: boolean;
  onPress: (index: number) => void;
  activeColor?: string;
  itemLabelStyle?: TextStyle;
  itemWidth?: number | string;
  icon?: React.ReactNode;
};

const TabItem: React.FC<TabItemProps> = ({
  index,
  label,
  isActive,
  onPress,
  activeColor = "white",
  itemLabelStyle,
  itemWidth = 40,
  icon,
}) => {
  const color = isActive ? activeColor : "#7A7A7A"; // Gray color for inactive

  return (
    <TouchableOpacity
      onPress={() => onPress(index)}
      style={[styles.tabItem, { width: itemWidth }]}
    >
      <CustomText 
        style={[styles.text, itemLabelStyle, { color }]}
        type="medium"
        fontWeight={isActive ? "semibold" : "regular"}
      >
        {label}
      </CustomText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  tabItem: {
    padding: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  } as ViewStyle,
  text: { 
    fontSize: 16,
  } as TextStyle,
});

export default TabItem;

// components/TabSwitcher.tsx
import React from "react";
import {
  Dimensions,
  StyleSheet,
  View,
  ViewStyle,
  TextStyle,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import TabItem from "./TabItem";

const { width } = Dimensions.get("window");

type Tab = {
  label: string;
  icon?: React.ReactNode;
};

type TabSwitcherProps = {
  tabs: Tab[];
  selectedIndex: number;
  onTabChange: (index: number) => void;
  activeColor?: string;
  margin?: number;
  moverPadding?: number;
  moverStyle?: ViewStyle;
  containerStyle?: ViewStyle;
  itemLabelStyle?: TextStyle;
};

export const TopTabs: React.FC<TabSwitcherProps> = ({
  tabs,
  selectedIndex,
  onTabChange,
  activeColor = "black",
  margin = 8,
  moverPadding = 5,
  moverStyle = {
    backgroundColor: "#e74c3c",
    borderRadius: 10,
  },
  containerStyle = {
    backgroundColor: "#181818",
    borderRadius: 14,
  },
  itemLabelStyle,
}) => {
  const tabCount = tabs.length;
  const tabWidth = (width - margin * 2) / tabCount;
  const moverX = useSharedValue(tabWidth * selectedIndex);

  React.useEffect(() => {
    moverX.value = withSpring(tabWidth * selectedIndex);
  }, [selectedIndex]);

  const moverStyleAnim = useAnimatedStyle(() => ({
    transform: [{ translateX: moverX.value }],
  }));

  return (
    <View style={[styles.container, containerStyle, { margin }]}>
      <Animated.View
        style={[
          styles.mover,
          { width: tabWidth, padding: moverPadding },
          moverStyleAnim,
        ]}
      >
        <View style={[moverStyle, { width: "100%", height: "100%" }]} />
      </Animated.View>

      {tabs.map((tab, index) => (
        <TabItem
          key={index}
          index={index}
          label={tab.label}
          isActive={selectedIndex === index}
          onPress={onTabChange}
          itemWidth={tabWidth}
          activeColor={activeColor}
          itemLabelStyle={itemLabelStyle}
          icon={tab.icon}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    position: "relative",
  },
  mover: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,
});

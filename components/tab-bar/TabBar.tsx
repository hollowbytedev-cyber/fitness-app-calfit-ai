// MyTabBar.tsx
import { SVG } from "@/assets/svg/RootSVG";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React, { useState } from "react";
import { TouchableOpacity } from "react-native";
import { SvgProps } from "react-native-svg";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { ShortCutMenu } from "../shortcut-menu/ShortCutMenu";
import { styleProvider } from "./tabBar.styles";
import { BlurView } from "expo-blur";
import { Colors } from "@/constants/Colors";

const TabIcon =
  (
    Icon: React.FC<SvgProps>,
    themeColor: string,
    fallbackFill: boolean = false
  ): React.FC<SvgProps & { focused?: boolean }> =>
  ({ focused, ...props }) =>
    (
      <Icon
        stroke={"black"}
        width={ss(24)}
        height={ss(24)}
        {...(fallbackFill
          ? { fill: focused ? themeColor : "white" }
          : {
              stroke: focused ? themeColor : Colors.light.gray300,
              fill: "none",
            })}
        {...props}
      />
    );

export const MyTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);

  const icons: Record<string, React.FC<SvgProps & { focused?: boolean }>> = {
    home: TabIcon(SVG.TabHomeIcon, Colors.light.white),
    workout: TabIcon(SVG.TabWorkoutIcon, Colors.light.white),
    nutrition: TabIcon(SVG.TabNutritionIcon, Colors.light.white),
    profile: TabIcon(SVG.TabProfileIcon, Colors.light.white),
  };

  const allowedTabRoutes = ["home", "workout", "nutrition", "profile"];
  const [showShortcuts, setShowShortcuts] = useState(false);

  return (
    <>
      <BlurView intensity={70} tint="light" style={styles.tabBarContainer}>
        {state.routes.map((route, index) => {
          const normalizedRouteName = route.name.replace(/[()]/g, "");
          if (!allowedTabRoutes.includes(normalizedRouteName)) return null;
          // if (["_sitemap", "+not-fount"].includes(route.name)) return null;

          const { options } = descriptors[route.key];
          // const label = options.tabBarLabel ?? options.title ?? route.name;
          const isFocused = state.index === index;
          console.log("route name---->", normalizedRouteName, route.name);
          const TabIconComponent = icons?.[normalizedRouteName];

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({ type: "tabLongPress", target: route.key });
          };

          return (
            <TouchableOpacity
              key={route.key}
              // href={buildHref(route.name, route.params)}
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options?.tabBarAccessibilityLabel}
              testID={options?.tabBarButtonTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={[styles.tab, isFocused && styles.selectedContainer]}
            >
              {TabIconComponent ? (
                <TabIconComponent focused={isFocused} />
              ) : (
                <CustomView
                  style={{
                    width: ss(24),
                    height: ss(24),
                    backgroundColor: "red",
                  }}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </BlurView>
      <BlurView intensity={70} tint="light" style={styles.plusContainer}>
        <TouchableOpacity onPress={() => setShowShortcuts(true)}>
          <IconButton
            icon="plus"
            color={theme.pallet.black}
            size={ss(32)}
            pointerEvents="none"
          />
        </TouchableOpacity>
      </BlurView>

      <ShortCutMenu
        show={showShortcuts}
        onClose={() => setShowShortcuts(false)}
      />
    </>
  );
};

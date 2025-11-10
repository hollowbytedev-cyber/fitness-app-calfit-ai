import React, { forwardRef } from "react";
import { Pressable, PressableProps, PressableRef } from "react-native";
import {
  Feather,
  MaterialIcons,
  MaterialCommunityIcons,
  FontAwesome,
  Ionicons,
  Entypo,
  FontAwesome5,
  AntDesign,
} from "@expo/vector-icons";
import { usePreventDoubleClick } from "@/hooks/usePreventDoubleClick";

export type IconLibrary =
  | "Feather"
  | "MaterialIcons"
  | "MaterialCommunityIcons"
  | "FontAwesome"
  | "Ionicons"
  | "Entypo"
  | "FontAwesome5"
  | "AntDesign";

export type IconName<T extends IconLibrary> = T extends "Feather"
  ? keyof typeof Feather.glyphMap
  : T extends "MaterialIcons"
  ? keyof typeof MaterialIcons.glyphMap
  : T extends "MaterialCommunityIcons"
  ? keyof typeof MaterialCommunityIcons.glyphMap
  : T extends "FontAwesome"
  ? keyof typeof FontAwesome.glyphMap
  : T extends "Ionicons"
  ? keyof typeof Ionicons.glyphMap
  : T extends "Entypo"
  ? keyof typeof Entypo.glyphMap
  : T extends "FontAwesome5"
  ? keyof typeof FontAwesome5.glyphMap
  : T extends "AntDesign"
  ? keyof typeof AntDesign.glyphMap
  : never;

export interface IconButtonProps<T extends IconLibrary> extends PressableProps {
  icon: IconName<T>;
  size?: number;
  color?: string;
  iconLibrary?: T;
}

// Create a generic component with forwardRef
const IconButtonInner = <T extends IconLibrary = "Feather">(
  {
    icon,
    size = 20,
    color,
    iconLibrary = "Feather" as T,
    style,
    ...pressableProps
  }: IconButtonProps<T>,
  ref: React.Ref<PressableRef>
) => {
  const renderIcon = () => {
    switch (iconLibrary) {
      case "MaterialIcons":
        return (
          <MaterialIcons
            name={icon as keyof typeof MaterialIcons.glyphMap}
            size={size}
            color={color}
          />
        );
      case "MaterialCommunityIcons":
        return (
          <MaterialCommunityIcons
            name={icon as keyof typeof MaterialCommunityIcons.glyphMap}
            size={size}
            color={color}
          />
        );
      case "FontAwesome":
        return (
          <FontAwesome
            name={icon as keyof typeof FontAwesome.glyphMap}
            size={size}
            color={color}
          />
        );
      case "Ionicons":
        return (
          <Ionicons
            name={icon as keyof typeof Ionicons.glyphMap}
            size={size}
            color={color}
          />
        );
      case "Entypo":
        return (
          <Entypo
            name={icon as keyof typeof Entypo.glyphMap}
            size={size}
            color={color}
          />
        );
      case "FontAwesome5":
        return (
          <FontAwesome5
            name={icon as keyof typeof FontAwesome5.glyphMap}
            size={size}
            color={color}
          />
        );
      case "AntDesign":
        return (
          <AntDesign
            name={icon as keyof typeof AntDesign.glyphMap}
            size={size}
            color={color}
          />
        );
      default:
        return (
          <Feather
            name={icon as keyof typeof Feather.glyphMap}
            size={size}
            color={color}
          />
        );
    }
  };

  const { handler } = usePreventDoubleClick(pressableProps.onPress);

  return (
    <Pressable ref={ref} style={style} hitSlop={10} {...pressableProps} onPress={handler}>
      {renderIcon()}
    </Pressable>
  );
};

// Forward the ref with proper typing
const IconButton = forwardRef(IconButtonInner) as <
  T extends IconLibrary = "Feather"
>(
  props: IconButtonProps<T> & { ref?: React.Ref<PressableRef> }
) => React.ReactElement;

// Assign a display name for debugging
IconButton.displayName = "IconButton";

export default IconButton;

import React from "react";
import { Pressable, Text, Platform } from "react-native";
import { openBrowserAsync } from "expo-web-browser";
import { CustomText } from "./custom-text/CustomText";

interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
}

export const ExternalLink: React.FC<ExternalLinkProps> = ({
  href,
  children,
}) => {
  const handlePress = async () => {
    if (Platform.OS !== "web") {
      await openBrowserAsync(href);
    } else {
      window.open(href, "_blank");
    }
  };

  return (
    <Pressable onPress={handlePress}>
      <CustomText style={{ color: "blue", textDecorationLine: "underline" }}>
        {children}
      </CustomText>
    </Pressable>
  );
};

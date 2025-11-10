import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@/theme";
import { CustomText } from "../custom-text/CustomText";

const { width } = Dimensions.get("window");

const GradientCard = () => {
  const theme = useTheme();
  const data = [
    { label: "Goal", value: "Muscle Gain" },
    { label: "Age", value: "24" },
    { label: "Strength Score", value: "305–600" },
    { label: "Gender", value: "Male" },
    { label: "Weight", value: "145lbs" },
    { label: "Cardio Fitness", value: "Moderate" },
    { label: "Optimal Intensity", value: "Moderate" },
    { label: "Injuries", value: "Knee" },
  ];

  return (
    <LinearGradient
      colors={theme.pallet.gradient as [string, string, ...string[]]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.5, y: 0.5 }}
      style={styles.gradientBorder}
    >
      <View style={styles.container}>
        {data.map((item, index) => (
          <View key={index} style={styles.row}>
            <CustomText style={styles.label}>{item.label}</CustomText>
            <CustomText style={styles.value}>{item.value}</CustomText>
          </View>
        ))}
      </View>
    </LinearGradient>
  );
};

export default ProfileCard;

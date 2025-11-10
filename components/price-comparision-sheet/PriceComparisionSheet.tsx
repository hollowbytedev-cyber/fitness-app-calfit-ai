import { useTheme, useThemedStyle } from "@/theme";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { FlatList } from "react-native";
import { CustomText } from "../custom-text/CustomText";
import { styleProvider } from "./PriceComparisionSheet.styles";
import { CustomView } from "../custom-view/CustomView";

const features = [
  { title: "AI-Powered Adjustments", premium: "-", premiumPlus: true },
  { title: "Smart Check-In Reviews", premium: "-", premiumPlus: true },
  { title: "Workout Analysis & Tweaks", premium: "-", premiumPlus: true },
  { title: "Early Store Access", premium: "-", premiumPlus: true },
  { title: "15% Store Discount", premium: "-", premiumPlus: true },
  { title: "Smarter Progress, Faster", premium: "✓", premiumPlus: true },
  { title: "Weekly Check-Ins", premium: "✓", premiumPlus: true },
  { title: "Full Nutrition Tracking", premium: "✓", premiumPlus: true },
  { title: "Ad-Free Experience", premium: "✓", premiumPlus: true },
];

const CheckIcon = ({ color }: { color: string }) => (
  <MaterialIcons name="check" size={20} color={color} />
);

const Dash = () => {
  const styles = useThemedStyle(styleProvider);
  return <CustomText style={styles.dash}>—</CustomText>;
};

export default function PremiumComparisonTable() {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  return (
    <CustomView style={styles.container}>
      {/* Header Row */}
      <CustomView style={[styles.row, styles.headerRow]}>
        <CustomText style={{ width: "50%" }} numberOfLines={1}></CustomText>
        <CustomText
          type="medium"
          style={styles.headerText}
          fontWeight="semibold"
        >
          Premium
        </CustomText>
        <CustomText
          type="medium"
          style={[
            styles.headerText,
            styles.premiumPlusHeader,
            styles.borderTopRadius,
          ]}
          fontWeight="semibold"
        >
          Premium<CustomText style={styles.plus}>+</CustomText>
        </CustomText>
      </CustomView>
      {features?.map(({ title, premium }) => {
        return (
          <CustomView style={[styles.row, styles.headerRow]}>
            <CustomText
              type="medium"
              style={{ width: "50%" }}
              numberOfLines={1}
            >
              {title}
            </CustomText>
            <CustomText style={styles.headerText}>
              {premium === "-" ? (
                <Dash />
              ) : (
                <CheckIcon color={theme.pallet.orange} />
              )}
            </CustomText>
            <CustomText style={[styles.headerText, styles.premiumPlusHeader]}>
              <CustomText style={styles.plus}>
                <CheckIcon color={theme.pallet.primaryBtn} />
              </CustomText>
            </CustomText>
          </CustomView>
        );
      })}
    </CustomView>
  );
}

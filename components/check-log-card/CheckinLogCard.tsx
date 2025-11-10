import { SVG } from "@/assets/svg/RootSVG";
import { useThemedStyle } from "@/theme";
import { format } from "date-fns";
import React from "react";
import { TouchableOpacity, ViewStyle } from "react-native";
import { Card } from "../card/Card";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./checkInLogCard.styles";

interface CheckinLogCardProps {
  date: string;
  containerStyle?: ViewStyle;
}

export const CheckinLogCard = ({
  date,
  containerStyle,
}: CheckinLogCardProps) => {
  const styles = useThemedStyle(styleProvider);

  const formattedDate = format(date, "EEEE, MMMM d, yyyy");
  const formattedTime = format(date, "hh:mm a");

  return (
    <Card
      innerContainerStyle={[styles.cardContainer, containerStyle]}
      removeShadow
    >
      <CustomView row>
        <SVG.LogCalander />{" "}
        <CustomText type="medium" style={styles.date}>
          {formattedDate}
        </CustomText>
        <SVG.LogClock />
        <CustomText type="medium" style={styles.date}>
          {formattedTime}
        </CustomText>
      </CustomView>
    </Card>
  );
};

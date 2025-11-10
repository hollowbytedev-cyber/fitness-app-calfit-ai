import { useThemedStyle } from "@/theme";
import React, { useState, useEffect } from "react";
import { CustomDatePicker } from "../custom-date-picker/CustomDatePicker";
import SelectContainer from "../select-container/SelectContainer";
import { styleProvider } from "./aiCard.styles";
import { Card } from "../card/Card";
import CustomTextInput from "../custom-text-input/CustomTextInput";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { SVG } from "@/assets/svg/RootSVG";

export const AICard: React.FC = ({}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <Card>
      <CustomView>
        {/* todo add AI svg */}
        <CustomView style={styles.titleContainer}>
          <CustomView row>
            <SVG.Lightning width={24} height={24} />
            <CustomText type="subtitle" style={styles.title}>
              AI Coach
            </CustomText>
          </CustomView>
          <CustomView>
            <CustomText>Personalized for you</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomText>
        Looks like you're not hitting your steps goal and calorie goals. Let's
        try to work on that and I promise you will see really good results!
      </CustomText>
    </Card>
  );
};

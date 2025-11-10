import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { useThemedStyle } from "@/theme";
import React from "react";
import { styleProvider } from "./measurementsList.styles";
import { useLocalSearchParams } from "expo-router";
import { CheckinLogCard } from "@/components/check-log-card/CheckinLogCard";
import { CustomText } from "@/components/custom-text/CustomText";
import { Card } from "@/components/card/Card";
import { capitalizeFirstLetter } from "@/constants/stringUtils";

const MeasurementsList = () => {
  const styles = useThemedStyle(styleProvider);

  const { data } = useLocalSearchParams<{ data: string }>();
  const { _id, user_id, created_at, ...measurementData } = JSON.parse(data);
  console.log("measurementsData", measurementData);
  return (
    <Screen
      screenWithDefaultHorizontalPadding
      containerStyle={styles.mainContainer}
    >
      <PrimaryHeader title="Measurements" isShowRightBtn={false} />
      <CheckinLogCard
        date={new Date().toISOString()}
        containerStyle={styles.container}
      />
      <CustomScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.contentContainer}
      >
        <CustomText textColor="gray" style={styles.title}>
          Upper Body
        </CustomText>
        {Object.entries(measurementData).map(([key, value]) => (
          <Card
            key={key}
            innerContainerStyle={styles.cardContainer}
            removeShadow
          >
            <CustomText type="medium" textColor="gray">
              {capitalizeFirstLetter(key)} {/* Capitalize key */}
            </CustomText>
            <CustomText
              fontWeight="semibold"
              type="secondaryDefault"
              style={styles.subtitle}
            >
              {value as string} in
            </CustomText>
          </Card>
        ))}
      </CustomScrollView>
    </Screen>
  );
};

export default MeasurementsList;

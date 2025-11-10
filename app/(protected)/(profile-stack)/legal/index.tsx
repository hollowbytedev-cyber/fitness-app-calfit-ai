import React from "react";
import { useRouter } from "expo-router";
import { openBrowserAsync } from "expo-web-browser";

import { Screen } from "@/components/screen/Screen";
import { CustomView } from "@/components/custom-view/CustomView";
import { CustomText } from "@/components/custom-text/CustomText";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import SelectContainer from "@/components/select-container/SelectContainer";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./legal.styles";

const LegalScreen = () => {
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();

  const handlePrivacyPolicy = async () => {
    try {
      await openBrowserAsync("https://physiiq.com/privacy-policy");
    } catch (error) {
      console.error("Error opening privacy policy:", error);
    }
  };

  const handleTermsAndConditions = async () => {
    try {
      await openBrowserAsync("https://physiiq.com/terms-services");
    } catch (error) {
      console.error("Error opening terms and conditions:", error);
    }
  };

  return (
    <Screen screenWithDefaultHorizontalPadding>
      <PrimaryHeader title="Legal" isShowRightBtn={false} />
      
      <CustomView style={styles.container}>
        <CustomText type="title" style={styles.title}>
          Legal Information
        </CustomText>
        <CustomText type="subtext" style={styles.subtitle}>
          Review our legal documents and policies
        </CustomText>

        <CustomView style={styles.optionsContainer}>
          <SelectContainer
            onPress={handlePrivacyPolicy}
            title="Privacy Policy"
            arrowType="right"
            subtitle="Learn how we collect, use, and protect your data"
            containerStyle={styles.optionContainer}
          />
          
          <SelectContainer
            onPress={handleTermsAndConditions}
            title="Terms and Conditions"
            arrowType="right"
            subtitle="Read our terms of service and user agreement"
            containerStyle={styles.optionContainer}
          />
        </CustomView>
      </CustomView>
    </Screen>
  );
};

export default LegalScreen;

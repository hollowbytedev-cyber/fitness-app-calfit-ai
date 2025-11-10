import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { useThemedStyle } from "@/theme";
import React from "react";
import { styleProvider } from "./healthDetails.styles";
import Animated, { FadeInUp } from "react-native-reanimated";

const HealthDetails = () => {
  const styles = useThemedStyle(styleProvider);

  return (
    <Screen ignoreBottomInsets ignoreTopInsets>
      <CustomView style={styles.innerContainer}>
        <PrimaryHeader
          showBackButton
          isShowRightBtn={false}
          title="Stat Details"
        />

        <CustomScrollView style={styles.scrollContainer}>
          {/* Entire content inside a single bordered container */}
          <Animated.View
            entering={FadeInUp.duration(600)}
            style={styles.card}
          >
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.title}
            >
              Cardio Time
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                What it is:
              </CustomText>{" "}
              Time spent doing heart-pumping aerobic activity (like walking,
              running, biking).
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                Why it matters:
              </CustomText>{" "}
              Builds heart strength, stamina, and helps burn calories. Low
              cardio time means your heart isn’t getting enough regular
              exercise.
            </CustomText>

            {/* --- Exercise Minutes --- */}
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.title}
            >
              Exercise Minutes
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                What it is:
              </CustomText>{" "}
              Total time you’re physically active during the week.
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                Why it matters:
              </CustomText>{" "}
              Helps improve energy, mood, and overall health. Low minutes
              suggest you're moving less than what’s recommended for a healthy
              lifestyle.
            </CustomText>

            {/* --- Cardio Fitness --- */}
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.title}
            >
              Cardio Fitness (VO₂ Max)
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                What it is:
              </CustomText>{" "}
              A measure of how efficiently your body uses oxygen during
              exercise.
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                Why it matters:
              </CustomText>{" "}
              It reflects your endurance and heart health. Lower levels can mean
              it’s harder for your body to handle long or intense workouts.
            </CustomText>

            {/* --- HR Variability --- */}
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.title}
            >
              HR Variability (Heart Rate Variability)
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                What it is:
              </CustomText>{" "}
              The natural variations between each heartbeat.
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                Why it matters:
              </CustomText>{" "}
              It’s a key marker of how well your body recovers and handles
              stress. Normal or high HRV = better recovery and fitness. Low HRV
              = stress, fatigue, or overtraining.
            </CustomText>

            {/* --- Respiratory Rate --- */}
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.title}
            >
              Respiratory Rate
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                What it is:
              </CustomText>{" "}
              How many breaths you take per minute at rest.
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                Why it matters:
              </CustomText>{" "}
              It shows how relaxed or stressed your body is. Too high or low can
              hint at underlying health issues or poor recovery.
            </CustomText>

            {/* --- Walking HR --- */}
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.title}
            >
              Walking Heart Rate Average
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                What it is:
              </CustomText>{" "}
              Your heart rate while walking at a normal pace.
            </CustomText>
            <CustomText textColor="gray" type="medium" style={styles.desc}>
              <CustomText type="medium" textColor="default">
                Why it matters:
              </CustomText>{" "}
              If your heart is working too hard during light activity, it might
              mean low cardio fitness or the need to improve endurance.
            </CustomText>
          </Animated.View>
        </CustomScrollView>
      </CustomView>
    </Screen>
  );
};

export default HealthDetails;

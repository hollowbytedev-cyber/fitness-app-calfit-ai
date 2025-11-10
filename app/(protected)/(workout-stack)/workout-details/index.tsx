import { CollapsibleInfoCard } from "@/components/collapsible-info-card/CollapsibleInfoCard";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomView } from "@/components/custom-view/CustomView";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { ss, useThemedStyle } from "@/theme";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { styleProvider } from "./workoutDetails.styles";
import { Image } from "expo-image"; // ✅ replaced FastImage
import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const WorkoutDetails = () => {
  const styles = useThemedStyle(styleProvider);
  const {
    title,
    detailsArr,
    additionalInstructions,
    coolDownInstructions,
    abbreviations,
    media,
  } = useLocalSearchParams<{
    title: string;
    detailsArr: string;
    additionalInstructions?: string;
    coolDownInstructions: string;
    abbreviations?: string;
    media?: string;
  }>();

  function parseInstructions(instructions: string) {
    const lines = instructions
      ?.split("\n")
      ?.filter((line) => line?.trim() !== "");
    const result: { text: string; bold: string }[] = [];

    lines?.forEach((line) => {
      const trimmed = line?.trim();
      const numberMatch = trimmed?.match(/^(\d+)\.\s+(.*)/);
      const bulletMatch = trimmed?.match(/^-\s+(.*)/);

      if (numberMatch) {
        const number = numberMatch?.[1];
        const text = numberMatch?.[2]?.trim();
        result.push({ text, bold: `${number}.` });
      } else if (bulletMatch) {
        result.push({ text: `- ${bulletMatch?.[1]?.trim()}`, bold: "" });
      } else {
        result.push({ text: trimmed, bold: "" });
      }
    });

    return result;
  }

  const parseAbbreviation = abbreviations ? JSON.parse(abbreviations) : {};
  const formattedAbbreviations = Object.entries(parseAbbreviation).map(
    ([key, value]) => ({
      bold: `${key}:`,
      text: value as string,
    })
  );

  let instructionsArr = [];

  if (additionalInstructions) {
    instructionsArr.push({ text: additionalInstructions, bold: "" });
  }

  instructionsArr = [
    ...instructionsArr,
    ...(parseInstructions(detailsArr) ?? []),
  ];

  if (coolDownInstructions) {
    instructionsArr.push({
      text: coolDownInstructions,
      bold: "Cool Down:",
    });
  }

  return (
    <Screen ignoreBottomInsets ignoreTopInsets>
      <CustomView style={styles.innerContainer}>
        <PrimaryHeader showBackButton isShowRightBtn={false} title={title} />
        <CustomScrollView style={styles.scrollContainer}>
          {media && (
            <View style={{marginBottom:8}} >
              <Image
                style={{ height: ss(200) }}
                source={{ uri: media }}
                contentFit="contain"
              
              />
              <LinearGradient
                colors={["transparent", "rgba(0,0,0,0.15)"]}
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 50,
                }}
              />
            </View>
          )}
          {formattedAbbreviations && formattedAbbreviations?.length > 0 && (
            <CollapsibleInfoCard
              containerStyle={styles.cardContainer}
              title="Abbreviations"
              paragraphs={formattedAbbreviations}
            />
          )}
          <CollapsibleInfoCard
            title={title}
            paragraphs={instructionsArr}
            isDefaultOpen
          />
        </CustomScrollView>
      </CustomView>
    </Screen>
  );
};

export default WorkoutDetails;

import { useThemedStyle } from "@/theme";
import React, { useState } from "react";
import { ImageSourcePropType } from "react-native";
import { styleProvider } from "./CollapsibleCardioCard.styles";

import Animated, { Layout } from "react-native-reanimated";
import { CardioList, CardioListProps } from "../cardio-list/CardioList"; // Create cardio-list
import ExerciseCard from "../exercise-card/ExerciseCard";

interface CollapsibleCardioCardProps extends CardioListProps {
  image: ImageSourcePropType;
  title: string;
  subtitle?: string;
  exercisesArr: string[];
}

export const CollapsibleCardioCard: React.FC<CollapsibleCardioCardProps> = ({
  image,
  title,
  exercisesArr,
  initialSets,
  OnSetCompleted,
  onPressDetailsBtn,
  subtitle,
}) => {
  const styles = useThemedStyle(styleProvider);

  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  return (
    <Animated.View style={styles.dayContainer} layout={Layout.springify()}>
      <ExerciseCard
        image={image}
        title={title}
        subtitle={subtitle}
        exerciseInfoArr={exercisesArr}
        showRightIcon
        onPress={toggleSwitch}
        expanded={isEnabled}
      />

      {isEnabled && (
        <CardioList
          initialSets={initialSets}
          OnSetCompleted={OnSetCompleted}
          containerStyle={styles.container}
          onPressDetailsBtn={onPressDetailsBtn}
        />
      )}
    </Animated.View>
  );
};

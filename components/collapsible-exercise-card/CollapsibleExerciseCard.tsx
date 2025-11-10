import { useTheme, useThemedStyle } from "@/theme";
import { useMemo, useState } from "react";
import { ImageSourcePropType } from "react-native";
import { styleProvider } from "./collapsibleExerciseCard.styles";

import { shortenTimeString } from "@/constants/stringUtils";
import Animated, { FadeInDown, Layout } from "react-native-reanimated";
import ExerciseCard from "../exercise-card/ExerciseCard";
import { SetList, SetListProps } from "../set-list/SetList"; // export SetItem from SetList file
import { CustomView } from "../custom-view/CustomView";
import { CustomText } from "../custom-text/CustomText";
import { ProgressiveOverload } from "@/store/workoutPlan";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import IconButton from "../icon-button/IconButton";

interface CollapsibleExerciseCardProps extends SetListProps {
  image: ImageSourcePropType; // ✅ replaced FastImageProps["source"]
  progressiveOverloadData: ProgressiveOverload,
  title: string;
  reps: string;
  sets: string;
  rest: string;
  isSetDetailsEnabled?: boolean;
}

export const CollapsibleExerciseCard: React.FC<
  CollapsibleExerciseCardProps
> = ({
  image,
  title,
  initialSets,
  onAddSet,
  onRemoveSet,
  OnSetCompleted,
  reps,
  sets,
  rest,
  onPressDetailsBtn,
  progressiveOverloadData,
  isSetDetailsEnabled = true,
  setInputTextStyle,
  onPressDelete,
  onPressSubstitution,
  isDeleted,
  showDelete,
  showSubstitution
}) => {
    const styles = useThemedStyle(styleProvider);
    const theme = useTheme();
    const [isEnabled, setIsEnabled] = useState(false);
    const toggleSwitch = () => setIsEnabled((previousState) => !previousState);
    const { has_suggestion, last_performance, recommendations } = progressiveOverloadData ?? {};
    const exercisesInfo = useMemo(
      () => [
        `${reps ?? 0} Reps`,
        `${sets} Sets`,
        `Rest ${shortenTimeString(rest)}`,
      ],
      [reps, sets, rest]
    );

    return (
      <Animated.View style={styles.dayContainer} layout={Layout.springify()}>
        <ExerciseCard
          image={image}
          title={title}
          exerciseInfoArr={exercisesInfo}
          showRightIcon
          onPress={toggleSwitch}
          expanded={isEnabled}
        />
        {!isEnabled && !isDeleted && showDelete && <CustomView row style={{ position: "absolute", right: 10, bottom: 10 }}>
          <IconButton
            icon="trash-2"
            onPress={onPressDelete}
          />
        </CustomView>}
        {isEnabled && (!!last_performance?.display || has_suggestion) && (
          <Animated.View
            entering={FadeInDown.duration(600).springify().damping(20)}
            layout={Layout.springify()}
          >
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              colors={theme.pallet.progressiveGradient}
              style={styles.progressiveCard}
            >
              <CustomView flex>
                <CustomView
                  row
                  flex
                  centerContentVertically
                  style={styles.progressiveCardHeader}
                >
                  <Image
                    source={require("@/assets/images/chart-line-up.png")}
                    style={styles.progressiveIcon}
                  />
                  <CustomText style={styles.progressiveTitle}>
                    Progressive Overload Suggestion
                  </CustomText>
                </CustomView>

                <CustomText>
                  Last Time:{" "}
                  {has_suggestion
                    ? `${last_performance?.display}. ${recommendations?.primary?.action} ${recommendations?.alternative?.can_increase_reps
                      ? `Or ${recommendations?.alternative?.action}`
                      : ""
                    }`
                    : last_performance?.display
                      ? last_performance?.display
                      : ""}
                </CustomText>
              </CustomView>
            </LinearGradient>
          </Animated.View>
        )}


        {isEnabled && (
          <SetList
            initialSets={initialSets}
            onAddSet={onAddSet}
            onRemoveSet={onRemoveSet}
            OnSetCompleted={OnSetCompleted}
            containerStyle={styles.container}
            onPressDetailsBtn={onPressDetailsBtn}
            isSetDetailsEnabled={isSetDetailsEnabled}
            inputTextStyle={setInputTextStyle}
            onPressSubstitution={onPressSubstitution}
            showSubstitution={showSubstitution}
          />
        )}
      </Animated.View>
    );
  };

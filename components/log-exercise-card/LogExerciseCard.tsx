import React from "react";
import Animated, { FadeInUp } from "react-native-reanimated";
import { TouchableOpacity } from "react-native";
import { Card } from "../card/Card";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./logExerciseCard.styles";
import { CustomView } from "../custom-view/CustomView";
import { CustomText } from "../custom-text/CustomText";
import { SVG } from "@/assets/svg/RootSVG";
import { Pill } from "../pill/Pill";
import { format } from "date-fns";
import { CustomScrollView } from "../custom-scroll-view/CustomScrollView";
import { parseISO } from "date-fns";
import { formatInTimeZone } from "date-fns-tz"; 

interface LogExerciseCardProps {
  title: string;
  date: string;
  totalMins: string;
  pillsArr: string[];
  exercisesCount: number;
  onPress?: () => void;
  index?: number;
}

const LogExerciseCard = ({
  title,
  date,
  pillsArr,
  exercisesCount,
  onPress,
  index = 0,
}: LogExerciseCardProps) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  const formattedDate = format(date, "EEEE, MMMM d, yyyy");
  const formattedTime = format(date, "hh:mm a");

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 100).duration(500)} // ✅ works now
    >
      <Card innerContainerStyle={styles.cardContainer} removeShadow>
        <TouchableOpacity onPress={onPress}>
          <CustomText type="defaultSemiBold">{title}</CustomText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.dateContainer} onPress={onPress}>
          <CustomView row style={styles.leftContainer}>
            <SVG.LogCalander />
            <CustomText type="medium" textColor="gray" style={styles.date}>
              {formattedDate}
            </CustomText>
          </CustomView>

          <CustomView row>
            <SVG.LogCalander />
            <CustomText type="medium" textColor="gray" style={styles.date}>
              {formattedTime}
            </CustomText>
          </CustomView>
        </TouchableOpacity>

        <CustomView style={styles.row}>
          <CustomScrollView
            horizontal
            nestedScrollEnabled
            style={styles.pillsScroll}
          >
            {pillsArr?.map((item, idx) => (
              <TouchableOpacity key={idx} onPress={onPress}>
                <Pill
                  label={item}
                  textColor="gray"
                  backgroundColor={theme.pallet.lightGreen}
                  style={
                    idx % 2 === 0
                      ? styles.pillContainer
                      : styles.pillBlueContainer
                  }
                />
              </TouchableOpacity>
            ))}
          </CustomScrollView>
          <TouchableOpacity onPress={onPress}>
            <CustomText fontWeight="semibold">
              {exercisesCount} exercises
            </CustomText>
          </TouchableOpacity>
        </CustomView>
      </Card>
    </Animated.View>
  );
};

export default LogExerciseCard;

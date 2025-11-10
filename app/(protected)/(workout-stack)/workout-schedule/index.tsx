import { Exercise } from "@/api/apiFunctions";
import { Card } from "@/components/card/Card";
import { CustomFlatList } from "@/components/custom-flat-list/CustomFlatList";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { WorkoutCalendar } from "@/components/workout-schedule/WorkoutCalendar";
import { parseDuration } from "@/constants/stringUtils";
import { useWorkoutPlan } from "@/store/workoutPlan";
import { useThemedStyle } from "@/theme";
import { format, getDaysInMonth } from "date-fns";
import { useEffect, useRef, useState } from "react";
import { styleProvider } from "./workourSchedule.styles";
import { FlatList, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { screenRoutes } from "@/constants/screenRoutes";
import { formatUTCDate } from "@/utils/dateUtils";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
} from "react-native-reanimated";
import { handlePremiumFeature } from "@/utils/subscriptionCheck";

type Section = {
  duration: string;
  exercises?: string[];
  detail_instructions: string;
  abbreviations: any;
  isCompleted: boolean;
};

type Cardio = Section & {
  type: string;
};

type DayData = {
  workoutName: string;
  warmup?: Section;
  exercises?: Exercise[];
  cardio?: Cardio;
  coolDown?: Section;
};

type WorkoutData = Record<string, DayData | null>;

type WorkoutSummary = {
  workoutName: string;
  totalDuration: string;
  date: string;
};

const weekdaysMap: Record<number, string> = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};

function generateMonthlySchedule(
  data: WorkoutData,
  month: number,
  year: number
): WorkoutSummary[] {
  const result: WorkoutSummary[] = [];
  const totalDays = getDaysInMonth(new Date(year, month));

  for (let day = 1; day <= totalDays; day++) {
    const currentDate = new Date(year, month, day);
    const dayName = weekdaysMap[currentDate.getDay()];
    const dayData = data[dayName];

    if (!dayData) continue;

    let totalDuration = 0;
    totalDuration += dayData?.workoutDuration
      ? parseDuration(dayData?.workoutDuration)
      : 0;
    // totalDuration += dayData.warmup?.duration
    //   ? parseDuration(dayData.warmup.duration)
    //   : 0;
    // totalDuration +=
    //   dayData.exercises?.reduce((sum, ex) => {
    //     return sum + (ex.duration ? parseDuration(ex.duration) : 0);
    //   }, 0) || 0;
    // totalDuration += dayData.cardio?.duration
    //   ? parseDuration(dayData.cardio.duration)
    //   : 0;
    // totalDuration += dayData.coolDown?.duration
    //   ? parseDuration(dayData.coolDown.duration)
    //   : 0;

    result.push({
      workoutName: dayData.workoutName,
      totalDuration: `${totalDuration} minutes`,
      date: format(currentDate, "yyyy-MM-dd"),
    });
  }

  return result;
}

function getDatesByWeekdays(
  year: number,
  month: number,
  weekdays: string[]
): string[] {
  const result: string[] = [];
  const targetDays = weekdays.map((day) => day.toLowerCase());
  const currentDate = new Date(year, month - 1, 1);

  while (currentDate.getMonth() === month - 1) {
    const dayName = currentDate
      .toLocaleDateString("en-US", { weekday: "long" })
      .toLowerCase();
    if (targetDays.includes(dayName)) {
      result.push(format(currentDate, "yyyy-MM-dd"));
    }
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return result;
}

function WorkoutSchedule() {
  const router = useRouter();
  const styles = useThemedStyle(styleProvider);
  const { workoutPlan } = useWorkoutPlan((state) => state);
  const [workoutDaysDates, setWorkoutDaysDates] = useState<string[]>([]);
  const [monthlyWorkouts, setMonthlyWorkouts] = useState<WorkoutSummary[]>([]);
  const flatListRef = useRef<FlatList>(null);
  const visibleIndex = useSharedValue(-1);
  const [isUserScrolling, setIsUserScrolling] = useState(false);
  const hasScrolledToToday = useRef(false);

  useEffect(() => {
    if (!workoutPlan) return;

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const workoutDates = getDatesByWeekdays(
      year,
      month + 1,
      Object.keys(workoutPlan)
    );
    const monthly = generateMonthlySchedule(workoutPlan, month, year);

    setWorkoutDaysDates(workoutDates);
    setMonthlyWorkouts(monthly);

    // Scroll to today's workout if exists
    const todayStr = format(now, "yyyy-MM-dd");
    const todayIndex = monthly.findIndex((item) => item.date === todayStr);

    if (todayIndex !== -1 && !hasScrolledToToday.current) {
      setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: todayIndex,
          animated: true,
        });
        visibleIndex.value = todayIndex;
        hasScrolledToToday.current = true;
      }, 500); // wait for layout
    }
  }, [workoutPlan]);

  const navigateToStartWorkout = (selectedDate: string) => {
    handlePremiumFeature(() =>
      router.push({
        pathname: screenRoutes.START_WORKOUT,
        params: {
          selectedDate,
        },
      })
    );
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: WorkoutSummary;
    index: number;
  }) => {
    return (
      <WorkoutItem
        item={item}
        index={index}
        visibleIndex={visibleIndex}
        onPress={navigateToStartWorkout}
        styles={styles}
        isUserScrolling={isUserScrolling}
      />
    );
  };

  console.log("monthlyWorkouts", monthlyWorkouts);
  return (
    <Screen screenWithDefaultHorizontalPadding>
      <PrimaryHeader isShowRightBtn={false} />
      <CustomText type="title" style={styles.title}>
        {format(new Date(), "MMMM yyyy")}
      </CustomText>
      <CustomView style={{ marginBottom: 20 }}>
        <WorkoutCalendar
          workoutDays={workoutDaysDates}
          onPress={(date) => {
            const pressedDate = date?.dateString; // e.g., '2025-06-30'
            const index = monthlyWorkouts.findIndex(
              (item) => item.date === pressedDate
            );
            if (index !== -1) {
              flatListRef.current?.scrollToIndex({ index, animated: true });
              setIsUserScrolling(true);
            }
          }}
        />
      </CustomView>
      <CustomFlatList
        ref={flatListRef}
        data={monthlyWorkouts}
        renderItem={renderItem}
        contentContainerStyle={styles.flatlistContainer}
        keyExtractor={(item) => item.date}
        onViewableItemsChanged={({ viewableItems }) => {
          if (viewableItems.length > 0) {
            visibleIndex.value = viewableItems[0].index ?? -1;
          }
        }}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50,
        }}
        onScroll={() => {
          setTimeout(() => {
            setIsUserScrolling(false);
          }, 1000);
        }}
      />
    </Screen>
  );
}

export default WorkoutSchedule;

type WorkoutItemProps = {
  item: WorkoutSummary;
  index: number;
  visibleIndex: Animated.SharedValue<number>;
  onPress: (date: string) => void;
  styles: any;
  isUserScrolling?: boolean;
};

export const WorkoutItem = ({
  item,
  index,
  visibleIndex,
  onPress,
  styles,
  isUserScrolling,
}: WorkoutItemProps) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: withSequence(
            withTiming(visibleIndex.value === index ? 1.05 : 1, {
              duration: 250,
            }),
            withTiming(1, {
              duration: 250,
            })
          ),
        },
      ],
    };
  }, [visibleIndex.value]);

  return (
    <Pressable style={styles.itemContainer} onPress={() => onPress(item.date)}>
      <CustomText fontWeight="semibold" textColor="gray" style={styles.date}>
        {formatUTCDate(new Date(item.date), "EEEE, MMMM d").toUpperCase()}
      </CustomText>
      <Animated.View style={isUserScrolling ? animatedStyle : {}}>
        <Card>
          <CustomText fontWeight="semibold" style={styles.name}>
            {item.workoutName}
          </CustomText>
          <CustomText>{item.totalDuration}</CustomText>
        </Card>
      </Animated.View>
    </Pressable>
  );
};

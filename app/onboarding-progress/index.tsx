import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { SVG } from "@/assets/svg/RootSVG";
import { Card } from "@/components/card/Card";
import { CustomProgressBar } from "@/components/custom-progress-bar-/CustomProgressBar";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import { Screen } from "@/components/screen/Screen";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./onBoardingProgress.styles";
import { useQuery } from "@tanstack/react-query";
import { screenRoutes } from "@/constants/screenRoutes";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from "react-native-reanimated";

const fetchPlanData = async () => {
  return await new Promise((resolve) => setTimeout(resolve, 20000));
};

const progressPoints = [
  "Smart workouts tailored to your goals",
  "Calorie tracking made simple",
  "Vitamin and supplement suggestions",
  "Weekly check-ins to keep you on track",
  "Body measurements to monitor progress",
];

const OnBoardingProgress = ({ isLoading }: { isLoading: boolean }) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  const router = useRouter();

  const [progress, setProgress] = useState(0);
  const [activeSteps, setActiveSteps] = useState<number[]>([]);
  const [loadingSteps, setLoadingSteps] = useState<number[]>([]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isLoading) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) return prev;
          return prev + 1;
        });
      }, 200);
    } else {
      setProgress(100);
      clearInterval(interval);
      setTimeout(() => {
        // router.replace(screenRoutes.ONBOARDING_STATS);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    // Calculate step thresholds (first step at 10%, then equal distribution)
    const stepThresholds = [
      10, // First step at 10%
      ...Array(progressPoints.length - 1)
        .fill(0)
        .map((_, i) => 10 + (90 / (progressPoints.length - 1)) * (i + 1)),
    ];

    const newActiveSteps: number[] = [];
    const newLoadingSteps: number[] = [];

    progressPoints.forEach((_, index) => {
      const threshold = stepThresholds[index];
      const loadingThreshold = index === 0 ? 5 : threshold - 15; // Show loading 15% before the step

      if (progress >= threshold) {
        newActiveSteps.push(index);
      } else if (progress >= loadingThreshold) {
        newLoadingSteps.push(index);
      }
    });

    setActiveSteps(newActiveSteps);
    setLoadingSteps(newLoadingSteps);
  }, [progress]);

  return (
    <Screen ignoreBottomInsets screenWithDefaultHorizontalPadding>
      <CustomText
        type="title"
        style={styles.title}
        textAlignment="center"
        fontWeight="bold"
      >
        {progress}%
      </CustomText>

      <CustomText
        textAlignment="center"
        style={styles.subTitle}
        fontWeight="semibold"
      >
        Prepping your personalized fitness plan
      </CustomText>

      <CustomProgressBar
        currentProgress={progress}
        totalProgress={100}
        height={ss(8)}
        progressColor={theme.pallet.darkGreen}
      />

      <CustomText
        textAlignment="center"
        style={styles.subLine}
        textColor="gray"
      >
        Hang tight—results on the way!
      </CustomText>

      <Card>
        <CustomText fontWeight="semibold" type="secondaryDefault">
          Physiiq: Your Personal Trainer & Nutritionist in Your Pocket
        </CustomText>

        <CustomText type="medium" textColor="gray" style={styles.desc}>
          Take control of your health with Physiiq, combining AI and real
          coaches to create a plan that actually works for you.
        </CustomText>

        {progressPoints.map((point, index) => {
          if (loadingSteps.includes(index) && !activeSteps.includes(index)) {
            return <LoadingSkeletonStep key={index} delay={index * 150} />;
          }
          return (
            <AnimatedStep
              key={index}
              text={point}
              isActive={activeSteps.includes(index)}
              delay={index * 200}
            />
          );
        })}

        <CustomText type="medium" textColor="gray" style={styles.desc}>
          Thousands have already reached their goals with Physiiq. Sign up today
          and make your health journey simple and effective.
        </CustomText>
      </Card>
    </Screen>
  );
};

const LoadingSkeletonStep = ({ delay = 0 }: { delay?: number }) => {
  const opacity = useSharedValue(0.5);
  const translateX = useSharedValue(-10);

  useEffect(() => {
    setTimeout(() => {
      opacity.value = withRepeat(
        withSequence(
          withTiming(0.8, { duration: 800, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.4, { duration: 800, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
      translateX.value = withRepeat(
        withSequence(
          withTiming(5, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
          withTiming(-5, { duration: 1000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    }, delay);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          flexDirection: "row",
          alignItems: "center",
          marginBottom: ss(10),
        },
      ]}
    >
      <View
        style={{
          width: ss(14),
          height: ss(14),
          borderRadius: ss(7),
          backgroundColor: "#e1e1e1",
          marginRight: ss(6),
        }}
      />
      <View
        style={{
          width: "70%",
          height: ss(14),
          borderRadius: ss(4),
          backgroundColor: "#e1e1e1",
        }}
      />
    </Animated.View>
  );
};

type AnimatedStepProps = {
  text: string;
  isActive: boolean;
  delay?: number;
  style?: any;
};

const AnimatedStep: React.FC<AnimatedStepProps> = ({
  text,
  isActive,
  delay = 0,
  style,
}) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    if (isActive) {
      setTimeout(() => {
        opacity.value = withTiming(1, { duration: 500 });
        translateY.value = withTiming(0, { duration: 500 });
        scale.value = withTiming(1, { duration: 500 });
      }, delay);
    } else {
      opacity.value = 0;
      translateY.value = 20;
      scale.value = 0.8;
    }
  }, [isActive]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return (
    <Animated.View style={[animatedStyle, style]}>
      <CustomView
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: ss(10),
        }}
      >
        <SVG.GreenTickIcon
          height={ss(14)}
          width={ss(14)}
          style={{ marginRight: ss(6) }}
        />
        <CustomText textAlignment="center" type="medium" textColor="gray">
          {text}
        </CustomText>
      </CustomView>
    </Animated.View>
  );
};

export default OnBoardingProgress;

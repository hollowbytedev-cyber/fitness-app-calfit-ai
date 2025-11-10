import { SVG } from "@/assets/svg/RootSVG";
import { Card } from "@/components/card/Card";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import { Screen } from "@/components/screen/Screen";
import { screenRoutes } from "@/constants/screenRoutes";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { useLocalSearchParams, useRouter } from "expo-router";
import { styleProvider } from "./onboardingStats.styles";
import { formatNumber } from "@/constants/stringUtils";

type OnboardingStatsParams = {
  goal: string;
  workoutTime: string;
  workoutDays: string;
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
};

const OnboardingStats = () => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();
  const params = useLocalSearchParams<OnboardingStatsParams>();

  return (
    <Screen screenWithDefaultHorizontalPadding ignoreBottomInsets>
      <CustomScrollView style={styles.scrollContainer}>
        <CustomView centerContentHorizontaly style={styles.tickContainer}>
          <SVG.Tick />
        </CustomView>
        <CustomText
          type="subtitle"
          fontWeight="semibold"
          textAlignment="center"
          style={styles.title}
        >
          Congratulations! Your Personalized Health Plan is Ready!
        </CustomText>
        <Card>
          <CustomText fontWeight="semibold" type="secondaryDefault">
            Summary
          </CustomText>
          <CustomView style={[styles.row, styles.firstContainer]}>
            <SummaryCard
              title="Calories"
              desc={`${formatNumber(params.calories, true, true)} Per Day`}
              icon={<SVG.FireSummaryIcon />}
            />
            <SummaryCard
              title="Workout Time"
              desc={`${params.workoutTime} min`}
              icon={<SVG.ClockSummaryIcon />}
            />
          </CustomView>
          <CustomView style={styles.row}>
            <SummaryCard
              title="Workout Days"
              desc={`${params.workoutDays} Days`}
              icon={<SVG.ClockSummaryIcon />}
            />
            <SummaryCard
              title="Training Goal"
              desc={params.goal ?? ""}
              icon={<SVG.GoalSummaryIcon />}
            />
          </CustomView>
        </Card>

        <CustomText
          fontWeight="semibold"
          type="secondaryDefault"
          style={styles.additionalInformation}
        >
          Additional Information
        </CustomText>

        <Card>
          <CustomView style={[styles.row, styles.infoContainer]}>
            <AdditionalInfoItem
              title="Protein"
              desc={`${formatNumber(params.protein, true, true)}g`}
              titleColor={theme.pallet.aquaGreen}
            />
            <AdditionalInfoItem
              title="Carbs"
              desc={`${formatNumber(params.carbs, true, true)}g`}
              titleColor={theme.pallet.orange}
            />
            <AdditionalInfoItem
              title="Fat"
              desc={`${formatNumber(params.fat, true, true)}g`}
              titleColor={theme.pallet.yellow}
            />
          </CustomView>
        </Card>

        <Card innerContainerStyle={styles.supplementCard}>
          <CustomView centerContentHorizontaly>
            <SVG.PillIcon />
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.supplimentTitle}
            >
              Supplements
            </CustomText>
            <CustomText
              type="medium"
              textColor="gray"
              textAlignment="center"
              style={styles.supplimentDesc}
            >
              <CustomText type="medium" textColor="default">
                Level Up Your Routine:{" "}
              </CustomText>
              Take your performance to the next level. Explore smart supplements
              like protein, creatine, BCAAs, and beta-alanine to enhance
              strength, recovery, and endurance.
            </CustomText>
          </CustomView>
        </Card>

        <Card>
          <CustomText
            type="secondaryDefault"
            fontWeight="semibold"
            style={styles.supplimentTitle}
          >
            Tip to reach your goals
          </CustomText>
          <GoalCardItem
            title="Stay Consistent with Workouts"
            desc="Every workout gets you one step closer. Show up, stay strong, and trust the process."
            icon={<SVG.GoalSummaryIcon height={ss(24)} width={ss(24)} />}
          />
          <GoalCardItem
            title="Check In. Level Up."
            desc="Weekly check-ins help adjust your plan and keep your progress on track—don’t skip them!"
            icon={<SVG.CalanderSummaryIcon height={ss(24)} width={ss(24)} />}
          />
          <GoalCardItem
            title="Fuel With Intention"
            desc="Logging your food keeps you mindful, consistent, and in control of your results."
            icon={<SVG.FireSummaryIcon height={ss(24)} width={ss(24)} />}
          />
          <GoalCardItem
            title="Find Your Perfect Balance"
            desc="Master your macros—carbs, protein, and fats—for energy, recovery, and results."
            icon={<SVG.BalanceSummaryIcon height={ss(24)} width={ss(24)} />}
          />
        </Card>
      </CustomScrollView>

      <CustomView style={styles.bottomContainer}>
        <CustomButton
          title="Get My Plan"
          onPress={() => {
            router.replace(screenRoutes.SUBSCRIPTION);
          }}
        />
      </CustomView>
    </Screen>
  );
};

export default OnboardingStats;

const SummaryCard = ({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: React.ReactElement;
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView centerContentHorizontaly style={styles.summaryContainer}>
      {icon}
      <CustomText
        textColor="gray"
        style={styles.summaryTitle}
        textAlignment="center"
      >
        {title}
      </CustomText>
      <CustomText textAlignment="center" numberOfLines={2}>
        {desc}
      </CustomText>
    </CustomView>
  );
};

const AdditionalInfoItem = ({
  title,
  desc,
  titleColor,
}: {
  title: string;
  desc: string;
  titleColor: string;
}) => {
  const styles = useThemedStyle(styleProvider);
  return (
    <CustomView>
      <CustomText
        type="secondaryDefault"
        textAlignment="center"
        style={{ color: titleColor }}
      >
        {title}
      </CustomText>
      <CustomText textAlignment="center" style={styles.infoDesc}>
        {desc}
      </CustomText>
      <CustomText type="small" textColor="gray" textAlignment="center">
        Per Day
      </CustomText>
    </CustomView>
  );
};

const GoalCardItem = ({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: React.ReactElement;
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView style={styles.goalCardContainer} row>
      {icon}
      <CustomView style={styles.goalCardItemDescContainer}>
        <CustomText type="secondaryDefault" fontWeight="semibold">
          {title}
        </CustomText>
        <CustomText
          textColor="gray"
          type="medium"
          style={styles.supplimentDesc}
        >
          {desc}
        </CustomText>
      </CustomView>
    </CustomView>
  );
};

import { format } from "date-fns";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable } from "react-native";

// Components
import { Card } from "@/components/card/Card";
import { CircularProgress } from "@/components/circular-progress/CircularProgress";
import { CustomFlatList } from "@/components/custom-flat-list/CustomFlatList";
import { CustomSwipeableItem } from "@/components/custom-swipeable-list/CustomSwipeableItem";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import DaysCalander from "@/components/days-calander/DaysCalander";
import { Screen } from "@/components/screen/Screen";
import { WithProgress } from "@/components/with-progress/WithProgress";

// Assets & Utilities
import { FoodHistoryItem } from "@/app/(protected)/(nutrition-stack)/meal-plan";
import { SVG } from "@/assets/svg/RootSVG";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import EmptyComponent from "@/components/empty-component/EmptyComponent";
import IconButton from "@/components/icon-button/IconButton";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { screenRoutes } from "@/constants/screenRoutes";
import { formatNumber } from "@/constants/stringUtils";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { CustomWorkOutCard } from "../(workout)";
import { styleProvider } from "./nutrition.styles";
import { useNutrition } from "./useNutrition";

// Animations
import Animated, { FadeInUp, FadeInDown } from "react-native-reanimated";
import { useIsFocused } from "@react-navigation/native";

const Nutrition = () => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  const router = useRouter();
  const isFocused = useIsFocused();

  const [selectedDate, setSelectedDate] = useState(
    format(new Date(), "yyyy-MM-dd")
  );
  const [historyData, setHistoryData] = useState<any[]>([]);

  const {
    caloricDetailsData,
    achievedGoalData,
    foodHistoryData,
    foodHistoryLoading,
    deleteFoodConsumption,
  } = useNutrition(selectedDate);

  const caloricGoalData = caloricDetailsData?.data?.[0];
  const goalAchievedData = achievedGoalData?.data;

  const macrosData = [
    {
      label: "Protein",
      value: formatNumber(
        (caloricGoalData?.macronutrient_goal?.protein_intake_goal ?? 0) -
        (goalAchievedData?.total_protein_intake ?? 0)
      ),
      valueLeft: formatNumber(
        goalAchievedData?.total_protein_intake ?? 0,
        false,
        true
      ),
      totalValue: caloricGoalData?.macronutrient_goal?.protein_intake_goal ?? 0,
      arcColor: theme.pallet.aquaGreen,
    },
    {
      label: "Carbs",
      value: formatNumber(
        (caloricGoalData?.macronutrient_goal?.carbs_intake_goal ?? 0) -
        (goalAchievedData?.total_carbs_intake ?? 0)
      ),
      valueLeft: formatNumber(
        goalAchievedData?.total_carbs_intake ?? 0,
        false,
        true
      ),
      totalValue: caloricGoalData?.macronutrient_goal?.carbs_intake_goal ?? 0,
      arcColor: theme.pallet.orange,
    },
    {
      label: "Fats",
      value: formatNumber(
        (caloricGoalData?.macronutrient_goal?.fats_intake_goal ?? 0) -
        (goalAchievedData?.total_fats_intake ?? 0)
      ),
      valueLeft: formatNumber(
        goalAchievedData?.total_fats_intake ?? 0,
        false,
        true
      ),
      totalValue: caloricGoalData?.macronutrient_goal?.fats_intake_goal ?? 0,
      arcColor: theme.pallet.yellow,
    },
  ];

  useEffect(() => {
    if (foodHistoryData?.data) {
      const foodHistoryItems = Array.isArray(foodHistoryData?.data)
        ? foodHistoryData?.data?.map((item, index) => ({
          id: item._id || String(index + 1),
          name: item.description || "Unnamed Item",
          calories: item.total_meal_calories || 0,
          carbs:
            item.carbs_intake != null
              ? `${formatNumber(item.carbs_intake)}g`
              : "0g",
          fats:
            item.fats_intake != null
              ? `${formatNumber(item.fats_intake)}g`
              : "0g",
          protein:
            item.protein_intake != null
              ? `${formatNumber(item.protein_intake)}g`
              : "0g",
          createdAt: item.created_at,
          ...item,
        }))
        : [];
      setHistoryData(foodHistoryItems);
    }
  }, [foodHistoryData?.data]);

  const handlePressFoodItem = (item: FoodHistoryItem) => {
    const customFoodData = {
      mealId: item.meal_id,
      name: item.name,
      numberOfServings: item.number_of_serving,
      servingSize: item.serving_size,
      mealType: item.meals,
      totalMealCalories: item.total_meal_calories / item.number_of_serving,
      proteinIntake: item.protein_intake / item.number_of_serving,
      fatsIntake: item.fats_intake / item.number_of_serving,
      carbsIntake: item.carbs_intake / item.number_of_serving,
      fiberIntake: item.fiber_intake / item.number_of_serving,

      sugarIntake: item?.sugar / item.number_of_serving,
      saturatedFatIntake: item?.saturated_fat / item.number_of_serving,
      polyunsaturatedFatIntake:
        item?.polyunsaturated_fat / item.number_of_serving,
      transFatIntake: item?.trans_fat / item.number_of_serving,
      cholesterolIntake: item?.cholesterol / item.number_of_serving,
      sodiumIntake: item?.sodium / item.number_of_serving,
      potassiumIntake: item?.potassium / item.number_of_serving,
      vitaminAIntake: item?.vitamin_a / item.number_of_serving,
      vitaminCIntake: item?.vitamin_c / item.number_of_serving,
      calciumIntake: item?.calcium / item.number_of_serving,
      ironIntake: item?.iron / item.number_of_serving,
    };

    router.push({
      pathname: screenRoutes.ADD_MEAL,
      params: {
        brandName: item?.brand_name,
        mealId: item.meal_id,
        title: item?.name,
        mealType: item.meals,
        dateCreated: selectedDate,
        customFoodData: JSON.stringify(customFoodData),
        editMealId: item.id,
        skipApiCall: item?.meal_id?.length > 10,
      },
    });
  };

  const handleDeleteItem = async (itemId: string) => {
    try {
      setHistoryData((prev) => prev.filter((item) => item?.id !== itemId));
      await deleteFoodConsumption(itemId);
    } catch (error) {
      console.error("Error deleting food item:", error);
    }
  };

  return (
    <Screen ignoreBottomInsets ignoreTopInsets>
      <CustomView style={styles.innerContainer}>
        <PrimaryHeader
          showBackButton
          rightBtnText="Save"
          leftIcon={
            <CustomText type="title" fontWeight="bold">
              PHYSIIQ
            </CustomText>
          }
          rightIcon={
            <IconButton
              icon="bell"
              size={ss(24)}
              onPress={() =>
                router.push({
                  pathname: screenRoutes.NOTIFICATIONS,
                })
              }
            />
          }
          leftSectionStyle={styles.headerLeftSection}
        />

        {/* Fixed DaysCalendar */}
        <DaysCalander
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          containerStyle={styles.DaysCalanderContainer}
        >
          <CustomScrollView
            contentContainerStyle={styles.scrollContentContainer}
            showsVerticalScrollIndicator={false}
          >
            {/* Calories Progress + Macros */}
            <Animated.View
              entering={FadeInDown.delay(isFocused ? 100 : 0).duration(500)}
            >
              <CustomView style={styles.row}>
                <Card>
                  <CircularProgress
                    valueLeft={goalAchievedData?.total_calories_intake ?? 0}
                    totalValue={caloricGoalData?.caloric_goal ?? 0}
                    value={(
                      (caloricGoalData?.caloric_goal ?? 0) -
                      (goalAchievedData?.total_calories_intake ?? 0)
                    )?.toFixed(0)}
                    arcCount={3}
                    size={ss(131)}
                    arcColor={theme.pallet.skip}
                    bgArcColor={theme.pallet.babyBlue}
                  />
                </Card>

                <CustomView style={styles.macrosMainContainer}>
                  {macrosData.map((item, index) => (
                    <Animated.View
                      key={index}
                      entering={FadeInUp.delay(200 + index * 100).duration(400)}
                    >
                      <MacrosProgressCard {...item} />
                    </Animated.View>
                  ))}
                </CustomView>
              </CustomView>
            </Animated.View>

            {/* Log Food Button */}
            <Animated.View
              entering={FadeInUp.delay(isFocused ? 600 : 0).duration(500)}
            >
              <CustomWorkOutCard
                title="Log a Food"
                onPress={() =>
                  router.push({
                    pathname: screenRoutes.MEAL_PLAN,
                    params: { selectedDate },
                  })
                }
                containerStyle={styles.logFoodBtn}
                icon={<SVG.BowlIcon />}
              />
            </Animated.View>

            {/* Food History */}
            <Animated.View
              entering={FadeInUp.delay(isFocused ? 800 : 0).duration(500)}
            >
              <CustomText type="subtitle" fontWeight="semibold">
                Recently logged
              </CustomText>
            </Animated.View>

            <WithProgress isLoading={foodHistoryLoading} centered>
              <CustomFlatList
                data={historyData}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                  <Animated.View
                    entering={FadeInUp.delay(1000 + index * 100).duration(400)}
                  >
                    <CustomSwipeableItem
                      key={item.id}
                      onPressDelete={() => handleDeleteItem(item.id)}
                      containerStyle={styles.deleteContainer}
                    >
                      <Pressable
                        onPress={() => handlePressFoodItem(item)}
                        style={styles.nutritionCardPressable}
                      >
                        <FoodItemCard {...item} />
                      </Pressable>
                    </CustomSwipeableItem>
                  </Animated.View>
                )}
                ListEmptyComponent={() => (
                  <EmptyComponent
                    title="Nothing Here Yet!"
                    desc="Your logged food will show up once you log them."
                    titleStyle={styles.emptyTitle}
                    descTextAlignment="center"
                    containerStyle={styles.emptyContainer}
                  />
                )}
                contentContainerStyle={styles.flatListContentContainer}
                scrollEnabled={false}
                style={styles.foodHistoryList}
              />
            </WithProgress>
          </CustomScrollView>
        </DaysCalander>
      </CustomView>
    </Screen>
  );
};

// Macros Progress Card Component
const MacrosProgressCard: React.FC<{
  label: string;
  value: string | number;
  valueLeft: number;
  totalValue: number;
  arcColor: string;
}> = ({ label, value, valueLeft, totalValue, arcColor }) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);

  return (
    <Card innerContainerStyle={styles.macroProgressContainer}>
      <CircularProgress
        valueLeft={valueLeft}
        totalValue={totalValue}
        arcCount={3}
        size={ss(34)}
        isShowTitle={false}
        isShowLabel={false}
        strokeWidth={6}
        gapAngle={0}
        arcColor={arcColor}
        bgArcColor={theme.pallet.gray50}
      />
      <CustomView style={styles.progressInfo}>
        <CustomText textColor="gray">{label}</CustomText>
        <CustomText type="secondaryDefault" fontWeight="semibold">
          {/* {value} */}
          {formatNumber(valueLeft)}/{formatNumber(totalValue)}
        </CustomText>
      </CustomView>
    </Card>
  );
};

// Food Item Card Component
const FoodItemCard: React.FC<{
  name: string;
  calories: number;
  carbs: string;
  fats: string;
  protein: string;
  createdAt: string;
}> = ({ name, calories, carbs, fats, protein, createdAt }) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <Card innerContainerStyle={styles.foodItemContainer}>
      <CustomView style={styles.row}>
        <CustomText
          textColor="gray"
          style={styles.historyName}
          numberOfLines={1}
        >
          {name}
        </CustomText>
        <CustomText textColor="gray" type="medium" style={styles.time}>
          {format(createdAt, "h:mm a")}
        </CustomText>
      </CustomView>

      <CustomView row style={styles.caloriesContainer}>
        <SVG.FireIcon height={ss(16)} width={ss(12)} />
        <CustomText
          type="secondaryDefault"
          fontWeight="semibold"
          style={styles.calories}
        >
          {formatNumber(calories, true, true)} Calories
        </CustomText>
      </CustomView>

      <CustomView row style={styles.caloriesContainer}>
        <CustomText style={[styles.macros, styles.protein]} textColor="gray">
          {protein}
        </CustomText>
        <CustomText style={[styles.macros, styles.carbs]} textColor="gray">
          {carbs}
        </CustomText>
        <CustomText style={[styles.macros, styles.fats]} textColor="gray">
          {fats}
        </CustomText>
      </CustomView>
    </Card>
  );
};

export default Nutrition;

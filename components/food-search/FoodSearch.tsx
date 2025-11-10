// components/search-section/SearchSection.tsx
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardEvent,
  TouchableOpacity,
} from "react-native";

import { FoodListResponseType } from "@/app/(protected)/(nutrition-stack)/log-food";
import { CustomAnimatedView } from "@/components/anumated-view/AnimatedView";
import { CustomFlatList } from "@/components/custom-flat-list/CustomFlatList";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import IconButton from "@/components/icon-button/IconButton";
import { SearchInput } from "@/components/search-input/SearchInput";
import { screenRoutes } from "@/constants/screenRoutes";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./foodSearch.styles";

type Props = {
  query: string;
  onChangeQuery: (value: string) => void;
  debouncedQuery: string;
  foodListData: FoodListResponseType[];
  customFoodData: FoodListResponseType[];
  foodListLoading: boolean;
  foodConsumptionHistoryLoading: boolean;
  onPressItem: (item: FoodListResponseType) => void;
  selectedDate: string;
  mealType: string;
  styles: ReturnType<typeof useTheme>;
  isFocused?: boolean;
  setIsFocused?: (val: boolean) => void;
};

export const FoodSearch = ({
  query,
  onChangeQuery,
  debouncedQuery,
  foodListData,
  customFoodData,
  foodListLoading,
  foodConsumptionHistoryLoading,
  onPressItem,
  selectedDate,
  mealType,
  searchFoodData,
  isFocused,
  setIsFocused,
}: Props) => {
  const theme = useTheme();
  const router = useRouter();
  const styles = useThemedStyle(styleProvider);

  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const mergedFoodData = useMemo(
    () => [...(customFoodData || []), ...(foodListData || [])],
    [customFoodData, foodListData]
  );

  const contentContainerStyle = useMemo(
    () => ({
      paddingBottom: keyboardHeight + 20,
    }),
    [keyboardHeight]
  );

  const handleSubmitSearch = () => {
    setIsSubmitted(true);
  };

  useEffect(() => {
    const showSubscription = Keyboard.addListener(
      "keyboardDidShow",
      (e: KeyboardEvent) => {
        setKeyboardHeight(e.endCoordinates.height);
      }
    );
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const dataToRender = isSubmitted
    ? mergedFoodData
    : [...searchFoodData, ...mergedFoodData];
  console.log("dataToRender", dataToRender);
  useEffect(() => {
    if (isSubmitted && debouncedQuery == "") {
      setIsSubmitted(false);
    }
  }, [isSubmitted, debouncedQuery]);

  return (
    <>
      <SearchInput
        placeholder="Search foods..."
        value={query}
        onChangeText={(value) => {
          onChangeQuery(value);
          setIsSubmitted(false); // reset when typing
        }}
        onSubmitEditing={handleSubmitSearch}
        containerStyle={styles.search}
        onFocus={() => setIsFocused?.(true)}
        // onBlur={() => setIsFocused?.(false)}
      />

      {debouncedQuery || isFocused ? (
        <CustomFlatList
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          style={styles.flatListContainer}
          data={dataToRender}
          ListEmptyComponent={
            foodListLoading || foodConsumptionHistoryLoading ? (
              <CustomView style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
              </CustomView>
            ) : (
              <CustomView style={styles.emptyContainer}>
                <CustomText textAlignment="center">
                  {/* No results for "{debouncedQuery}" in history. Tap search to
                  query the global database. */}
                  No history results. Tap{" "}
                  <CustomText fontWeight="semibold">Search</CustomText> to check
                  the global database.
                </CustomText>
              </CustomView>
            )
          }
          ListHeaderComponent={
            <TouchableOpacity
              style={styles.listHeaderContainer}
              onPress={() =>
                router.push({
                  pathname: screenRoutes.ADD_FOOD,
                  params: {
                    selectedDate: selectedDate,
                    mealType: mealType || "",
                  },
                })
              }
            >
              <IconButton
                icon="plus"
                color={theme.pallet.primaryBtn}
                style={styles.plusIcon}
                size={ss(22)}
              />
              <CustomText
                fontWeight="semibold"
                textColor="primary"
                type="secondaryDefault"
              >
                Create a Food
              </CustomText>
            </TouchableOpacity>
          }
          renderItem={({ item, index }) => (
            <CustomAnimatedView index={index} delayPerIndex={0}>
              <TouchableOpacity
                style={styles.item}
                onPress={() => onPressItem(item)}
              >
                <CustomText fontWeight="semibold" numberOfLines={1}>
                  {item?.food_name}
                </CustomText>
                <CustomText type="small" textColor="gray" numberOfLines={1}>
                  {item?.food_description}
                </CustomText>
              </TouchableOpacity>
            </CustomAnimatedView>
          )}
          keyExtractor={(item) =>
            `${item?.food_id}-${item?.sourceType || "default"}`
          }
          contentContainerStyle={contentContainerStyle} // add extra space
        />
      ) : (
        <></>
      )}
    </>
  );
};

import { ss, useTheme, useThemedStyle } from "@/theme";
import { showErrorToast } from "@/utils/toastUtils";
import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import {
  Pressable,
  TextInput,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { CustomFlatList } from "../custom-flat-list/CustomFlatList";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./setList.styles";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { showConsoleLogs } from "@/utils/globalUtils";

export type SetItem = {
  reps: string;
  weight: string;
  isCompleted: boolean;
  invalidWeight?: boolean;
  invalidReps?: boolean;
  rest: string;
  weightPlaceholder?: string;
  repsPlaceholder?: string;
};

export type SetListProps = {
  initialSets: SetItem[];
  onAddSet?: (sets: SetItem[]) => void;
  onRemoveSet?: (sets: SetItem[]) => void;
  OnSetCompleted?: (set: SetItem, index: number) => void;
  containerStyle?: ViewStyle;
  onPressDetailsBtn: () => void;
  isSetDetailsEnabled: boolean;
};

export const SetList: React.FC<SetListProps> = memo(
  ({
    initialSets,
    onAddSet,
    onRemoveSet,
    OnSetCompleted,
    containerStyle,
    onPressDetailsBtn,
    isSetDetailsEnabled,
    inputTextStyle,
    onPressSubstitution,
    showSubstitution
  }) => {
    const theme = useTheme();
    const styles = useThemedStyle(styleProvider);
    const [sets, setSets] = useState<SetItem[]>(initialSets);

    // Use useMemo to prevent unnecessary recalculations
    // const memoizedInitialSets = useMemo(
    //   () => initialSets,
    //   [JSON.stringify(initialSets)]
    // );

    // Optimize useEffect dependency
    useEffect(() => {
      if (!initialSets?.length) return;

      setSets((prevSets) => {
        // If there was no previous state, just set directly
        if (!prevSets?.length) return initialSets;

        const merged = initialSets.map((newItem, index) => {
          const prevItem = prevSets[index];

          if (prevItem) {
            return {
              ...newItem,
              // Preserve local input values if user typed them
              reps: prevItem.reps !== "" ? prevItem.reps : newItem.reps,
              weight: prevItem.weight !== "" ? prevItem.weight : newItem.weight,
              // Always take isCompleted from the incoming prop
              isCompleted: newItem.isCompleted,
              // Preserve validation flags if any
              invalidReps: prevItem.invalidReps ?? newItem.invalidReps,
              invalidWeight: prevItem.invalidWeight ?? newItem.invalidWeight,
            };
          }

          // If a new set was added from parent, keep it as-is
          return newItem;
        });

        return merged;
      });
    }, [initialSets]);



    const handleAddSet = useCallback(() => {
      const newSet: SetItem = {
        // ...sets[0],
        isCompleted: false,
        weight: "",
        reps: "",
        rest: "",
        repsPlaceholder: sets?.[0]?.repsPlaceholder,
        weightPlaceholder: sets?.[0]?.weightPlaceholder,
      };
      const updatedSets = [...sets, newSet];
      setSets(updatedSets);
      onAddSet?.(updatedSets);
    }, [sets, onAddSet]);

    const handleToggleComplete = useCallback(
      (index: number) => {
        const item = sets[index];
        const isWeightValid = validateWeight(item.weight);
        const isRepsValid = validateReps(item.reps);

        if (!isWeightValid || !isRepsValid) {
          showErrorToast(
            "Please add valid weight and reps before completing the set."
          );
          const updated = sets.map((s, i) =>
            i === index
              ? {
                ...s,
                invalidWeight: !isWeightValid,
                invalidReps: !isRepsValid,
              }
              : s
          );

          setSets(updated);
          return;
        }

        const newCompletedState = !item.isCompleted;

        const updated = sets.map((s, i) =>
          i === index
            ? {
              ...s,
              isCompleted: newCompletedState,
              invalidWeight: false,
              invalidReps: false,
            }
            : s
        );

        setSets(updated);
        showConsoleLogs("THE SETS WE ARE", updated)
        // Always trigger callback with new isCompleted state
        OnSetCompleted?.({ ...item, isCompleted: newCompletedState }, index);
      },
      [sets, OnSetCompleted]
    );

    const handleRemoveLast = useCallback(() => {
      if (sets?.length <= 1) return;
      const updated = sets.slice(0, -1);
      setSets(updated);
      onRemoveSet?.(updated);
    }, [sets, onRemoveSet]);

    const handleInputChange = useCallback(
      (field: keyof SetItem, value: string, index: number) => {
        const updated = sets.map((s, i) =>
          i === index
            ? {
              ...s,
              [field]: value,
              ...(field === "weight" && { invalidWeight: false }),
              ...(field === "reps" && { invalidReps: false }),
            }
            : s
        );
        setSets(updated);
        // No external callback on input change
      },
      [sets]
    );

    // Memoize the renderItem function
    const renderItem = useCallback(
      ({ item, index }: { item: SetItem; index: number }) => (
        <SetListItem
          item={item}
          index={index}
          styles={styles}
          inputTextStyle={inputTextStyle}
          onInputChange={(field, value) =>
            handleInputChange(field, value, index)
          }
          onToggleComplete={() => handleToggleComplete(index)}
        />
      ),
      [styles, handleInputChange, handleToggleComplete]
    );
    // Extract validation functions
    const validateWeight = (weight: string) => {
      return (
        weight !== null &&
        weight !== undefined &&
        weight !== "" &&
        !isNaN(Number(weight)) &&
        Number(weight) >= 0
      );
    };

    const validateReps = (reps: string) => {
      return !!reps && !isNaN(Number(reps)) && Number(reps) > 0;
    };
    console.log("sets calling----->");
    return (
      <CustomView style={[styles.container, containerStyle]}>
        <CustomView style={styles.headerRow}>
          <CustomText style={[styles.header, styles.headerSet]} fontWeight="semibold">
            Set
          </CustomText>
          <CustomText style={[styles.header, styles.headerReps]} fontWeight="semibold">
            Reps
          </CustomText>
          <CustomText
            style={[styles.header, styles.headerWeight]}
            fontWeight="semibold"
          >
            Weight
          </CustomText>
        </CustomView>

        <CustomFlatList
          data={sets}
          keyExtractor={(_, index) => `set-${index}`}
          renderItem={renderItem}
          scrollEnabled={false}
          extraData={sets} // Only re-render when sets change
        />

        <CustomView style={[styles.footerRow]}>
          <TouchableOpacity onPress={handleAddSet} style={styles.addSet}>
            <IconButton
              icon="plus"
              style={[styles.plusIcon, { marginBottom: !showSubstitution ? 2 : 0 }]}
              pointerEvents="none"
              size={ss(showSubstitution ? 12 : 16)}
            />
            <CustomText style={{ fontSize: showSubstitution ? 10 : 16 }} type="secondaryDefault" fontWeight="semibold">
              Add Set
            </CustomText>

          </TouchableOpacity>
          {showSubstitution && <TouchableOpacity onPress={onPressSubstitution} style={styles.addSet}>
            <IconButton
              icon="repeat"
              style={styles.plusIcon}
              pointerEvents="none"
              size={ss(12)}
            />
            <CustomText style={{ fontSize: 10 }} type="secondaryDefault" fontWeight="semibold" numberOfLines={1}>
              Substitutions
            </CustomText>

          </TouchableOpacity>}
          <TouchableOpacity onPress={onPressDetailsBtn} style={styles.addSet}>
            <IconButton
              icon="info"
              style={[styles.plusIcon, { marginBottom: !showSubstitution ? 2 : 0 }]}
              pointerEvents="none"
              size={ss(showSubstitution ? 12 : 16)}
            />
            <CustomText style={{ fontSize: showSubstitution ? 10 : 16 }} type="secondaryDefault" fontWeight="semibold">
              See Details
            </CustomText>

          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleRemoveLast}
            style={styles.deleteIcon}
            disabled={sets?.length < 2}
          >
            <IconButton
              icon="trash-2"
              size={ss(20)}
              pointerEvents="none"
              color={
                sets?.length < 2
                  ? theme.pallet.gray200
                  : theme.pallet.secondaryBackground
              }
            />
          </TouchableOpacity>
        </CustomView>
      </CustomView>
    );
  },
  (prevProps, nextProps) => {
    // Custom comparison function for memo
    return (
      JSON.stringify(prevProps.initialSets) ===
      JSON.stringify(nextProps.initialSets)
    );
  }
);

// Extract list item component to prevent unnecessary re-renders
const SetListItem = memo(
  ({
    item,
    index,
    styles,
    onInputChange,
    onToggleComplete,
    inputTextStyle,
  }: {
    item: SetItem;
    index: number;
    styles: any;
    onInputChange: (field: keyof SetItem, value: string) => void;
    onToggleComplete: () => void;
  }) => {
    return (
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={styles.animationContainer}
      >
        <CustomView style={styles.row}>
          <CustomText style={styles.setNumber}>{index + 1}.</CustomText>

          <CustomView
            style={[
              styles.inputBox,
              item.isCompleted && styles.inputCompleted,
              item.invalidReps && styles.invalidInputBox,
            ]}
          >
            <TextInput
              placeholder={!!item?.repsPlaceholder ? item?.repsPlaceholder : '10-15'}
              style={[
                styles.inputText, { ...inputTextStyle },
                item.isCompleted && styles.inputTextCompleted,
              ]}
              value={item?.reps?.toString()}
              onChangeText={(text) => onInputChange("reps", text)}
              keyboardType="numeric"
              editable={!item.isCompleted}
              placeholderTextColor="gray"
              numberOfLines={1}
            />
          </CustomView>

          <CustomView
            style={[
              styles.inputBox,
              item.isCompleted && styles.inputCompleted,
              item.invalidWeight && styles.invalidInputBox,
            ]}
          >
            <TextInput
              placeholder={item?.weightPlaceholder}
              style={[
                styles.inputText, { ...inputTextStyle },
                item.isCompleted && styles.inputTextCompleted,
              ]}
              value={item?.weight?.toString() ?? ""}
              onChangeText={(text) => onInputChange("weight", text)}
              keyboardType="numeric"
              editable={!item.isCompleted}
              placeholderTextColor="gray"
              numberOfLines={1}
            />
          </CustomView>

          <Pressable
            onPress={onToggleComplete}
            style={[
              styles.checkbox,
              item.isCompleted
                ? styles.checkboxSelected
                : styles.checkboxUnselected,
            ]}
          >
            {item.isCompleted && (
              <CustomText style={styles.checkmark}>✓</CustomText>
            )}
          </Pressable>
        </CustomView>
      </Animated.View>
    );
  }
);

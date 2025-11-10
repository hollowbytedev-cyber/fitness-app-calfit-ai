import { ss, useThemedStyle } from "@/theme";
import { showErrorToast } from "@/utils/toastUtils";
import React, { memo, useCallback, useEffect, useState } from "react";
import {
  Pressable,
  TextInput,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./cardioList.styles";
import IconButton from "../icon-button/IconButton";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

export type CardioSetItem = {
  duration: string;
  isCompleted: boolean;
  invalidDuration?: boolean;
};

export type CardioListProps = {
  initialSets: CardioSetItem[];
  OnSetCompleted?: (set: CardioSetItem, index: number) => void;
  containerStyle?: ViewStyle;
  onPressDetailsBtn: () => void;
};

export const CardioList: React.FC<CardioListProps> = memo(
  ({ initialSets, OnSetCompleted, containerStyle, onPressDetailsBtn }) => {
    const styles = useThemedStyle(styleProvider);
    const [setItem, setSetItem] = useState<CardioSetItem>(
      initialSets?.[0] || { duration: "", isCompleted: false }
    );

    useEffect(() => {
      if (initialSets?.length > 0) {
        setSetItem(initialSets[0]);
      }
    }, [initialSets]);

    const handleInputChange = useCallback((value: string) => {
      setSetItem((prev) => ({
        ...prev,
        duration: value,
        invalidDuration: false,
      }));
    }, []);

    const handleToggleComplete = useCallback(() => {
      const isValid = !!setItem.duration?.trim();

      if (!isValid) {
        showErrorToast("Please enter a valid duration.");
        setSetItem((prev) => ({ ...prev, invalidDuration: true }));
        return;
      }

      const updated = {
        ...setItem,
        isCompleted: !setItem.isCompleted,
        invalidDuration: false,
      };
      setSetItem(updated);
      OnSetCompleted?.(updated, 0);
    }, [setItem, OnSetCompleted]);

    return (
      <Animated.View
        // style={styles.timeSlot}
        entering={FadeIn}
        exiting={FadeOut}
      >
        <CustomView style={[styles.container, containerStyle]}>
          <CustomView style={styles.headerRow}>
            <CustomText style={styles.header} fontWeight="semibold">
              Set
            </CustomText>
            <CustomText style={styles.duration} fontWeight="semibold">
              Duration
            </CustomText>
          </CustomView>

          <CardioListItem
            item={setItem}
            index={0}
            onInputChange={handleInputChange}
            onToggleComplete={handleToggleComplete}
          />

          <TouchableOpacity onPress={onPressDetailsBtn} style={styles.addSet}>
            <CustomText type="secondaryDefault" fontWeight="semibold">
              See Details
            </CustomText>
            <IconButton
              icon="info"
              style={styles.plusIcon}
              pointerEvents="none"
              size={ss(16)}
            />
          </TouchableOpacity>
        </CustomView>
      </Animated.View>
    );
  }
);

const CardioListItem = memo(
  ({
    item,
    index,
    onInputChange,
    onToggleComplete,
  }: {
    item: CardioSetItem;
    index: number;
    onInputChange: (value: string) => void;
    onToggleComplete: () => void;
  }) => {
    const styles = useThemedStyle(styleProvider);

    return (
      <CustomView style={styles.row}>
        <CustomText style={styles.setNumber}>{index + 1}.</CustomText>

        <CustomView
          style={[
            styles.inputBox,
            item.isCompleted && styles.inputCompleted,
            item.invalidDuration && styles.invalidInputBox,
          ]}
        >
          <TextInput
            style={[
              styles.inputText,
              item.isCompleted && styles.inputTextCompleted,
            ]}
            value={item.duration}
            onChangeText={onInputChange}
            editable={!item.isCompleted}
            placeholder="e.g. 10 mins"
            placeholderTextColor="gray"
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
    );
  }
);

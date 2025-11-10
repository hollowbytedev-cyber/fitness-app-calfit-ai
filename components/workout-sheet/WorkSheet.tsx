import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { TextStyle, View, ViewStyle } from "react-native";
import { BottomSheetBackdrop, BottomSheetModal } from "@gorhom/bottom-sheet";

import { useThemedStyle } from "@/theme";
import { CustomText } from "../custom-text/CustomText";
import SelectContainer from "../select-container/SelectContainer";
import { styleProvider } from "./workSheet.styles";
import { MultiSelectQuestion } from "../multi-selection-question/MultiSelectQuestion";
import { mapBooleanOptions } from "@/utils/mapUtils";
import { AnswerOption } from "../single-select-question/SingleSelectQuestion";
import { DropdownItem } from "../bottom-sheet-dropdown/BottomSheetDropdown";
import { WorkoutCounter } from "../workout-counter/WorkoutCounter";
import CustomButton from "../custom-button/CustomButton";
import { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";

interface WorkSheetProps {
  label?: string;
  containerStyle?: ViewStyle;
  onWorkoutDaysSelected: (selectedDays: string[]) => void;
  workoutDaysOptions: DropdownItem[];
  selectedWorkoutDays: string[];

  // onCountChange?: (newCount: number) => void;
  // currentCount?: number;
  rightLabel?: string;
  rightLabelStyle?: TextStyle;
}

export const WorkSheet: React.FC<WorkSheetProps> = ({
  label = "Custom Workout",
  containerStyle,
  onWorkoutDaysSelected,
  workoutDaysOptions,
  selectedWorkoutDays,

  // onCountChange,
  // currentCount = 0,
  rightLabel,
  rightLabelStyle,
}) => {
  const styles = useThemedStyle(styleProvider);

  const sheetRef = useRef<BottomSheetModal>(null);
  const [isSheetVisible, setIsSheetVisible] = useState(false);

  const snapPoints = useMemo(() => ["55%"], []);

  const handleOpenSheet = useCallback(() => {
    setIsSheetVisible(true);
  }, []);

  const handleCloseSheet = useCallback(() => {
    setIsSheetVisible(false);
  }, []);

  const handleSheetChange = useCallback(
    (index: number) => {
      // Called when user swipes down or interacts with bottom sheet
      if (index === -1) {
        handleCloseSheet();
      }
    },
    [handleCloseSheet]
  );

  useEffect(() => {
    if (isSheetVisible) {
      sheetRef.current?.present();
    } else {
      sheetRef.current?.dismiss();
    }
  }, [isSheetVisible]);

  const onClose = () => {
    sheetRef.current?.dismiss();
  };

  const renderBackdrop = useCallback(
    (props: BottomSheetDefaultBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  return (
    <View>
      <SelectContainer
        title={label}
        onPress={handleOpenSheet}
        arrowType="right"
        containerStyle={containerStyle}
        rightLabel={rightLabel}
        rightLabelStyle={rightLabelStyle}
      />

      <BottomSheetModal
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
        onChange={handleSheetChange}
        enableDynamicSizing={false}
        backdropComponent={renderBackdrop}
      >
        <View style={styles.container}>
          <CustomText textAlignment="center">{label}</CustomText>
          <CustomText type="title" style={styles.title}>
            Choose Your Preferred Workout Days
          </CustomText>
          <MultiSelectQuestion
            data={mapBooleanOptions(workoutDaysOptions) ?? []}
            selectedOptions={selectedWorkoutDays ?? []}
            onSelectionChange={(items) => {
              onWorkoutDaysSelected(items.map((i) => i.key));
            }}
          />

          {/* <CustomText type="title" style={styles.title}>
            How many workout you preferred to do
          </CustomText> */}
          {/* <WorkoutCounter
            count={
              typeof currentCount === "string"
                ? parseInt(currentCount)
                : currentCount
            }
            onChange={onCountChange}
            max={7}
          /> */}

          <CustomButton
            title="Confirm"
            onPress={onClose}
            containerStyle={styles.confirmBtn}
          />
        </View>
      </BottomSheetModal>
    </View>
  );
};

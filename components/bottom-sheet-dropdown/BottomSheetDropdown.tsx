import { useThemedStyle } from "@/theme";
import {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ListRenderItem,
  StyleProp,
  TextStyle,
  View,
  ViewStyle,
  Keyboard,
} from "react-native";
import { CustomAnimatedView } from "../anumated-view/AnimatedView";
import { CustomText } from "../custom-text/CustomText";
import GradientSelectItem from "../gradient-select-item/GradientSelectItem";
import SelectContainer from "../select-container/SelectContainer";
import { styleProvider } from "./bottomSheetDropdown.styles";

export type DropdownItem = {
  label: string;
  rightText?: string;
  value: string | number;
  icon?: React.ReactNode;
  disabled?: boolean;
};

export type DropdownProps = {
  items: DropdownItem[];
  selectedValues?: (string | number)[] | string | number | null;
  onSelect: (selected: (string | number)[] | string | number | null) => void;
  multiSelect?: boolean;
  title?: string;
  placeholder?: string;
  searchable?: boolean;

  titleStyle?: StyleProp<TextStyle>;
  emptyListComponent?: React.ReactElement;
  snapPoints?: (string | number)[];
  backdropOpacity?: number;
  closeOnSelect?: boolean;
  buttonTitle?: string;
  containerStyle?: ViewStyle;
  arrowType?: "bottom" | "right";
  label?: string;
  leftTitleStyle?: TextStyle;
  rightLabelStyle?: TextStyle;
};

export type DropdownRef = {
  open: () => void;
  close: () => void;
};

export const BottomSheetDropdown = forwardRef<DropdownRef, DropdownProps>(
  (
    {
      items,
      selectedValues,
      onSelect,
      multiSelect = false,
      title = "Select",
      placeholder = "Select an option",
      searchable = false,
      titleStyle,
      emptyListComponent = <CustomText>No items found</CustomText>,
      snapPoints = ["50%", "100%"],
      backdropOpacity = 0.5,
      closeOnSelect = true,
      buttonTitle = "Select",
      containerStyle,
      arrowType = "bottom",
      label,
      leftTitleStyle,
      rightLabelStyle,
    },
    ref
  ) => {
    const styles = useThemedStyle(styleProvider);
    const bottomSheetModalRef = useRef<BottomSheetModal>(null);
    const [searchQuery, setSearchQuery] = useState("");

    // Convert single value to array for unified handling
    const selectedValuesArray = useMemo(() => {
      if (selectedValues === null || selectedValues === undefined) return [];
      return Array.isArray(selectedValues) ? selectedValues : [selectedValues];
    }, [selectedValues]);

    // Filter items based on search query
    const filteredItems = useMemo(() => {
      if (!searchQuery) return items;
      return items.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }, [items, searchQuery]);

    // Open and close methods
    const open = useCallback(() => {
      Keyboard.dismiss();
      bottomSheetModalRef.current?.present();
    }, []);

    const close = useCallback(() => {
      bottomSheetModalRef.current?.dismiss();
    }, []);

    // Expose methods via ref
    useImperativeHandle(
      ref,
      () => ({
        open,
        close,
      }),
      [open, close]
    );

    // Handle item selection
    const handleSelect = useCallback(
      (item: DropdownItem) => {
        if (item.disabled) return;

        let newSelected: (string | number)[] | string | number | null;

        if (multiSelect) {
          const alreadySelected = selectedValuesArray.includes(item.value);
          newSelected = alreadySelected
            ? selectedValuesArray.filter((val) => val !== item.value)
            : [...selectedValuesArray, item.value];
        } else {
          newSelected = item.value;
          if (closeOnSelect) close();
        }

        onSelect(newSelected);
      },
      [multiSelect, selectedValuesArray, onSelect, closeOnSelect, close]
    );

    // Check if item is selected
    const isSelected = useCallback(
      (value: string | number) => selectedValuesArray.includes(value),
      [selectedValuesArray]
    );

    // Default render item
    const defaultRenderItem: ListRenderItem<DropdownItem> = useCallback(
      ({ item, index }) => (
        <CustomAnimatedView index={index}>
          <GradientSelectItem
            isSelected={isSelected(item.value)}
            label={item.label}
            onPress={() => handleSelect(item)}
            disabled={item.disabled}
            containerStyle={{ marginBottom: 10 }}
            rightText={item.rightText}
          />
        </CustomAnimatedView>
      ),
      [isSelected, handleSelect]
    );

    // Get display text for selected items
    const getSelectedText = useCallback(() => {
      if (selectedValuesArray.length === 0) {
        return placeholder;
      }

      if (multiSelect) {
        return items
          .filter((item) => selectedValuesArray.includes(item.value))
          .map((item) => item.label)
          .join(", ");
      }

      const selectedItem = items.find(
        (item) => item.value === selectedValuesArray[0]
      );
      return selectedItem ? selectedItem.label : placeholder;
    }, [selectedValuesArray, items, placeholder, multiSelect]);

    // Render backdrop
    const renderBackdrop = useCallback(
      (props: BottomSheetDefaultBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={backdropOpacity}
        />
      ),
      [backdropOpacity]
    );

    return (
      <>
        {label && (
          <CustomText type="medium" style={styles.label}>
            {label}
          </CustomText>
        )}
        {/* Trigger */}
        <SelectContainer
          title={arrowType === "bottom" ? getSelectedText() : buttonTitle}
          onPress={open}
          arrowType={arrowType}
          rightLabel={getSelectedText()}
          titleStyle={[styles.leftTitle, leftTitleStyle]}
          containerStyle={containerStyle}
          rightLabelStyle={rightLabelStyle}
        />

        {/* Bottom Sheet Modal */}
        <BottomSheetModal
          snapPoints={snapPoints}
          index={0}
          ref={bottomSheetModalRef}
          backdropComponent={renderBackdrop}
          enableDismissOnClose
          enableDynamicSizing={false}
        >
          <BottomSheetScrollView style={styles.sheetContainer}>
            <CustomText style={[styles.title, titleStyle]}>{title}</CustomText>

            {searchable && (
              <View style={styles.searchContainer}>
                {/* Search input would go here */}
              </View>
            )}

            <BottomSheetFlatList
              data={filteredItems}
              keyExtractor={(item) => String(item.value)}
              renderItem={defaultRenderItem}
              ListEmptyComponent={emptyListComponent}
              contentContainerStyle={styles.listContent}
            />
          </BottomSheetScrollView>
        </BottomSheetModal>
      </>
    );
  }
);

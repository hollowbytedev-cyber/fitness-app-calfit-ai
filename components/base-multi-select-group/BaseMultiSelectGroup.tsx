import { useThemedStyle } from "@/theme";
import { filterKeyedArray } from "@/utils/arrayUtils";
import React, { useState } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { AnswerOption } from "../single-select-question/SingleSelectQuestion";
import {
  BaseMultiSelectGroupItem,
  BaseMultiSelectGroupItemProps,
} from "./BaseMultiSelectGroupItem";
import { styleProvider } from "./baseMultiSelectGroup.styles";
import { CustomView } from "../custom-view/CustomView";

export interface BaseMultiSelectGroupProps {
  containerStyle?: StyleProp<ViewStyle>;
  onSelectionChange?: (selection: AnswerOption[]) => void;
  selectedOptions?: string[];
  data: AnswerOption[];
  renderItem: BaseMultiSelectGroupItemProps["renderItem"];
  ItemSeparatorComponent?: React.ReactElement;
  numberOfColumns?: number; // new prop
}

export const BaseMultiSelectGroup: React.FC<BaseMultiSelectGroupProps> = ({
  containerStyle,
  onSelectionChange,
  selectedOptions,
  data,
  renderItem,
  ItemSeparatorComponent,
}) => {
  const styles = useThemedStyle(styleProvider);
  const [localSelectedOptions, setLocalSelectedOptions] = useState<string[]>();
  const selection = selectedOptions ?? localSelectedOptions ?? [];

  const onSelectionChanged = (toggledKey: string) => {
    const newSelection = selection.includes(toggledKey)
      ? selection.filter((key) => key !== toggledKey)
      : [...selection, toggledKey];

    setLocalSelectedOptions(newSelection);
    onSelectionChange?.(filterKeyedArray(data, newSelection));
  };

  const groupedItems: JSX.Element[] = [];

  let i = 0;
  while (i < data.length) {
    const current = data[i];
    const columns = current.numberOfColumns ?? 1;
    const rowItems = data.slice(i, i + columns);

    if (columns > 1) {
      groupedItems.push(
        <View key={`row-${i}`} style={styles.row}>
          {rowItems.map((option) => (
            <View key={option.key} style={[styles.flex, { flex: 1 / columns }]}>
              <BaseMultiSelectGroupItem
                renderItem={renderItem}
                currentOption={option}
                selectedKeys={selection}
                onSelectionChange={() => onSelectionChanged(option.key)}
              />
            </View>
          ))}
        </View>
      );
    } else {
      groupedItems.push(
        <BaseMultiSelectGroupItem
          key={current.key}
          renderItem={renderItem}
          currentOption={current}
          selectedKeys={selection}
          onSelectionChange={() => onSelectionChanged(current.key)}
        />
      );
    }

    if (i + columns < data.length && ItemSeparatorComponent) {
      groupedItems.push(
        React.cloneElement(ItemSeparatorComponent, {
          key: `sep-${i}`,
        })
      );
    }

    i += columns;
  }

  return (
    <CustomView style={[styles.container, containerStyle]}>
      {groupedItems}
    </CustomView>
  );
};

import { useThemedStyle } from "@/theme";
import React, { ReactElement, useState } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { styleProvider } from "./baseRadioGroup.styles";

interface RenderItemInfo<T> {
  item: T;
  index: number;
  checked: boolean;
  onItemSelectionChange: (checked: boolean) => void;
}

interface BaseRadioGroupProps<
  T extends { key: string; numberOfColumns?: number }
> {
  containerStyle?: StyleProp<ViewStyle>;
  onSelectionChange?: (item: T, index: number) => void;
  selection?: string;
  data: T[];
  renderItem: (info: RenderItemInfo<T>) => React.ReactElement;
  ItemSeparatorComponent?: ReactElement;
  numberOfColumns?: number; // Global fallback
}

export function BaseRadioGroup<
  T extends { key: string; numberOfColumns?: number }
>({
  containerStyle,
  onSelectionChange,
  selection,
  data,
  renderItem,
  ItemSeparatorComponent,
  numberOfColumns: globalNumberOfColumns = 1,
}: BaseRadioGroupProps<T>) {
  const styles = useThemedStyle(styleProvider);
  const [localSelection, setLocalSelection] = useState<string>();
  const currSelection = selection ?? localSelection;

  const renderFlatListItem = (item: T, index: number) => {
    const isCurrItemChecked = currSelection === item.key;

    const onItemSelectionChange = (isChecked: boolean) => {
      if (!isCurrItemChecked && isChecked) {
        setLocalSelection(item.key);
        onSelectionChange?.(item, index);
      }
    };

    return renderItem({
      item,
      index,
      checked: isCurrItemChecked,
      onItemSelectionChange,
    });
  };

  const groupedItems: JSX.Element[] = [];
  let i = 0;

  while (i < data.length) {
    const currentItem = data[i];
    const columns = currentItem.numberOfColumns ?? globalNumberOfColumns;
    const rowItems = data.slice(i, i + columns);

    if (columns > 1) {
      groupedItems.push(
        <View key={`row-${i}`} style={styles.row}>
          {rowItems.map((item, index) => (
            <View key={item.key} style={[styles.flex, { flex: 1 / columns }]}>
              {renderFlatListItem(item, i + index)}
            </View>
          ))}
        </View>
      );
    } else {
      groupedItems.push(
        <View key={currentItem.key}>{renderFlatListItem(currentItem, i)}</View>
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

  return <View style={[styles.container, containerStyle]}>{groupedItems}</View>;
}

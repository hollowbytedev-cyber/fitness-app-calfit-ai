import { ss } from "@/theme";
import React, { useMemo } from "react";
import { FlatListProps, View } from "react-native";
import { CustomFlatList } from "./CustomFlatList";

export interface CustomFlatListProps<T>
  extends Omit<FlatListProps<T>, "refreshControl"> {}

export function TwoRowViwellFlatList<T>({
  data,
  renderItem,
  ...props
}: CustomFlatListProps<T>) {
  const { firstRowData, secondRowData } = useMemo(() => {
    const firstRowData: T[] = [];
    const secondRowData: T[] = [];
    if (data) {
      for (let count = 0; count < data?.length; count++) {
        if (count % 2 == 0) {
          firstRowData.push(data[count]);
        } else {
          secondRowData.push(data[count]);
        }
      }
    }

    return { firstRowData, secondRowData };
  }, [data]);

  return (
    <CustomFlatList
      data={firstRowData}
      horizontal={true}
      {...props}
      renderItem={(item) => {
        const { index } = item;
        let secondItem;

        if (index < secondRowData.length) {
          const secondItemData = secondRowData[index];
          secondItem = { ...item };
          secondItem.item = secondItemData;
          secondItem.index = firstRowData.length + index;
        }

        return (
          <View>
            {renderItem?.(item)}
            <View style={{ marginTop: ss(15) }}>
              {secondItem && renderItem?.(secondItem)}
            </View>
          </View>
        );
      }}
    />
  );
}

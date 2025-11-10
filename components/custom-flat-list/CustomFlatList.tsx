import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  forwardRef,
  ForwardedRef,
} from "react";
import { FlatList, FlatListProps, View, ViewToken } from "react-native";
import { CustomRefreshControl } from "../custom-refresh-control/CustomRefreshControl";

export interface CustomFlatListProps<T>
  extends Omit<FlatListProps<T>, "refreshControl"> {
  ColumnSeparator?: React.FC;
  LeftSpaceComponent?: React.FC;
  RightSpaceComponent?: React.FC;
}

const CustomFlatListInner = <T,>(
  {
    ColumnSeparator,
    renderItem,
    showsVerticalScrollIndicator = false,
    showsHorizontalScrollIndicator = false,
    onEndReachedThreshold = 0.5,
    LeftSpaceComponent,
    RightSpaceComponent,
    data,
    refreshing,
    onRefresh,
    contentContainerStyle,
    initialScrollIndex = 0,
    scrollEnabled: propScrollEnabled = true,
    onViewableItemsChanged: propOnViewableItemsChanged,
    viewabilityConfig: propViewabilityConfig,
    ...props
  }: CustomFlatListProps<T>,
  ref: ForwardedRef<FlatList<T>>
) => {
  const flatListRef = useRef<FlatList<T> | null>(null);
  const numColumns = props.numColumns ?? 1;

  const [viewableItemsCount, setViewableItemsCount] = useState<number>(-1);

  const _columnSeparator = ColumnSeparator ? <ColumnSeparator /> : null;
  const _leftSpace = LeftSpaceComponent ? <LeftSpaceComponent /> : null;
  const _rightSpace = RightSpaceComponent ? <RightSpaceComponent /> : null;

  const refreshControlProps = onRefresh
    ? {
        refreshControl: (
          <CustomRefreshControl
            onRefresh={onRefresh}
            refreshing={!!refreshing}
          />
        ),
      }
    : {};

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: Array<ViewToken> }) => {
      setViewableItemsCount(viewableItems.length);
    },
    []
  );

  useEffect(() => {
    if (initialScrollIndex != null && initialScrollIndex > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          animated: true,
          index: initialScrollIndex,
        });
      }, 600);
    }
  }, [initialScrollIndex]);

  return (
    <FlatList
      {...props}
      {...refreshControlProps}
      contentContainerStyle={[
        contentContainerStyle,
        !data?.length && { flex: 1, height: "100%" },
      ]}
      onEndReachedThreshold={onEndReachedThreshold}
      showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      ref={(flatListInstance) => {
        flatListRef.current = flatListInstance;
        if (typeof ref === "function") {
          ref(flatListInstance);
        } else if (ref) {
          ref.current = flatListInstance;
        }
      }}
      data={data}
      scrollEnabled={propScrollEnabled}
      initialScrollIndex={initialScrollIndex}
      onScrollToIndexFailed={() => {
        flatListRef.current?.scrollToOffset({
          offset: 0,
          animated: true,
        });
      }}
      viewabilityConfig={propViewabilityConfig}
      onViewableItemsChanged={
        propOnViewableItemsChanged || onViewableItemsChanged
      }
      renderItem={(item) => {
        const { index } = item;
        return (
          <View style={{ flexDirection: "row" }}>
            {index % numColumns === 0 && _leftSpace}
            {renderItem?.(item)}
            {(index + 1) % numColumns !== 0 && _columnSeparator}
            {(index + 1) % numColumns === 0 && _rightSpace}
          </View>
        );
      }}
    />
  );
};

// 👇 Export with forwardRef
export const CustomFlatList = forwardRef(CustomFlatListInner) as <T>(
  props: CustomFlatListProps<T> & { ref?: ForwardedRef<FlatList<T>> }
) => React.ReactElement;

import React, { forwardRef, PropsWithChildren, MutableRefObject } from "react";
import {
  ScrollView,
  ScrollViewProps,
  View,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { CustomRefreshControl } from "../custom-refresh-control/CustomRefreshControl";

interface CustomScrollViewProps
  extends Omit<ScrollViewProps, "refreshControl"> {
  isRefreshing?: boolean;
  onRefresh?: () => void;
  scrollYRef?: MutableRefObject<number>; // Proper typing for ref
}

export const CustomScrollView = forwardRef<
  ScrollView,
  PropsWithChildren<CustomScrollViewProps>
>(
  (
    {
      children,
      showsHorizontalScrollIndicator = false,
      showsVerticalScrollIndicator = false,
      onRefresh,
      isRefreshing,
      style,
      scrollYRef,
      ...props
    },
    scrollRef
  ) => {
    const refreshControl = onRefresh && (
      <CustomRefreshControl refreshing={!!isRefreshing} onRefresh={onRefresh} />
    );

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (scrollYRef) {
        const yOffset = event?.nativeEvent?.contentOffset?.y;
        scrollYRef.current = yOffset;
      }
    };

    return (
      <View style={style}>
        <ScrollView
          onScroll={handleScroll}
          scrollEventThrottle={16}
          ref={scrollRef}
          refreshControl={refreshControl}
          showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          {...props}
        >
          {children}
        </ScrollView>
      </View>
    );
  }
);

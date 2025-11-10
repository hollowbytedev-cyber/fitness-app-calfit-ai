// components/collapsible-container/CollapsibleContainer.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  LayoutChangeEvent,
  StyleSheet,
  View,
  Animated,
  Easing,
} from "react-native";

type Props = {
  expanded: boolean;
  children: React.ReactNode;
};

const CollapsibleContainer: React.FC<Props> = ({ expanded, children }) => {
  const animation = useRef(new Animated.Value(0)).current;
  const contentHeight = useRef(0);
  const [measured, setMeasured] = useState(false);
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!measured) return;

    Animated.spring(animation, {
      toValue: expanded ? 1 : 0,
      friction: 7,
      tension: 50,
      useNativeDriver: false,
    }).start();
  }, [expanded, measured, render]);

  const height = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, contentHeight.current],
  });

  const opacity = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 1],
  });

  const scale = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.65, 1],
  });

  const handleLayout = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    if (height > 0) {
      contentHeight.current = height;
      setMeasured(true);
      setRender((prev) => prev + 1);
    }
  };

  return (
    <Animated.View style={{ height, overflow: "hidden" }}>
      <Animated.View
        style={{
          opacity,
          transform: [{ scale }],
        }}
      >
        <View style={styles.contentWrapper} onLayout={handleLayout}>
          {children}
        </View>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  contentWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
});

export default CollapsibleContainer;

import { useThemedStyle } from "@/theme";
import React, { useState } from "react";
import { View } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import { styleProvider } from "./animatedSlider.styles";
import Card from "./components/Card";
import { data } from "./data/data";

interface AnimatedSliderProps {
  card1: React.ReactElement;
  card2: React.ReactElement;
}

export const AnimatedSlider = ({ card1, card2 }: AnimatedSliderProps) => {
  const styles = useThemedStyle(styleProvider);
  const [newData, setNewData] = useState([...data, ...data]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const animatedValue = useSharedValue(0);
  const MAX = 2;

  return (
    <View style={styles.cardContainer}>
      {newData.map((item, index) => {
        if (index > currentIndex + MAX || index < currentIndex) {
          return null;
        }
        return index % 2 == 0 ? (
          <Card
            newData={newData}
            setNewData={setNewData}
            maxVisibleItems={MAX}
            index={index}
            dataLength={newData.length}
            animatedValue={animatedValue}
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
            key={index}
          >
            {card1}
          </Card>
        ) : (
          <Card
            newData={newData}
            setNewData={setNewData}
            maxVisibleItems={MAX}
            index={index}
            dataLength={newData.length}
            animatedValue={animatedValue}
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
            key={index}
          >
            {card2}
          </Card>
        );
      })}
    </View>
  );
};

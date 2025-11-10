import { useThemedStyle } from '@/theme';
import React from 'react';
import {
  StyleProp,
  Text,
  TouchableOpacity,
  ViewStyle
} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { styleProvider } from "./filterCips.styles";


type Chip = {
  id: string;
  label: string;
};

type FilterChipsProps = {
  chips: Chip[];
  selectedChipId: string;
  onSelectChip: (id: string) => void;
  containerStyle?: StyleProp<ViewStyle>;
};

const FilterChips = ({
  chips,
  selectedChipId,
  onSelectChip,
  containerStyle,
}: FilterChipsProps) => {

  const styles = useThemedStyle(styleProvider);
  const renderItem = ({ item }: { item: Chip }) => {
    const isSelected = item.id === selectedChipId;
    return (
      <TouchableOpacity
        style={[
          styles.chip,
          isSelected ? styles.chipSelected : styles.chipIdle,
        ]}
        onPress={() => onSelectChip(item.id)}
      >
        <Text style={isSelected ? styles.chipTextSelected : styles.chipTextIdle}>
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={chips}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      nestedScrollEnabled={true}
      contentContainerStyle={[styles.listContainer, containerStyle]}
    />
  );
};

export default FilterChips;
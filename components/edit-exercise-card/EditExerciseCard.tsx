import React, { memo } from "react";
import { ImageSourcePropType, Pressable, ViewStyle } from "react-native";
import { Image } from "expo-image";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { ss, useThemedStyle } from "@/theme";
import { styleProvider } from "./editExerciseCard.styles";
import { SVG } from "@/assets/svg/RootSVG";
import ScrollableText from "../scrollable-text/ScrollableText";
import { CustomSwipeableItem } from "../custom-swipeable-list/CustomSwipeableItem";

interface EditExerciseCardProps {
  title: string;
  image: ImageSourcePropType;
  sets?: string;
  reps?: string;
  rest?: string;
  weight?: string;
  style?: ViewStyle;
  onDragStart?: () => void;
  onDeletePress?: () => void;
  onChevronPress?: () => void;
}

const EditExerciseCard = memo(
  ({
    title,
    image,
    sets = "3",
    reps = "10",
    rest,
    weight,
    style,
    onDragStart,
    onDeletePress,
    onChevronPress,
  }: EditExerciseCardProps) => {
    const styles = useThemedStyle(styleProvider);

    return (
      <CustomSwipeableItem
        containerStyle={styles.deleteContainer}
        onPressDelete={onDeletePress}
      >
        <CustomView style={[styles.card, style]}>
          {/* Drag Handle */}
          <Pressable onLongPress={onDragStart} style={styles.dragHandle}>
            <SVG.DragIcon />
          </Pressable>

          {/* Image */}
          <Image source={image} style={styles.image} contentFit="cover" />

          {/* Content */}
          <CustomView style={styles.contentContainer}>
            {/* Title */}
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              numberOfLines={1}
              ellipsizeMode="tail"
              style={styles.title}
            >
              {title}
            </CustomText>

            {/* TODO: for some reason scrollable text is not working need to look into it */}
            {/* <ScrollableText title={title} fontWeight="semibold" type="secondaryDefault" /> */}

            {/* Info Badges */}
            <CustomView row style={styles.infoBadgesContainer}>
              {reps && (
                <CustomView style={styles.infoBadge}>
                  <CustomText type="small" textColor="gray">
                    {reps} Reps
                  </CustomText>
                </CustomView>
              )}
              {sets && (
                <CustomView style={styles.infoBadge}>
                  <CustomText type="small" textColor="gray">
                    {sets} Sets
                  </CustomText>
                </CustomView>
              )}
              {rest && (
                <CustomView style={styles.infoBadge}>
                  <CustomText type="small" textColor="gray">
                    {rest}
                  </CustomText>
                </CustomView>
              )}
              {weight && (
                <CustomView style={styles.infoBadge}>
                  <CustomText type="small" textColor="gray">
                    {weight} kg
                  </CustomText>
                </CustomView>
              )}
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomSwipeableItem>
    );
  }
);

EditExerciseCard.displayName = "EditExerciseCard";
export default EditExerciseCard;

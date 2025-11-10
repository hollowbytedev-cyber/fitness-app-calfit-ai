import React from "react";
import { Card } from "../card/Card";
import { useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./logExerciseDetailCard.styles";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { Pill } from "../pill/Pill";
import { CustomFlatList } from "../custom-flat-list/CustomFlatList";
import { SVG } from "@/assets/svg/RootSVG";
import { CustomScrollView } from "../custom-scroll-view/CustomScrollView";

type WorkoutSet = {
  set: number;
  reps: number;
  weight: string;
  status: "Done" | "Missed";
};

interface LogExerciseDetailCardProps {
  title: string;
  bodyPart: string;
  data: WorkoutSet[];
}

const LogExerciseDetailCard = ({
  title,
  bodyPart,
  data,
}: LogExerciseDetailCardProps) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  return (
    <Card innerContainerStyle={styles.cardContainer}>
      <CustomView style={styles.row}>
        <CustomScrollView horizontal style={styles.scrollTitle}>
          <CustomText fontWeight="semibold">{title}</CustomText>
        </CustomScrollView>
        <Pill
          label={bodyPart}
          textColor="gray"
          backgroundColor={theme.pallet.lightGreen}
          style={styles.pillContainer}
          textStyle={styles.pillText}
        />
      </CustomView>
      <WorkoutTable data={data} />
    </Card>
  );
};

export default LogExerciseDetailCard;

export const WorkoutTable = ({ data }: { data: WorkoutSet[] }) => {
  const styles = useThemedStyle(styleProvider);

  const renderItem = ({ item }: { item: WorkoutSet }) => {
    console.log("item-------", item);
    return (
      <CustomView style={[styles.row, styles.tableContent]}>
        <CustomText type="medium" style={{ width: "20%" }}>
          {item.set}
        </CustomText>
        <CustomText type="medium" style={{ width: "20%" }}>
          {item.reps}
        </CustomText>
        <CustomText type="medium" style={{ width: "20%" }}>
          {item.weight}
        </CustomText>
        <CustomText
          type="medium"
          textAlignment="right"
          style={[
            styles.status,
            item.status === "Missed" && styles.missedStyle,
          ]}
        >
          {item.status === "Done" ? (
            <>
              <SVG.LogTick /> {item.status}
            </>
          ) : (
            <>
              <CustomText type="small">❌</CustomText> {item.status}
            </>
          )}
        </CustomText>
      </CustomView>
    );
  };

  return (
    <CustomView style={styles.container}>
      {/* Header Row */}
      <CustomView style={[styles.row, styles.headerRow]}>
        <CustomText
          type="medium"
          fontWeight="default"
          style={[styles.headerText, { width: "20%" }]}
        >
          Set
        </CustomText>
        <CustomText
          type="medium"
          fontWeight="default"
          style={[styles.headerText, { width: "20%" }]}
        >
          Reps
        </CustomText>
        <CustomText
          fontWeight="default"
          type="medium"
          style={[styles.headerText, { width: "22%" }]}
        >
          Weight
        </CustomText>

        <CustomText
          fontWeight="default"
          type="medium"
          style={[styles.headerText]}
        >
          Status
        </CustomText>
      </CustomView>

      {/* Data Rows */}
      <CustomFlatList
        data={data}
        keyExtractor={(item) => item.set.toString()}
        renderItem={renderItem}
        scrollEnabled={false}
      />
    </CustomView>
  );
};

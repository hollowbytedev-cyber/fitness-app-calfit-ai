import AddCard from "@/components/add-card/AddCard";
import { CheckinLogCard } from "@/components/check-log-card/CheckinLogCard";
import { CustomFlatList } from "@/components/custom-flat-list/CustomFlatList";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { screenRoutes } from "@/constants/screenRoutes";
import { useTheme, useThemedStyle } from "@/theme";
import { useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import { styleProvider } from "./measurementsLogs.styles";
import { useMeasurementsLog } from "./useMeasurementsLog";
import { ProgressIndicator } from "@/components/progress-indicator/ProgressIndicator";
import { WithProgress } from "@/components/with-progress/WithProgress";
import EmptyComponent from "@/components/empty-component/EmptyComponent";

const MeasurementsLogs = () => {
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();
  const theme = useTheme();
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useMeasurementsLog();

  const logsData = data?.pages.flatMap((page) => page.data) || [];

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: screenRoutes.MEASUREMENTS_LIST,
          params: {
            data: JSON.stringify(item),
          },
        })
      }
      style={styles.renderItem}
    >
      <CheckinLogCard date={item?.created_at} />
    </TouchableOpacity>
  );

  const keyExtractor = (_item: any, index: number) => index.toString();

  const ListHeaderComponent = () => (
    <View>
      <PrimaryHeader title="Measurements Log" isShowRightBtn={false} />
      <AddCard
        title="Add Measurements"
        containerStyle={styles.addContainer}
        onPress={() => router.push(screenRoutes.ADD_MEASUREMENT)}
      />
    </View>
  );

  return (
    <Screen
      screenWithDefaultHorizontalPadding
      containerStyle={styles.mainContainer}
    >
      <ListHeaderComponent />
      <WithProgress isLoading={isLoading} centered>
        <CustomFlatList
          data={logsData}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.contentContainer}
          style={styles.scrollContainer}
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) {
              fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <ProgressIndicator
                color={theme.pallet.primaryBtn}
                size={"small"}
              />
            ) : null
          }
          refreshing={isLoading}
          ListEmptyComponent={
            <EmptyComponent
              title="Nothing Here Yet!"
              desc="You’ll see your measurement logs here after you add a measurement."
              titleStyle={styles.emptyTitle}
              descTextAlignment="center"
              containerStyle={styles.emptyContainer}
            />
          }
        />
      </WithProgress>
    </Screen>
  );
};

export default MeasurementsLogs;

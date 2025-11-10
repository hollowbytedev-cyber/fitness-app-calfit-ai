import React from "react";
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    TouchableOpacity,
    View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "@/components/screen/Screen";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { CustomText } from "@/components/custom-text/CustomText";
import { useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./notifications.styles";
import { useNotifications } from "./useNotifications";

const Notifications = () => {
    const router = useRouter();
    const theme = useTheme();
    const styles = useThemedStyle(styleProvider);

    const {
        notifications,
        isLoading,
        isRefetching,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        refetch,
        markNotificationOpened,
    } = useNotifications();

    const handleNotificationPress = (item) => {
        if (item.status !== "Opened") {
            markNotificationOpened({
                expo_ticket_id: item.expo_ticket_id,
                user_id: item.user_id,
            });
        }
    };

    const handleLoadMore = () => {
        if (hasNextPage && !isFetchingNextPage) fetchNextPage();
    };

    const NotificationItem = ({ item }) => {
        const isRead = item.status === "Opened";
        const iconColor = isRead ? theme.pallet.gray300 : theme.pallet.primaryBtn;

        return (
            <TouchableOpacity
                style={[
                    styles.notificationItem,
                    isRead && styles.readItem,
                ]}
                activeOpacity={0.8}
                onPress={() => handleNotificationPress(item)}
            >
                <View style={styles.iconContainer}>
                    <Ionicons
                        name={isRead ? "notifications-outline" : "notifications"}
                        size={26}
                        color={iconColor}
                    />
                </View>

                <View style={styles.notificationContent}>
                    <CustomText fontWeight="bold" style={styles.notificationTitle}>
                        {item.title}
                    </CustomText>
                    <CustomText style={styles.notificationMessage}>
                        {item.message}
                    </CustomText>
                    <View style={styles.timeRow}>
                        <Ionicons
                            name="time-outline"
                            size={14}
                            color={theme.pallet.gray300}
                            style={{ marginRight: 4 }}
                        />
                        <CustomText style={styles.notificationTime}>
                            {new Date(item.sent_at).toLocaleString()}
                        </CustomText>
                    </View>
                </View>

                {!isRead && (
                    <View
                        style={[
                            styles.unreadDot,
                            { backgroundColor: theme.pallet.primaryBtn },
                        ]}
                    />
                )}
            </TouchableOpacity>
        );
    };

    const renderFooter = () =>
        isFetchingNextPage ? (
            <View style={styles.footerLoader}>
                <ActivityIndicator color={theme.pallet.primaryBtn} />
            </View>
        ) : null;

    return (
        <Screen screenWithDefaultHorizontalPadding>
            <PrimaryHeader
                title="Notifications"
                isShowRightBtn={false}
                onBackPress={() => router.back()}
            />

            {isLoading ? (
                <View style={styles.centerContent}>
                    <ActivityIndicator size="large" color={theme.pallet.primaryBtn} />
                </View>
            ) : (
                <FlatList
                    data={notifications}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item) => item.expo_ticket_id || item.id}
                    contentContainerStyle={{ flexGrow: 1 }}
                    renderItem={({ item }) => <NotificationItem item={item} />}
                    refreshControl={
                        <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
                    }
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.2}
                    ListEmptyComponent={
                        <View style={styles.centerContent}>
                            <Ionicons
                                name="notifications-off-outline"
                                size={60}
                                color={theme.pallet.gray300}
                                style={{ marginBottom: 12 }}
                            />
                            <CustomText
                                fontWeight="bold"
                                style={{ color: theme.pallet.text, fontSize: 16, marginBottom: 4 }}
                            >
                                No Notifications Yet
                            </CustomText>
                            <CustomText
                                style={{ color: theme.pallet.gray300, fontSize: 13, textAlign: "center" }}
                            >
                                You’ll see updates and alerts here when something new happens.
                            </CustomText>
                        </View>
                    }
                    ListFooterComponent={renderFooter}
                />
            )}
        </Screen>
    );
};

export default Notifications;

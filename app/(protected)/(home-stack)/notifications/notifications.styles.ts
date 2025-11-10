import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
    return StyleSheet.create({
        notificationItem: {
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: theme.pallet.gray20,
            paddingVertical: 12,
            paddingHorizontal: 14,
            borderRadius: 12,
            marginBottom: 10,
            shadowColor: theme.pallet.gray100,
            shadowOpacity: 0.2,
            shadowRadius: 6,
            elevation: 2,
        },
        readItem: {},
        iconContainer: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: theme.pallet.gray10,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 12,
        },
        notificationContent: {
            flex: 1,
        },
        notificationTitle: {
            fontSize: 15,
            color: theme.pallet.text,
            marginBottom: 2,
        },
        notificationMessage: {
            fontSize: 13,
            color: theme.pallet.gray300,
        },
        timeRow: {
            flexDirection: "row",
            alignItems: "center",
            marginTop: 4,
        },
        notificationTime: {
            fontSize: 12,
            color: theme.pallet.gray300,
        },
        unreadDot: {
            width: 10,
            height: 10,
            borderRadius: 5,
            marginLeft: 6,
        },
        footerLoader: {
            paddingVertical: 20,
        },
        centerContent: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        },
    });
};

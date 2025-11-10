import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
    return StyleSheet.create({
        row: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
        },
        innerContainer: {
            flex: 1,
            paddingHorizontal: theme.size.screenHorizontalPadding,
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
        },
        mainTitle: {
            marginTop: 20,
        },
        title: {
            marginTop: 10,
            marginBottom: 20,
        },
        plus: {
            marginRight: 4,
            backgroundColor: theme.pallet.secondaryBackground,
            padding: 6,
            borderRadius: 50,
        },

        bottomContainer: {
            paddingVertical: 10,
            backgroundColor: theme.pallet.background,
        },
        exerciseCard: {
            marginBottom: ss(10),
        },
        DaysCalanderContainer: {
            marginTop: 0,
        },
        scrollContainer: {
            paddingBottom: ss(30),
        },
        emptyContainer: {
            paddingHorizontal: ss(0),
        },
        innerCalanderContainer: {
            height: ss(580),
        },
        daysWrapper: { flex: 1 },
        emptyTitle: {
            fontFamily: theme.font.primarySemiBold,
            marginBottom: ss(10),
        },
        emptyDescStyle: {
            lineHeight: ss(theme.lineHeight.mediumLt),
            color: theme.pallet.secondaryBackground,
        },
    });
};

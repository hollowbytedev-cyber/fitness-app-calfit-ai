import { SVG } from "@/assets/svg/RootSVG";
import { screenRoutes } from "@/constants/screenRoutes";
import { useBarcodeScanner } from "@/hooks/useBarcodeScanner";
import { useThemedStyle } from "@/theme";
import { formatUTCDate } from "@/utils/dateUtils";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Platform, Pressable, TouchableOpacity } from "react-native";
import Animated, {
  Easing,
  FadeInUp,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./shortCutMenu.styles";
import { format } from "date-fns";
import SubscriptionService from "@/services/SubscriptionService";
import { useAuth } from "@/store/auth";

type Props = {
  show: boolean;
  onClose: () => void;
};

const date = format(new Date(), "yyyy-MM-dd");
const dateUTC = formatUTCDate(new Date(), "yyyy-MM-dd");

export const ShortCutMenu = ({ show, onClose }: Props) => {
  const router = useRouter();
  const styles = useThemedStyle(styleProvider);

  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);
  const { handleBarcodeScan } = useBarcodeScanner();

  const checkPremiumAccess = async (): Promise<boolean> => {
    try {
      const subscriptionService = SubscriptionService.getInstance();
      const customerInfo = await subscriptionService.getCustomerInfo();
      const isFree =  useAuth.getState().isFree;
      return (
        customerInfo.entitlements.active["premium"] !== undefined ||
        customerInfo.entitlements.active["premium_plus"] !== undefined ||
        isFree
      );
    } catch {
      return false;
    }
  };

  useEffect(() => {
    if (show) {
      opacity.value = withTiming(1, { duration: 200 });
      translateY.value = withTiming(0, {
        duration: 200,
        easing: Easing.out(Easing.ease),
      });
    } else {
      opacity.value = withTiming(0, { duration: 150 }, (finished) => {
        if (finished) runOnJS(onClose)();
      });
      translateY.value = withTiming(20, { duration: 150 });
    }
  }, [show]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const menuItems = [
    {
      icon: <SVG.MenuDumbellIcon />,
      title: "Start Workout",
      onPress: async () => {
        onClose();
        const hasAccess = await checkPremiumAccess();
        if (hasAccess) {
          router.push({
            pathname: screenRoutes.START_WORKOUT,
            params: { selectedDate: date },
          });

        }
        else {
          router.push(screenRoutes.SUBSCRIPTION);
        }
      },
    },
    {
      icon: <SVG.MenuScanIcon />,
      title: "Scan Barcode",
      onPress: async () => {
        onClose();
        const hasAccess = await checkPremiumAccess();
        if (hasAccess) handleBarcodeScan();
        else router.push(screenRoutes.SUBSCRIPTION);
      },
    },
    {
      icon: <SVG.MenuFoodIcon />,
      title: "Log a Food",
      onPress: async () => {
        onClose();
        const hasAccess = await checkPremiumAccess();
        if (hasAccess) {
          router.push({
            pathname: screenRoutes.MEAL_PLAN,
            params: { selectedDate: date },
          });
        } else {
          router.push(screenRoutes.SUBSCRIPTION);
        }
      },
    },
    {
      icon: <SVG.MenuCheckinIcon />,
      title: "Weekly Check-in",
      onPress: async () => {
        onClose();
        const hasAccess = await checkPremiumAccess();
        if (hasAccess) router.push(screenRoutes.WEEKLY_CHECKIN);
        else router.push(screenRoutes.SUBSCRIPTION);
      },
    },
  ];

  return (
    <>
      {show && (
        <>
          <Pressable style={styles.backdropWrapper} onPress={onClose}>
            <BlurView
              tint="dark"
              intensity={Platform.OS === "android" ? 80 : 6}
              style={styles.backdrop}
            />
          </Pressable>

          <Animated.View style={[styles.container, animatedStyle]}>
            <CustomView>
              {menuItems.map((item, index) => (
                <Animated.View
                  key={item.title}
                  entering={FadeInUp.delay(index * 80)
                    .duration(300)
                    .springify()
                    .damping(15)}
                >
                  <ShortcutMenuItem
                    icon={item.icon}
                    title={item.title}
                    onPress={item.onPress}
                  />
                </Animated.View>
              ))}
            </CustomView>
          </Animated.View>
        </>
      )}
    </>
  );
};

type ShortcutMenuItemProps = {
  icon: React.ReactNode;
  title: string;
  onPress?: () => void;
};

export const ShortcutMenuItem = ({
  icon,
  title,
  onPress,
}: ShortcutMenuItemProps) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <TouchableOpacity onPress={onPress}>
      <CustomView row centerContentVertically style={styles.itemContainer}>
        {icon}
        <CustomText
          type="secondaryDefault"
          fontWeight="semibold"
          style={styles.itemTitle}
        >
          {title}
        </CustomText>
      </CustomView>
    </TouchableOpacity>
  );
};

import { SVG } from "@/assets/svg/RootSVG";
import AuthHeader from "@/components/auth-header/AuthHeader";
import { Card } from "@/components/card/Card";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import PremiumComparisonTable from "@/components/price-comparision-sheet/PriceComparisionSheet";
import { Screen } from "@/components/screen/Screen";
import { screenRoutes } from "@/constants/screenRoutes";
import { useAuth } from "@/store/auth";
import { useTheme, useThemedStyle } from "@/theme";
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Purchases from "react-native-purchases";
import { Platform, Linking, TouchableOpacity, View } from "react-native";
import { checkPremiumAccess } from "@/utils/subscriptionCheck";
import { styleProvider } from "./subscription.styles";
import { PLAN_MAP } from "@/utils/globalUtils";

const premiumFeaturesArr = [
  {
    title: "Weekly Check-Ins",
    desc: "Stay accountable and see your progress every week.",
    icon: <SVG.PremiumCalanderIcon />,
  },
  {
    title: "Full Nutrition Tracking",
    desc: "Log meals fast with barcode, voice, and food scan.",
    icon: <SVG.PremiumTrackingIcon />,
  },
  {
    title: "Complete Workout Programs",
    desc: "Get structured plans to build strength and consistency.",
    icon: <SVG.PremiumDumbellIcon />,
  },
  // {
  //   title: "Ad-Free Experience",
  //   desc: "No distractions—just pure focus on your goals.",
  //   icon: <SVG.PremiumAddFreeIcon />,
  // },
  {
    title: "Custom Goals",
    desc: "Set and adjust your calorie and macro targets anytime.",
    icon: <SVG.PremiumGoalIcon />,
  },
  // {
  //   title: "Download Progress Reports",
  //   desc: "Track your journey and share insights with a coach.",
  //   icon: <SVG.PremiumStatsIcon />,
  // },
  {
    title: "Priority Support",
    desc: "Fast help when you need it, from our friendly team.",
    icon: <SVG.PremiumHeadphoneIcon />,
  },
];

const premiumPlusFeaturesArr = [
  {
    title: "AI-Powered Adjustments",
    desc: "Weekly updates based on your progress.",
    icon: <SVG.PremiumAiIcon />,
  },
  {
    title: "Smart Check-In Reviews",
    desc: "AI analyzes your check-ins to guide next steps.",
    icon: <SVG.PremiumCheckinIcon />,
  },
  {
    title: "Workout Analysis & Tweaks",
    desc: "Workouts updated for you—automatically.",
    icon: <SVG.PremiumStatsIcon />,
  },
  {
    title: "Early Store Access",
    desc: "Be the first to shop new Physiiq drops",
    icon: <SVG.PremiumStoreIcon />,
  },
  {
    title: "15% Store Discount",
    desc: "Save more on all Physiiq products—always.",
    icon: <SVG.PremiumStatsIcon />,
  },
  {
    title: "Smarter Progress, Faster",
    desc: "Let AI guide your journey while you stay consistent.",
    icon: <SVG.PremiumBoostIcon />,
  },
];

const premiumFreeFeatures = [
  { title: "Food and fitness logging", icon: <SVG.PremiumFoodIcon /> },
  { title: "Progress tracking", icon: <SVG.PremiumStatsIcon /> },
  { title: "Nutrition insights", icon: <SVG.PremiumNutritionIcon /> },
];

const premiumPlusFreeFeatures = [
  { title: "Ad-Free Experience", icon: <SVG.PremiumAddFreeIcon /> },
  { title: "Weekly Check-Ins", icon: <SVG.PremiumCalanderIcon /> },
  { title: "Full Nutrition Tracking", icon: <SVG.PremiumTrackingIcon /> },
];

const Tab = createMaterialTopTabNavigator();

type PackageListProps = {
  packages: any[];
  activeProductId: string | null;
  selectedPackage: any | null;
  onSelectPackage: (pkg: any) => void;
};

const Premium = ({ packages, activeProductId, selectedPackage, onSelectPackage }: PackageListProps) => {
  const styles = useThemedStyle(styleProvider);


  // Check if user has any active plan (disable all cards if true)
  const hasActivePlan = activeProductId !== null;

  return (
    <CustomScrollView style={styles.mainContainer}>
      <LinearGradient
        colors={["#FFC755", "#FF7D7C"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBox}
      >
        <CustomText type="secondaryDefault" fontWeight="semibold">
          Premium
        </CustomText>
        <CustomText type="medium" style={styles.gradientBoxDesc}>
          Simplify your journey with essential tools to stay consistent.
        </CustomText>
      </LinearGradient>

      {packages.length > 0 && (
        <CustomScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {packages.map((pkg) => {
            const product: any = pkg.product ?? pkg.storeProduct;
            if (!product) return null;

            const period = product.subscriptionPeriod as string | undefined;
            const productId = product.identifier;

            const topTitle = period?.includes('P1Y')
              ? '12 Month'
              : period?.includes('P3M')
                ? '3 Month'
                : period?.includes('P1M')
                  ? '1 Month'
                  : period?.includes('P1W')
                    ? '1 Week'
                    : product.title ?? pkg.identifier;

            const isSelected = selectedPackage?.identifier === pkg.identifier;
            let isCurrentPlan = activeProductId === productId;
            // if (Platform.OS === "android") {
            //   isCurrentPlan = productId === PLAN_MAP[activeProductId!];
            // }

            return (
              <TouchableOpacity
                key={pkg.identifier}
                activeOpacity={0.9}
                onPress={() => onSelectPackage(pkg)}
                style={styles.priceCardWrapper}
                disabled={hasActivePlan}
              >
                <PriceCard
                  topTitle={topTitle}
                  product={product}
                  isSelected={isSelected}
                  isCurrentPlan={isCurrentPlan}
                  showBadge={topTitle === "12 Month"}
                />
              </TouchableOpacity>
            );
          })}
        </CustomScrollView>
      )}

      <PremiumFeatures featuresArr={premiumFeaturesArr} />
      {/* <FreeFeatures featuresArr={premiumFreeFeatures} /> */}
    </CustomScrollView>
  );
};

const PremiumPlus = ({ packages, activeProductId, selectedPackage, onSelectPackage }: PackageListProps) => {
  const styles = useThemedStyle(styleProvider);

  // Check if user has any active plan (disable all cards if true)
  const hasActivePlan = activeProductId !== null;

  return (
    <CustomScrollView style={styles.mainContainer}>
      <LinearGradient
        colors={["#557AFFB2", "#7C98FF80"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBox}
      >
        <CustomText type="secondaryDefault" fontWeight="semibold">
          Premium Plus
        </CustomText>
        <CustomText type="medium" style={styles.gradientBoxDesc}>
          Your personal AI coach + exclusive{"\n"}perks.
        </CustomText>
      </LinearGradient>

      {packages.length > 0 && (
        <CustomScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {packages.map((pkg, index) => {
            const product: any = pkg.product ?? pkg.storeProduct;
            if (!product) return null;

            const period = product.subscriptionPeriod as string | undefined;
            const productId = product.identifier;

            const topTitle = period?.includes('P1Y')
              ? '12 Month'
              : period?.includes('P3M')
                ? '3 Month'
                : period?.includes('P1M')
                  ? '1 Month'
                  : period?.includes('P1W')
                    ? '1 Week'
                    : product.title ?? pkg.identifier;

            const isSelected = selectedPackage?.identifier === pkg.identifier;
            let isCurrentPlan = activeProductId === productId;
            // if (Platform.OS === "android") {
            //   isCurrentPlan = productId === PLAN_MAP[activeProductId!];
            // }
            return (
              <TouchableOpacity
                key={pkg.identifier}
                activeOpacity={0.9}
                onPress={() => onSelectPackage(pkg)}
                style={styles.priceCardWrapper}
                disabled={hasActivePlan}
              >
                <PriceCard
                  topTitle={topTitle}
                  product={product}
                  isSelected={isSelected}
                  isCurrentPlan={isCurrentPlan}
                />
              </TouchableOpacity>
            );
          })}
        </CustomScrollView>
      )}

      <PremiumFeatures featuresArr={premiumPlusFeaturesArr} />
      <FreeFeatures featuresArr={premiumPlusFreeFeatures} />
    </CustomScrollView>
  );
};

interface SubscriptionScreenParams {
  isBackIcon?: string; // comes as string
  showCrossIcon?: string;
}

const SubscriptionTabs = ({
  premiumPkgs,
  premiumPlusPkgs,
  selectedPackage,
  onSelectPackage,
  activeProductId,
  initialTab,
}: {
  premiumPkgs: any[];
  premiumPlusPkgs: any[];
  selectedPackage: any | null;
  onSelectPackage: (pkg: any) => void;
  activeProductId: string | null;
  initialTab?: "Premium" | "Premium +";
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  const hasMultipleTabs = false; // 👈 set to true if you ever add back “Premium +”

  if (!hasMultipleTabs) {
    return (
      <Premium
        packages={premiumPkgs}
        activeProductId={activeProductId}
        selectedPackage={selectedPackage}
        onSelectPackage={onSelectPackage}
      />
    );
  }
  return (
    <Tab.Navigator
      key={initialTab}
      initialRouteName={initialTab}
      screenOptions={{
        tabBarLabelStyle: styles.tabBarTitle,
        tabBarActiveTintColor: theme.pallet.secondaryBackground,
        tabBarInactiveTintColor: theme.pallet.gray,
        tabBarIndicatorStyle: styles.tabbarIndicator,
        tabBarStyle: {
          backgroundColor: theme.pallet.background,
        },
      }}
    >
      <Tab.Screen
        name="Premium"
        children={() => (
          <Premium
            packages={premiumPkgs}
            activeProductId={activeProductId}
            selectedPackage={selectedPackage}
            onSelectPackage={onSelectPackage}
          />
        )}
        options={{
          tabBarLabel: ({ focused }) => (
            <CustomText fontWeight={focused ? "bold" : "default"}>Premium</CustomText>
          ),
        }}
      />
      <Tab.Screen
        name="Premium +"
        children={() => (
          <PremiumPlus
            packages={premiumPlusPkgs}
            activeProductId={activeProductId}
            selectedPackage={selectedPackage}
            onSelectPackage={onSelectPackage}
          />
        )}
        options={{
          tabBarLabel: ({ focused }) => (
            <CustomText fontWeight={focused ? "bold" : "default"}>Premium +</CustomText>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const Subscription = () => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();
  const setOnBoardingComplete = useAuth((state) => state.setOnBoardingComplete);
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const params = useLocalSearchParams();
  const isBackIcon = params.isBackIcon === "true";

  const [offerings, setOfferings] = useState<any | null>(null);
  const [availablePackages, setAvailablePackages] = useState<any[]>([]);
  const [premiumPackages, setPremiumPackages] = useState<any[]>([]);
  const [premiumPlusPackages, setPremiumPlusPackages] = useState<any[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<any | null>(null);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [hasAccess, setHasAccess] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);
  const [isPurchasing, setIsPurchasing] = useState(false);

  const navigateToDashboard = () => {
    router.dismissAll();
    router.replace("/");
    setOnBoardingComplete();
  };

  const renderBackdrop = useCallback(
    (props: BottomSheetDefaultBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  useEffect(() => {
    const initializeSubscriptions = async () => {
      try {
        console.log('Starting subscription initialization...');

        const [offeringsRes, customerInfo] = await Promise.all([
          Purchases.getOfferings(),
          Purchases.getCustomerInfo(),
        ]);
        console.log('Offerings received:', JSON.stringify(offeringsRes));
        console.log('Customer info:', customerInfo);

        // setOfferings(offeringsRes);

        // Get available packages from current offering
        const pkgs = offeringsRes.current?.availablePackages ?? [];
        console.log('Available packages:', pkgs);

        // setAvailablePackages(pkgs);

        // Separate packages per plan type
        const splitPkgs = pkgs.reduce(
          (acc: { premium: any[]; plus: any[] }, pkg: any) => {
            const packageId = (pkg.identifier || "").toLowerCase();

            if (packageId.includes("plus")) {
              acc.plus.push(pkg);
            } else if (packageId.includes("premium")) {
              acc.premium.push(pkg);
            }
            return acc;
          },
          { premium: [], plus: [] }
        );

        console.log('Split packages - Premium:', splitPkgs.premium);
        console.log('Split packages - Plus:', splitPkgs.plus);

        setPremiumPackages(splitPkgs.premium);
        setPremiumPlusPackages(splitPkgs.plus);

        // Check access and active subscriptions
        const access = await checkPremiumAccess();
        setHasAccess(access);

        // Get active product ID from entitlements or active subscriptions
        const activeEntitlements = Object.keys(customerInfo.entitlements.active);
        const activeSubscriptions = customerInfo.activeSubscriptions;
        let currentProductId: string | null = null;


        if (activeEntitlements.length > 0) {
          const entitlement = customerInfo.entitlements.active[activeEntitlements[0]];
          if (Platform.OS === "android" && entitlement?.productPlanIdentifier) {
            currentProductId = `${entitlement?.productIdentifier}:${entitlement?.productPlanIdentifier}`;
          } else {
            currentProductId = entitlement?.productIdentifier || null;
          }
        }
        setActiveProductId(currentProductId);

        const sortPackages = (packages: any[]) => {
          return packages.sort((a, b) => {
            const getPeriodOrder = (pkg: any) => {
              const product = pkg.product ?? pkg.storeProduct;
              const period = product?.subscriptionPeriod as string | undefined;
              if (period?.includes('P1M')) return 1;
              if (period?.includes('P3M')) return 2;
              if (period?.includes('P1Y')) return 3;
              if (period?.includes('P1W')) return 0;
              return 4;
            };
            return getPeriodOrder(a) - getPeriodOrder(b);
          });
        };

        const sortedPremium = sortPackages(splitPkgs.premium);
        const sortedPlus = sortPackages(splitPkgs.plus);

        setPremiumPackages(sortedPremium);
        setPremiumPlusPackages(sortedPlus);

        let defaultPackage = null;
        if (currentProductId) {
          defaultPackage = pkgs.find((pkg: any) => {
            const product = pkg.product ?? pkg.storeProduct;
            return product?.identifier === currentProductId;
          });
        }

        if (!defaultPackage && pkgs.length > 0) {
          if (sortedPlus.length > 0) {
            defaultPackage = sortedPremium[0];
          } else if (sortedPremium.length > 0) {
            defaultPackage = sortedPlus[0];
          }
        }
        setSelectedPackage(defaultPackage);

        if (access && !params?.isBackIcon) {
          navigateToDashboard();
        }
      } catch (error) {
        console.error('Error initializing subscriptions:', error);
      } finally {
        setCheckingAccess(false);
      }
    };

    initializeSubscriptions();
  }, []);

  // Determine initial tab based on selected package
  const getInitialTab = () => {
    if (!selectedPackage) return "Premium";

    const product = selectedPackage.product ?? selectedPackage.storeProduct;
    if (!product) return "Premium";

    const id = (product?.identifier || '').toLowerCase();
    const title = (product?.title || '').toLowerCase();
    const isPlus = id.includes('premium_plus') || id.includes('_plus_') || title.includes('plus') || id.includes("premium-plus");;

    return isPlus ? "Premium +" : "Premium";
  };

  const openManageSubscriptions = () => {
    const url = Platform.select({
      ios: "itms-apps://apps.apple.com/account/subscriptions",
      android: "https://play.google.com/store/account/subscriptions",
    });
    if (url) {
      Linking.openURL(url);
    }
  };


  const handlePurchase = async () => {
    if (!selectedPackage) return;

    try {
      setIsPurchasing(true);
      console.log('Purchasing package:', selectedPackage);

      const { customerInfo } = await Purchases.purchasePackage(selectedPackage);
      const access = await checkPremiumAccess();
      setHasAccess(access);

      // Update active product ID after purchase
      const activeEntitlements = Object.keys(customerInfo.entitlements.active);
      const activeSubscriptions = Object.keys(customerInfo.activeSubscriptions);

      let currentProductId = null;
      if (activeEntitlements.length > 0) {
        const entitlement = customerInfo.entitlements.active[activeEntitlements[0]];
        currentProductId = entitlement?.productIdentifier || null;
      } else if (activeSubscriptions.length > 0) {
        currentProductId = activeSubscriptions[0];
      }

      setActiveProductId(currentProductId);

      if (access) {
        navigateToDashboard();
      }
    } catch (error) {
      console.error('Purchase failed:', error);
    } finally {
      setIsPurchasing(false);
    }
  };

  const getButtonTitle = () => {
    if (hasAccess) {
      return "Manage subscription";
    }
    if (selectedPackage) {
      const product = selectedPackage.product ?? selectedPackage.storeProduct;
      // return `Continue • ${product?.priceString || ''}`;
      return `Start Free Trial`;
    }
    return "Start Free Trial";
  };

  return (
    <Screen ignoreBottomInsets ignoreTopInsets>
      <CustomView style={styles.innerContainer}>
        <CustomView style={styles.headerContainer}>
          <AuthHeader
            showRightText={false}
            isShowCrossIcon={!isBackIcon}
            showBackButton={isBackIcon}
            onPressCrossIcon={navigateToDashboard}
          >
            <CustomText type="defaultSemiBold" style={styles.title}>
              Plans
            </CustomText>
          </AuthHeader>
        </CustomView>

        {/* Tab Navigation */}
        <CustomView style={{ flex: 1 }}>
          <SubscriptionTabs
            premiumPkgs={premiumPackages}
            premiumPlusPkgs={premiumPlusPackages}
            selectedPackage={selectedPackage}
            onSelectPackage={setSelectedPackage}
            activeProductId={activeProductId}
            initialTab={getInitialTab()}
          />
        </CustomView>

        {/* Bottom Actions */}
        <CustomView style={styles.bottomContainer}>
          <CustomButton
            title={getButtonTitle()}
            onPress={async () => {
              if (hasAccess) {
                openManageSubscriptions();
                return;
              }
              await handlePurchase();
            }}
            isLoading={checkingAccess || isPurchasing}
          />

          <TouchableOpacity
            onPress={() => bottomSheetModalRef.current?.present()}
          >
            <CustomText
              textAlignment="center"
              type="secondaryDefault"
              style={styles.comparePlanText}
            >
              Compare plans
            </CustomText>
          </TouchableOpacity>

          {/* <TouchableOpacity onPress={handleRestorePurchases}>
            <CustomText
              textAlignment="center"
              type="medium"
              style={styles.comparePlanText}
              textColor="gray"
            >
              Restore purchases
            </CustomText>
          </TouchableOpacity> */}

          <CustomText
            textAlignment="center"
            type="medium"
            style={styles.comparePlanText}
            textColor="gray"
          >
            Subscriptions renew automatically until canceled. Manage or cancel
            in your App Store account settings.
          </CustomText>
        </CustomView>
      </CustomView>

      {/* Bottom Sheet for Plan Comparison */}
      <BottomSheetModal
        snapPoints={["70%", "70%"]}
        index={0}
        ref={bottomSheetModalRef}
        backdropComponent={renderBackdrop}
        enableDismissOnClose
        enableDynamicSizing={false}
        style={styles.bottomSheet}
      >
        <BottomSheetScrollView
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <CustomText fontWeight="semibold" textAlignment="center">
            Compare plans
          </CustomText>
          <PremiumComparisonTable />
        </BottomSheetScrollView>
      </BottomSheetModal>
    </Screen>
  );
};

export default Subscription;

const PriceCard = ({
  topTitle,
  product,
  isSelected,
  isCurrentPlan,
  showBadge
}: {
  topTitle: string;
  product: any;
  isSelected?: boolean;
  isCurrentPlan?: boolean;
  showBadge?: boolean;
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  const period = (product?.subscriptionPeriod as string | undefined) || '';
  const isMonthly = period.includes('P1M');
  const isYearly = period.includes('P1Y');
  const isQuarterly = period.includes('P3M');

  // Build content to match screenshot
  let primaryPrice = '';
  let primarySuffix = '';
  let secondaryPrice = '';
  let secondaryLabel = '';

  if (isMonthly) {
    primaryPrice = product?.pricePerWeekString || product?.priceString || '';
    primarySuffix = '/wk';
    secondaryPrice = product?.priceString || '';
    secondaryLabel = 'Billed Monthly';
  } else if (isYearly) {
    primaryPrice = product?.pricePerMonthString || '';
    primarySuffix = '/mo';
    secondaryPrice = product?.priceString || '';
    secondaryLabel = 'Billed Annually';
  } else if (isQuarterly) {
    primaryPrice = product?.pricePerWeekString || product?.priceString || '';
    primarySuffix = '/wk';
    secondaryPrice = product?.priceString || '';
    secondaryLabel = 'Billed Quarterly';
  } else {
    primaryPrice = product?.priceString || '';
    primarySuffix = '';
  }

  return (
    <CustomView style={styles.priceCardContainer}>
      {isCurrentPlan && (
        <CustomView style={styles.currentPlanBadge}>
          <CustomText textAlignment="center" textColor="white" type="default"  >Current Plan</CustomText>
        </CustomView>
      )}

      <CustomView style={[
        styles.priceCard,
        isSelected && styles.selectedPriceCard,
        isCurrentPlan && styles.currentPlanCard
      ]}>

        <CustomText style={styles.priceCardTitle}>
          {topTitle}
        </CustomText>
        <View style={[styles.badge, { backgroundColor: showBadge ? "green" : "transparent" }]} >
          <CustomText style={styles.badgeText} >Best Value</CustomText>
        </View>
        <CustomView style={styles.priceRow}>
          <CustomText type="secondaryDefault" textColor="default" fontWeight="semibold" >
            {primaryPrice}
          </CustomText>
          {primarySuffix ? (
            <CustomText type="secondaryDefault" textColor="default" fontWeight="semibold" style={styles.priceSuffix}>
              {primarySuffix}
            </CustomText>
          ) : null}
        </CustomView>

        <CustomView style={styles.priceDivider} />

        {secondaryPrice ? (
          <CustomText style={styles.secondaryPrice}>
            {secondaryPrice}
          </CustomText>
        ) : null}
        {secondaryLabel ? (
          <CustomText textColor="gray" style={styles.secondaryLabel}>
            {secondaryLabel}
          </CustomText>
        ) : null}
      </CustomView>
    </CustomView>
  );
};

const PremiumFeatures = ({
  featuresArr,
}: {
  featuresArr: { title: string; desc: string; icon: React.ReactElement }[];
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView>
      <CustomText type="title" style={styles.premiumHelpText}>
        Premium helps you
      </CustomText>
      <Card>
        {featuresArr?.map(({ title, desc, icon }, index) => {
          const isFirst = index === 0;
          const isLast = index === featuresArr.length - 1;

          return (
            <CustomView
              key={index}
              row
              centerContentVertically
              style={[
                styles.premiumContainer,
                isFirst && styles.premiumFirst,
                isLast && styles.premiumLast,
              ]}
            >
              <CustomView style={styles.premiumIconContainer}>
                {icon}
              </CustomView>
              <CustomView style={styles.premiumTextContainer}>
                <CustomText>{title}</CustomText>
                <CustomText type="medium" textColor="gray">
                  {desc}
                </CustomText>
              </CustomView>
            </CustomView>
          );
        })}
      </Card>
    </CustomView>
  );
};

const FreeFeatures = ({
  featuresArr,
}: {
  featuresArr: { title: string; icon: React.ReactElement }[];
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView>
      <CustomText
        type="subtitle"
        fontWeight="semibold"
        style={styles.premiumHelpText}
      >
        Plus, everything in the free plan
      </CustomText>
      <CustomView>
        {featuresArr?.map(({ title, icon }, index) => {
          const isFirst = index === 0;

          return (
            <CustomView
              key={index}
              row
              centerContentVertically
              style={[
                styles.premiumContainer,
                isFirst && styles.premiumFirst,
                styles.freeContainer,
              ]}
            >
              <CustomView style={styles.premiumIconContainer}>
                {icon}
              </CustomView>
              <CustomView style={styles.premiumTextContainer}>
                <CustomText>{title}</CustomText>
              </CustomView>
            </CustomView>
          );
        })}
      </CustomView>
    </CustomView>
  );
};

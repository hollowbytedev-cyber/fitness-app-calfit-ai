import Purchases, { CustomerInfo, LOG_LEVEL } from 'react-native-purchases';
import { Platform } from 'react-native';
import config from '@/config';

class SubscriptionService {
  private static instance: SubscriptionService;

  private constructor() {}

  public static getInstance(): SubscriptionService {
    if (!SubscriptionService.instance) {
      SubscriptionService.instance = new SubscriptionService();
    }
    return SubscriptionService.instance;
  }

  public async initialize(appUserId?: string): Promise<void> {
    try {
      Purchases.setLogLevel(LOG_LEVEL.VERBOSE);

      if (Platform.OS === "ios") {
        // await Purchases.configure({ apiKey: config.revenueCatIOSApiKey!, appUserID: appUserId });
        await Purchases.configure({ apiKey: config.revenueCatIOSApiKey! });
      } else if (Platform.OS === "android") {
        // await Purchases.configure({ apiKey: config.revenueCatAndroidApiKey!, appUserID: appUserId });
        await Purchases.configure({ apiKey: config.revenueCatAndroidApiKey! });
      }
    } catch (error) {
      console.error("Failed to initialize RevenueCat:", error);
      throw error;
    }
  }

  public async getCustomerInfo(): Promise<CustomerInfo> {
    try {
      return await Purchases.getCustomerInfo();
    } catch (error) {
      console.error("Failed to get customer info:", error);
      throw error;
    }
  }

  public async restorePurchases() {
    try {
      const customerInfo = await Purchases.restorePurchases();
      return customerInfo;
    } catch (error) {
      console.error("Error restoring purchases:", error);
      throw error;
    }
  }
}

export default SubscriptionService;
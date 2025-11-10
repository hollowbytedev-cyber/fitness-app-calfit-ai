import { router } from 'expo-router';
import { screenRoutes } from '@/constants/screenRoutes';
import SubscriptionService from '@/services/SubscriptionService';
import { useAuth } from '@/store/auth';

export type PremiumStatus = '' | 'premium' | 'premium_plus';

export const getSubscriptionStatus = async (): Promise<PremiumStatus> => {
  try {
    const subscriptionService = SubscriptionService.getInstance();
    const customerInfo = await subscriptionService.getCustomerInfo();


    if (customerInfo.entitlements.active['premium_plus']) {
      return 'premium_plus';
    }

    if (customerInfo.entitlements.active['premium']) {
      return 'premium';
    }

    return '';
  } catch (error) {
    console.error('Error checking premium access:', error);
    return '';
  }
};

export const checkPremiumAccess = async (): Promise<boolean> => {
  try {
    const subscriptionService = SubscriptionService.getInstance();
    const customerInfo = await subscriptionService.getCustomerInfo();
    return (
      customerInfo.entitlements.active['premium'] !== undefined ||
      customerInfo.entitlements.active['premium_plus'] !== undefined
    );
  } catch (error) {
    console.error('Error checking premium access:', error);
    return false;
  }
};

export const checkPremiumPlusAccess = async (): Promise<boolean> => {
  try {
    const subscriptionService = SubscriptionService.getInstance();
    const customerInfo = await subscriptionService.getCustomerInfo();
    return customerInfo.entitlements.active['premium_plus'] !== undefined;
  } catch (error) {
    console.error('Error checking premium plus access:', error);
    return false;
  }
};

export const handlePremiumFeature = async (
  onAccessGranted: () => void,
  onAccessDenied?: () => void
): Promise<void> => {
  try {
    const isFree =  useAuth.getState().isFree;
    const hasAccess = await checkPremiumAccess();
    if (hasAccess || isFree) {
      onAccessGranted();
    } else {
      router.push(screenRoutes.SUBSCRIPTION);
      onAccessDenied?.();
    }
  } catch (error) {
    console.error('Error handling premium feature:', error);
    onAccessDenied?.();
  }
};

export const handlePremiumPlusFeature = async (
  onAccessGranted: () => void,
  onAccessDenied?: () => void
): Promise<void> => {
  try {
    const hasAccess = await checkPremiumPlusAccess();
    if (hasAccess) {
      onAccessGranted();
    } else {
      router.push(screenRoutes.SUBSCRIPTION);
      onAccessDenied?.();
    }
  } catch (error) {
    console.error('Error handling premium plus feature:', error);
    onAccessDenied?.();
  }
};



import RevenueCatUI from 'react-native-purchases-ui';

export const presentPaywall = async (): Promise<void> => {
  try {
    await RevenueCatUI.presentPaywall();
  } catch (error) {
    console.error('Failed to present paywall:', error);
    throw error;
  }
};
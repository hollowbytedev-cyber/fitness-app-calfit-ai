import "dotenv/config";

export default ({ config }) => {
  return {
    ...config,
    name: "Physiiq",
    slug: "Physiiq",
    version: "1.0.7",
    orientation: "portrait",
    icon: "./assets/images/app-icon-dark.png",
    scheme: "myapp",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    ios: {
      supportsTablet: false,
      bundleIdentifier: "com.physiiq.physiiq",
      buildNumber: "2",
      iosTextScale: "normal",
      usesAppleSignIn: true,
      appleTeamId: "949C62T842",
      infoPlist: {
        NSHealthShareUsageDescription:
          "This app uses HealthKit to read your health data.",
        NSHealthUpdateUsageDescription:
          "This app uses HealthKit to write your health data.",
        NSCameraUsageDescription:
          "Physiiq uses the camera to scan food barcodes and capture progress photos. For example, scan a product barcode to log it to your diary.",
        NSMicrophoneUsageDescription:
          "Physiiq uses the microphone only when recording workout or progress videos inside the app. For example, record form videos with sound for your personal review.",
      },
      icon: "./assets/images/app-icon-dark.png",
      associatedDomains: [
        "applinks:physiiq.airbridge.io",
        "applinks:physiiq.abr.ge",
      ],
    },
    android: {
      package: "com.physiiq.physiiq",
      softwareKeyboardLayoutMode: "pan",
      androidTextScale: "normal",
      versionCode: 29,
      permissions: [
        "android.permission.INTERNET",
        "android.permission.VIBRATE",
        "android.permission.SYSTEM_ALERT_WINDOW",
        "android.permission.READ_EXTERNAL_STORAGE",
        "android.permission.WRITE_EXTERNAL_STORAGE",
        "android.permission.health.READ_STEPS",
        "android.permission.health.READ_TOTAL_CALORIES_BURNED",
        "android.permission.health.READ_HEIGHT",
        "android.permission.health.READ_WEIGHT",
        "android.permission.health.READ_SLEEP",
        "android.permission.health.READ_EXERCISE",
        "android.permission.health.READ_HEART_RATE",
        "android.permission.health.READ_HEART_RATE_VARIABILITY",
        "android.permission.health.READ_RESPIRATORY_RATE",
        "android.permission.health.READ_VO2_MAX",
        "android.permission.health.READ_ACTIVE_CALORIES_BURNED",
        "android.permission.CAMERA",
        "android.permission.RECORD_AUDIO",
      ],
      googleServicesFile: "./google-services.json",
      intentFilters: [
        {
          action: "android.intent.action.VIEW",
          autoVerify: true,
          data: [
            {
              scheme: "https",
              host: "physiiq.airbridge.io",
            },
            {
              scheme: "https",
              host: "physiiq.abr.ge",
            },
            {
              scheme: "physiiq",
            },
          ],
          category: [
            "android.intent.category.DEFAULT",
            "android.intent.category.BROWSABLE",
          ],
        },
      ],
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/images/favicon.png",
    },
    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          image: "./assets/images/splash.png",
          imageWidth: 200,
          resizeMode: "contain",
          backgroundColor: "#000000",
        },
      ],
      [
        "expo-camera",
        {
          cameraPermission:
            "Physiiq uses the camera to scan food barcodes and capture progress photos. For example, scan a product barcode to log it to your diary.",
          microphonePermission:
            "Physiiq uses the microphone only when recording workout or progress videos inside the app. For example, record form videos with sound for your personal review.",
          recordAudioAndroid: true,
        },
      ],
      [
        "expo-build-properties",
        {
          android: {
            compileSdkVersion: 35,
            targetSdkVersion: 35,
            minSdkVersion: 33,
          },
        },
      ],
      "expo-health-connect",
      ["expo-apple-authentication"],

      // 👇 Dynamic Google Sign-In scheme from env
      [
        "@react-native-google-signin/google-signin",
        {
          iosUrlScheme: `com.googleusercontent.apps.${process.env.EXPO_PUBLIC_IOS_CLIENT_ID?.replace(
            ".apps.googleusercontent.com",
            ""
          )}`,
        },
      ],
      "expo-notifications",
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      router: {
        origin: false,
      },
      eas: {
        projectId: "27207907-93b9-46cb-8013-968f522a5fa3",
      },
    },
    runtimeVersion: "1.0.5",
    updates: {
      url: "https://u.expo.dev/27207907-93b9-46cb-8013-968f522a5fa3",
    },
  };
};

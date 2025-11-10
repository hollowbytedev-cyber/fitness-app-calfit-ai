import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Image,
  Platform,
  Alert,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import AppleHealthKit, {
  HealthValue,
  HealthKitPermissions,
} from "react-native-health";
import { darkColors, lightColors } from "../../constants";
import { useTheme } from "../../theme";
import { CustomText } from "../custom-text/CustomText";
const { width, height } = Dimensions.get("window");

// Define OptionItem interface
interface OptionItem {
  id: string;
  label: string;
  value: any;
}

const connectScreen = () => {
  const navigation = useNavigation();
  const [healthData, setHealthData] = useState<HealthValue[]>([]);
  const { theme }: any = useTheme(); // Get the theme
  const colors = theme === "dark" ? darkColors : lightColors; // Use the correct colors based on theme

  // State for the different types of health data
  const [userData, setUserData] = useState<{
    gender: OptionItem[];
    units: OptionItem[];
    age: OptionItem[];
    height: OptionItem[];
    weight: OptionItem[];
    [key: string]: OptionItem[];
  }>({
    gender: [],
    units: [],
    age: [],
    height: [],
    weight: [],
  });

  console.log("Constants", AppleHealthKit.Constants);

  const handleNextPress = () => {
    if (Platform.OS !== "ios") {
      Alert.alert(
        "Unsupported Platform",
        "This feature is available only on iOS."
      );
      return;
    }
    const options = {
      permissions: {
        read: [
          AppleHealthKit.Constants.Permissions.HeartRate,
          AppleHealthKit.Constants.Permissions.BiologicalSex,
          AppleHealthKit.Constants.Permissions.DateOfBirth,
          AppleHealthKit.Constants.Permissions.Height,
          AppleHealthKit.Constants.Permissions.Weight,
        ],
        write: [AppleHealthKit.Constants.Permissions.Steps],
      },
    } as HealthKitPermissions;
    AppleHealthKit.initHealthKit(options, (error: any) => {
      if (error) {
        console.log("[ERROR] Cannot grant permissions!", error);
        Alert.alert("Error", "Please enable Health permissions in Settings");
        // return;
      }

      console.log(":white_check_mark: HealthKit permissions granted");

      // Get heart rate data
      const heartRateOptions = {
        startDate: new Date(
          new Date().setDate(new Date().getDate() - 7)
        ).toISOString(),
      };

      AppleHealthKit.getHeartRateSamples(
        heartRateOptions,
        (callbackError, results) => {
          if (callbackError) {
            console.log("Error getting heart rate samples:", callbackError);
            return;
          }
          setHealthData(results);
          console.log(":bar_chart: Heart Rate Data:", results);
        }
      );

      // Get biological sex (gender)
      AppleHealthKit.getBiologicalSex({}, (error, biologyResults) => {
        if (error) {
          console.log("Error getting biological sex:", error);
          return;
        }

        let genderValue = "unknown";
        switch (biologyResults.value) {
          case 0:
            genderValue = "Not Set";
            break;
          case 1:
            genderValue = "Female";
            break;
          case 2:
            genderValue = "Male";
            break;
          case 3:
            genderValue = "Other";
            break;
        }

        const genderData: OptionItem[] = [
          {
            id: "1",
            label: "Gender",
            value: genderValue,
          },
        ];

        setUserData((prev) => ({ ...prev, gender: genderData }));
        console.log(":bar_chart: Gender Data:", genderData);
      });

      // Get date of birth (age)
      AppleHealthKit.getDateOfBirth({}, (error, dateOfBirthResults) => {
        if (error) {
          console.log("Error getting date of birth:", error);
          return;
        }

        // Calculate age from date of birth
        if (dateOfBirthResults.value) {
          const dob = new Date(dateOfBirthResults.value);
          const today = new Date();
          let age = today.getFullYear() - dob.getFullYear();
          const m = today.getMonth() - dob.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
            age--;
          }

          const ageData: OptionItem[] = [
            {
              id: "1",
              label: "Age",
              value: age,
            },
          ];

          setUserData((prev) => ({ ...prev, age: ageData }));
          console.log(":bar_chart: Age Data:", ageData);
        }
      });

      // Get height data
      AppleHealthKit.getLatestHeight({}, (error, heightResults) => {
        if (error) {
          console.log("Error getting height:", error);
          return;
        }

        const heightData: OptionItem[] = [
          {
            id: "1",
            label: "Height",
            value: heightResults.value,
          },
        ];

        setUserData((prev) => ({ ...prev, height: heightData }));
        console.log(":bar_chart: Height Data:", heightData);
      });

      // Get weight data
      AppleHealthKit.getLatestWeight({}, (error, weightResults) => {
        if (error) {
          console.log("Error getting weight:", error);
          return;
        }

        const weightData: OptionItem[] = [
          {
            id: "1",
            label: "Weight",
            value: weightResults.value,
          },
        ];

        setUserData((prev) => ({ ...prev, weight: weightData }));
        console.log(":bar_chart: Weight Data:", weightData);
      });

      // Get preferred units
      const unitData: OptionItem[] = [
        {
          id: "1",
          label: "Units",
          value: AppleHealthKit.Constants.Units,
        },
      ];

      setUserData((prev) => ({ ...prev, units: unitData }));
      console.log(":bar_chart: Available Units:", unitData);
      navigation.navigate("ConnectProgress" as never);
      // Log all health data
      console.log(":bar_chart: All Health Data:", userData);
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Apply background color */}
      <View style={styles.contentContainer}>
        <View style={styles.textContainer}>
          <CustomText style={[styles.title, { color: colors.text }]}>
            Enrich Your Fitness Experience
          </CustomText>
          <CustomText style={[styles.description, { color: colors.text }]}>
            Improve your plan with accurate activity insights by enabling CalFit
            to access detailed data from{" "}
            {Platform.OS === "ios" ? `Apple Health` : "Health Connect"}.
          </CustomText>
        </View>
        <View style={styles.imageWrapper}>
          <View style={styles.imageContainer}>
            <Image
              source={require("@/assets/images/phone.png")}
              style={styles.phoneImage}
              resizeMode="contain"
            />
            <Image
              source={require("@/assets/images/watch.png")}
              style={styles.watchImage}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: width * 0.05,
    paddingVertical: height * 0.02,
    justifyContent: "space-between",
  },
  textContainer: {
    alignItems: "center",
  },
  title: {
    fontSize: width * 0.06, //Slightly reduced font size
    fontWeight: "600",
    textAlign: "center",
    marginBottom: height * 0.02,
  },
  description: {
    fontSize: width * 0.035, //Slightly reduced font size
    textAlign: "center",
    lineHeight: width * 0.05,
    paddingHorizontal: width * 0.05,
  },
  imageWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: height * 0.03,
  },
  imageContainer: {
    position: "relative",
    width: width * 0.85,
    height: height * 0.45,
    borderRadius: 10,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  phoneImage: {
    width: width * 0.8,
    height: height * 0.8,
    zIndex: 1,
  },
  watchImage: {
    position: "absolute",
    width: width * 0.4,
    height: width * 0.53,
    right: width * -0.02,
    bottom: height * 0.008,
    zIndex: 2,
  },
  buttonContainer: {
    width: "100%",
    bottom: height * 0.005,
    borderRadius: width * 0.06,
    alignItems: "center",
  },
  nextButton: {
    paddingVertical: height * 0.015, //slightly reduced padding
    borderRadius: width * 0.06,
    width: "100%",
    backgroundColor: "#4169E1",
  },
  nextButtonText: {
    textAlign: "center",
    fontSize: width * 0.035, //Reduced font size
    color: "#FFFFFF",
  },
});

export default connectScreen;

import { CustomText } from "@/components/custom-text/CustomText";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { useThemedStyle } from "@/theme";
import React from "react";
import { styleProvider } from "./editProfile.styles";
import { CustomView } from "@/components/custom-view/CustomView";
import { BottomInputPicker } from "@/components/bottom-text-input/BottomInputPicker";
import CountryPickerComponent from "@/components/country-picker/CountryPicker";
import CustomButton from "@/components/custom-button/CustomButton";
import { useAuth } from "@/store/auth";
import { useLocalSearchParams, useRouter } from "expo-router";
import { capitalizeFirstLetter } from "@/constants/stringUtils";

const EditProfile = () => {
  const styles = useThemedStyle(styleProvider);
  const { firstName, lastName, email } = useAuth((state) => state);
  const { age, country } = useLocalSearchParams<{
    age: string;
    country: string;
  }>();
  const router = useRouter();

  return (
    <Screen screenWithDefaultHorizontalPadding>
      <PrimaryHeader title="Profile" isShowRightBtn={false} />
      <CustomView style={styles.mainContainer}>
        <CustomText textColor="gray" style={styles.title}>
          Personal Details
        </CustomText>
        <BottomInputPicker
          label="First Name"
          onValueChange={(val) => console.log("Value:", val)}
          onClose={() => console.log("Closed")}
          placeholder="Enter first name"
          initialValue={capitalizeFirstLetter(firstName ?? "") ?? ""}
          containerStyle={styles.container}
        />
         <BottomInputPicker
          label="Last Name"
          onValueChange={(val) => console.log("Value:", val)}
          onClose={() => console.log("Closed")}
          placeholder="Enter last name"
          initialValue={capitalizeFirstLetter(lastName ?? "") ?? ""}
          containerStyle={styles.container}
        />
        <BottomInputPicker
          label="Email"
          onValueChange={(val) => console.log("Value:", val)}
          onClose={() => console.log("Closed")}
          placeholder="Enter updated email"
          initialValue={email ?? ""}
          containerStyle={styles.container}
        />
        <BottomInputPicker
          label="Age"
          onValueChange={(val) => console.log("Value:", val)}
          onClose={() => console.log("Closed")}
          placeholder="Enter full name"
          initialValue={age}
          containerStyle={styles.container}
        />
        <BottomInputPicker
          label="Address"
          onValueChange={(val) => console.log("Value:", val)}
          onClose={() => console.log("Closed")}
          placeholder="Enter full name"
          initialValue="123 Screet, House No 12"
          containerStyle={styles.container}
        />
        <CountryPickerComponent
          initialCountryName={country}
          onCountrySelect={() => { }}
          containerStyle={styles.container}
          isRightArrow
          title="Country"
        />

        <BottomInputPicker
          label="Zip Code"
          onValueChange={(val) => console.log("Value:", val)}
          onClose={() => console.log("Closed")}
          placeholder="Enter full name"
          initialValue="38000"
          containerStyle={styles.container}
        />
        <CustomView style={styles.bottomContainer}>
          <CustomButton title={"Save"} onPress={() => { }} isLoading={false} />
        </CustomView>

        <CustomView style={styles.deleteAccountContainer}>
          <CustomButton
            title={"Delete Account"}
            onPress={() => router.push("/delete-account")}
            isLoading={false}
            containerStyle={styles.deleteButton}
            textStyle={styles.deleteButtonText}
          />
        </CustomView>
      </CustomView>
    </Screen>
  );
};

export default EditProfile;

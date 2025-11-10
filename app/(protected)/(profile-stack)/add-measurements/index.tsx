import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { useTheme, useThemedStyle } from "@/theme";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { styleProvider } from "./addMeasurements.styles";
import { Card } from "@/components/card/Card";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import { KeyboardAvoidingView, Platform, TextInput, TextInputProps } from "react-native";
import CustomButton from "@/components/custom-button/CustomButton";
import { useMeasurement } from "./useAddMeasurement";
import { showErrorToast, showSuccessToast } from "@/utils/toastUtils";

const inputFields = [
  { key: "neck", label: "Neck" },
  { key: "chest", label: "Chest" },
  { key: "navel", label: "Navel" },
  { key: "arms", label: "Arms" },
  { key: "foreArms", label: "Forearms" },
  { key: "thighs", label: "Thighs" },
  { key: "calves", label: "Calves" },
] as const;

const items = [
  "Use a flexible measuring tape for accurate results",
  "Take measurements on bare skin when possible",
  "Keep the tape level and snug, but not tight",
  "Measure at the same time of day for consistency",
];

type MeasurementKey = (typeof inputFields)[number]["key"];

const AddMeasurements = () => {
  const router = useRouter();
  const styles = useThemedStyle(styleProvider);
  const { addMeasurement, isLoadingAddMeasurement } = useMeasurement();
  const [data, setData] = useState<Record<MeasurementKey, string>>(
    () =>
      Object.fromEntries(inputFields.map(({ key }) => [key, ""])) as Record<
        MeasurementKey,
        string
      >
  );

  const handleSubmit = async () => {
    try {
      const rawData = {
        arms: data.arms,
        neck: data.neck,
        chest: data.chest,
        navel: data.navel,
        foreArms: data.foreArms,
        thighs: data.thighs,
        calves: data.calves,
      };
      const filteredPayload: Record<string, number> = {};

      //remove the empty string items in the payload
      for (const [key, value] of Object.entries(rawData)) {
        if (value !== "") {
          filteredPayload[key] = parseInt(value);
        }
      }

      if (Object.keys(filteredPayload).length === 0) {
        showErrorToast("Please enter at least one measurement");
        return;
      }

      await addMeasurement(filteredPayload);

      showSuccessToast("Measurements saved!");
      router.back();
    } catch (error) {}
  };

  return (
    <Screen
      screenWithDefaultHorizontalPadding
      containerStyle={styles.mainContainer}
      ignoreBottomInsets
    >
      <PrimaryHeader title="Add Measurements" isShowRightBtn={false} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <CustomScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.contentContainer}
        >
          <Card removeShadow innerContainerStyle={styles.cardContainer}>
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.title}
            >
              Measurement Tips
            </CustomText>

            <CustomText type="medium" textColor="gray">
              {items.map((item, index) => (
                // Use "\u2022" for bullet and "\n" for new line
                <CustomText key={index} type="medium" style={styles.items}>
                  {"\u2022"} {item}
                  {index !== items?.length - 1 && "\n"}
                </CustomText>
              ))}
            </CustomText>
          </Card>

          <Card
            removeShadow
            innerContainerStyle={[styles.cardContainer, styles.secondContainer]}
          >
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              style={styles.title}
            >
              Body Measurements
            </CustomText>
            {inputFields.map(({ key, label }, index) => (
              <MeasurementInputRow
                key={key}
                label={label}
                value={data[key]}
                onChange={(val) => {
                  if (/^\d*\.?\d*$/.test(val)) {
                    setData((prev) => ({ ...prev, [key]: val }));
                  }
                }}
                unit="inches"
                noBottomBorder={inputFields.length - 1 === index}
              />
            ))}
          </Card>
        </CustomScrollView>
      </KeyboardAvoidingView>
      <CustomView style={styles.bottomContainer}>
        <CustomButton
          title="Save"
          onPress={handleSubmit}
          isLoading={isLoadingAddMeasurement}
        />
      </CustomView>
    </Screen>
  );
};

export default AddMeasurements;

type MeasurementInputRowProps = {
  label: string;
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
  unit?: string;
  containerStyle?: any;
  keyboardType?: TextInputProps["keyboardType"];
  noBottomBorder?: boolean;
};

export const MeasurementInputRow: React.FC<MeasurementInputRowProps> = ({
  label,
  value,
  onChange,
  placeholder = "0.0",
  unit = "inches",
  keyboardType = "numeric",
  noBottomBorder,
}) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView
      row
      spaceBetween
      centerContentVertically
      style={[styles.container, noBottomBorder && styles.borderBottomWidth]}
    >
      <CustomText type="secondaryDefault">{label}</CustomText>
      <CustomView row centerContentVertically>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          keyboardType={keyboardType}
          style={styles.input}
          placeholderTextColor={theme.pallet.gray400}
        />
        <CustomText textColor="gray">{unit}</CustomText>
      </CustomView>
    </CustomView>
  );
};

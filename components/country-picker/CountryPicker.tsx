import { useThemedStyle } from "@/theme";
import React, { useState } from "react";
import { TextStyle, View, ViewStyle } from "react-native";
import type { Country, CountryCode } from "react-native-country-picker-modal";
import CountryPicker from "react-native-country-picker-modal";
import SelectContainer from "../select-container/SelectContainer";
import { styleProvider } from "./countrypicker.styles";
import { CustomView } from "../custom-view/CustomView";
import ErrorText from "../error-text/ErrorText";

export interface CountryPickerProps {
  initialCountryCode?: CountryCode;
  initialCountryName?: string;
  onCountrySelect: (countryName: string) => void;
  containerStyle?: ViewStyle;
  isRightArrow?: boolean;
  title?: string;
  error?: string;
  titleStyle?: TextStyle;
}

const CountryPickerComponent: React.FC<CountryPickerProps> = ({
  initialCountryCode = "FR",
  initialCountryName,
  onCountrySelect,
  containerStyle,
  isRightArrow,
  title,
  error,
  titleStyle,
  mainContainerStyle
}) => {
  const styles = useThemedStyle(styleProvider);

  const [countryCode, setCountryCode] =
    useState<CountryCode>(initialCountryCode);
  const [isPickerVisible, setIsPickerVisible] = useState(false); // Track visibility of picker
  const [selectedCountryName, setSelectedCountryName] = useState<string>(
    initialCountryName ?? "Country"
  );

  const onSelect = (selectedCountry: Country) => {
    setCountryCode(selectedCountry.cca2);
    setSelectedCountryName(selectedCountry?.name as string);
    onCountrySelect(selectedCountry?.name as string);
    setIsPickerVisible(false);
  };

  return (
    <View style={[styles.container, mainContainerStyle]}>
      {/* The country name will appear here */}
      <SelectContainer
        title={isRightArrow ? title : selectedCountryName}
        titleStyle={titleStyle}
        onPress={() => setIsPickerVisible(true)}
        containerStyle={containerStyle}
        arrowType={isRightArrow ? "right" : "bottom"}
        rightLabel={isRightArrow ? selectedCountryName : undefined}
      />

      {/* CountryPicker modal is visible only when isPickerVisible is true */}
      {isPickerVisible && (
        <CountryPicker
          countryCode={countryCode}
          withFilter={true}
          withFlag={true}
          withCountryNameButton={false}
          withAlphaFilter={true}
          withCallingCode={false}
          withEmoji={true}
          onSelect={onSelect}
          visible={isPickerVisible}
          onClose={() => setIsPickerVisible(false)}
        />
      )}
      {error && (
        <CustomView>
          <ErrorText error={error} style={styles.error} />
        </CustomView>
      )}
    </View>
  );
};

export default CountryPickerComponent;

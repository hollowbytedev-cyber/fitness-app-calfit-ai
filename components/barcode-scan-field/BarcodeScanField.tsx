import { SVG } from "@/assets/svg/RootSVG";
import { useThemedStyle } from "@/theme";
import React from "react";
import { TouchableOpacity, ViewStyle } from "react-native";
import { useCamera } from "../camera/CameraProvider";
import { ScanResult } from "../camera/cameraTypes";
import { CustomText } from "../custom-text/CustomText";
import { styleProvider } from "./barcodeScanField.styles";
import { CustomView } from "../custom-view/CustomView";
import ErrorText from "../error-text/ErrorText";
import { InputTitle } from "../input-title/InputTitle";
import { handlePremiumFeature } from "@/utils/subscriptionCheck";

export interface BarcodeScanFieldProps {
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  error?: string;
  title?: string;
  required?: boolean;
  containerStyle?: ViewStyle;
}

export const BarcodeScanField: React.FC<BarcodeScanFieldProps> = ({
  value,
  onChange,
  placeholder = "Tap to scan barcode",
  error,
  title,
  required,
  containerStyle,
}) => {
  const styles = useThemedStyle(styleProvider);
  const { startScan } = useCamera();

  const handleBarcodeScan = async () => {
    try {
      await handlePremiumFeature(async () => {
        const result: ScanResult | null = await startScan("barcode");
        if (result?.data) {
          onChange(parseInt(result.data).toString());
        }
      });
    } catch (error) {
      console.error("Error during scan:", error);
      onChange(null);
    }
  };

  return (
    <CustomView style={containerStyle}>
      {title && (
        <InputTitle
          title={title}
          containerStyle={styles.titleContainer}
          required={required}
        />
      )}
      <TouchableOpacity onPress={handleBarcodeScan} style={styles.container}>
        <CustomText style={value ? styles.barcodeText : styles.placeholder}>
          {value || placeholder}
        </CustomText>
        <SVG.Scan style={styles.scanIcon} />
      </TouchableOpacity>
      {error && (
        <CustomView>
          <ErrorText error={error} style={styles.error} />
        </CustomView>
      )}
    </CustomView>
  );
};

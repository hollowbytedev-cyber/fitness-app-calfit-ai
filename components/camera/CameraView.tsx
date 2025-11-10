import { useThemedStyle } from "@/theme";
import {
  BarcodeScanningResult,
  BarcodeType,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { styleProvider } from "./camerView.styles";

type CameraMode = "qr" | "barcode" | "image";

type CameraViewProps = {
  mode: CameraMode;
  onScan: (result: BarcodeScanningResult) => void;
  onClose: () => void;
};

const CameraComponent: React.FC<CameraViewProps> = ({
  mode,
  onScan,
  onClose,
}) => {
  const styles = useThemedStyle(styleProvider);
  const cameraRef = useRef<CameraView>(null);

  const [flash, setFlash] = useState<"off" | "on">("off");
  const [torchEnabled, setTorchEnabled] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  const handleBarCodeScanned = (result: BarcodeScanningResult) =>
    onScan(result);

  const toggleFlash = () => setFlash((prev) => (prev === "off" ? "on" : "off"));
  const toggleTorch = () => setTorchEnabled((prev) => !prev);

  const getBarCodeTypes = (): BarcodeType[] => {
    switch (mode) {
      case "qr":
        return ["qr"];
      case "barcode":
        return [
          "aztec",
          "codabar",
          "code39",
          "code93",
          "code128",
          "datamatrix",
          "ean8",
          "ean13",
          "itf14",
          "pdf417",
          "upc_a",
          "upc_e",
        ];
      default:
        return [];
    }
  };

  const renderPermissionView = () => (
    <View style={styles.permissionContainer}>
      <Text style={styles.permissionText}>Camera permission is required.</Text>
      <TouchableOpacity
        style={styles.permissionButton}
        onPress={requestPermission}
      >
        <Text style={styles.permissionButtonText}>Grant Permission</Text>
      </TouchableOpacity>
    </View>
  );

  const renderCorner = (
    position: "topLeft" | "topRight" | "bottomLeft" | "bottomRight"
  ) => {
    const isQR = mode === "qr";
    const size = isQR ? 30 : 40;
    const verticalPos = isQR ? "35%" : "30%";
    const horizontalPos = isQR ? "25%" : "10%";

    const dynamicStyle: ViewStyle = {
      width: size,
      height: size,
      ...(position.includes("top")
        ? { top: verticalPos }
        : { bottom: verticalPos }),
      ...(position.includes("Left")
        ? { left: horizontalPos }
        : { right: horizontalPos }),
      ...(position === "topLeft" && { borderLeftWidth: 4, borderTopWidth: 4 }),
      ...(position === "topRight" && {
        borderRightWidth: 4,
        borderTopWidth: 4,
      }),
      ...(position === "bottomLeft" && {
        borderLeftWidth: 4,
        borderBottomWidth: 4,
      }),
      ...(position === "bottomRight" && {
        borderRightWidth: 4,
        borderBottomWidth: 4,
      }),
    };

    return <View style={[styles.base, dynamicStyle]} />;
  };

  const renderScannerOverlay = () => {
    if (mode === "image") return null;

    return (
      <View style={styles.overlayContainer}>
        {renderCorner("topLeft")}
        {renderCorner("topRight")}
        {renderCorner("bottomLeft")}
        {renderCorner("bottomRight")}
      </View>
    );
  };

  if (!permission) return <View style={styles.permissionContainer} />;
  if (!permission.granted) return renderPermissionView();

  return (
    <CameraView
      ref={cameraRef}
      style={styles.camera}
      facing="back"
      barcodeScannerSettings={{ barcodeTypes: getBarCodeTypes() }}
      enableTorch={torchEnabled}
      flash={flash}
      onBarcodeScanned={mode !== "image" ? handleBarCodeScanned : undefined}
    >
      <View style={styles.controlsContainer}>
        <TouchableOpacity style={styles.button} onPress={onClose}>
          <Text style={styles.buttonText}>✕</Text>
        </TouchableOpacity>

        {mode !== "image" && (
          <>
            {/* <TouchableOpacity style={styles.button} onPress={toggleFlash}>
              <Text style={styles.buttonText}>
                {flash === "on" ? "⚡️" : "⚡"}
              </Text>
            </TouchableOpacity> */}
            <TouchableOpacity style={styles.button} onPress={toggleTorch}>
              <Text style={styles.buttonText}>
                {torchEnabled ? "🔆" : "🔦"}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
      {mode === "image" && (
        <View style={styles.imageModeOverlay}>
          <Text style={styles.instructionText}>Take a picture</Text>
        </View>
      )}
      {renderScannerOverlay()}
    </CameraView>
  );
};

export default CameraComponent;

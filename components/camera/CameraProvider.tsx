import React, { createContext, useContext, useState } from "react";
import { Camera } from "expo-camera";
import { View, StyleSheet, Dimensions } from "react-native";
import CameraView from "./CameraView";
import { CameraContextType, CameraMode, ScanResult } from "./cameraTypes";

const CameraContext = createContext<CameraContextType | undefined>(undefined);

export const CameraProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isPermissionGranted, setIsPermissionGranted] = useState(false);
  const [isCameraVisible, setIsCameraVisible] = useState(false);
  const [currentMode, setCurrentMode] = useState<CameraMode>("barcode");
  const [scanResolver, setScanResolver] = useState<
    (result: ScanResult | null) => void
  >(() => {});

  const checkPermission = async (): Promise<boolean> => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    const granted = status === "granted";
    setIsPermissionGranted(granted);
    return granted;
  };

  const startScan = async (mode: CameraMode): Promise<ScanResult | null> => {
    setCurrentMode(mode);
    const hasPermission = isPermissionGranted || (await checkPermission());
    if (!hasPermission) return null;

    return new Promise((resolve) => {
      setScanResolver(() => resolve);
      setIsCameraVisible(true);
    });
  };

  const handleScan = (result: ScanResult) => {
    scanResolver(result);
    setIsCameraVisible(false);
  };

  const handleClose = () => {
    scanResolver(null);
    setIsCameraVisible(false);
  };

  return (
    <CameraContext.Provider
      value={{ startScan, isPermissionGranted, checkPermission }}
    >
      {children}

      {isCameraVisible && (
        <View style={StyleSheet.absoluteFillObject}>
          <CameraView
            mode={currentMode}
            onScan={handleScan}
            onClose={handleClose}
          />
        </View>
      )}
    </CameraContext.Provider>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: "red", // solid black, avoids semi-transparent overlay
  },
});

export const useCamera = (): CameraContextType => {
  const context = useContext(CameraContext);
  if (!context) {
    throw new Error("useCamera must be used within a CameraProvider");
  }
  return context;
};

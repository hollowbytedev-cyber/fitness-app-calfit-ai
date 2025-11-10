import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    camera: {
      flex: 1,
    },
    controlsContainer: {
      position: "absolute",
      top: 40,
      right: 20,
      flexDirection: "column",
      alignItems: "flex-end",
    },
    button: {
      backgroundColor: "rgba(0,0,0,0.5)",
      borderRadius: 25,
      width: 50,
      height: 50,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 10,
    },
    buttonText: {
      color: "white",
      fontSize: 24,
    },
    imageModeOverlay: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    instructionText: {
      color: "white",
      fontSize: 20,
      backgroundColor: "rgba(0,0,0,0.5)",
      padding: 10,
      borderRadius: 5,
    },
    permissionContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    permissionText: {
      fontSize: 16,
      marginBottom: 10,
    },
    permissionButton: {
      padding: 10,
      backgroundColor: "#007AFF",
      borderRadius: 5,
    },
    permissionButtonText: {
      color: "white",
      fontSize: 16,
    },
    overlayContainer: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: "center",
      alignItems: "center",
    },
    base: {
      position: "absolute",
      borderColor: "#00FF00",
      borderWidth: 0,
    },
    cornerBorders: {
      borderWidth: 0,
    },
  });
};

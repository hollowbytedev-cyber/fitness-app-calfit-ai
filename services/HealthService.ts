// Forward to correct platform file
import { Platform } from "react-native";

let service;

if (Platform.OS === "ios") {
  service = require("./HealthService.ios");
} else {
  service = require("./HealthService.android");
}

export const requestHealthPermissions = service.requestHealthPermissions;
export type UserData = typeof service.UserData;

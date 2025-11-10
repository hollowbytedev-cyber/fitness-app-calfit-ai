export type CameraMode = "barcode" | "qr" | "image";

export type ScanResult = {
  imageUri(imageUri: any): unknown;
  type: string;
  data: string;
};

export type CameraContextType = {
  startScan: (mode: CameraMode) => Promise<ScanResult | null>;
  isPermissionGranted: boolean;
  checkPermission: () => Promise<boolean>;
};

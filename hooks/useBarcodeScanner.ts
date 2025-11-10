// src/hooks/useBarcodeScanner.ts
import { getBarcodeScanApi, getCustomFoodListApi } from "@/api/apiFunctions";
import { useCamera } from "@/components/camera/CameraProvider";
import { ScanResult } from "@/components/camera/cameraTypes";
import { apiKeys } from "@/constants/apiRoutes";
import { screenRoutes } from "@/constants/screenRoutes";
import { formatUTCDate } from "@/utils/dateUtils";
import { showErrorToast } from "@/utils/toastUtils";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

// IMPROVEMENT: Move this inside the hook to prevent stale date on components
// that stay mounted past midnight.
// const todayDate = format(new Date(), "yyyy-MM-dd");

export const useBarcodeScanner = (selectedDate?: string) => {
  // IMPROVEMENT: Generate the fallback date just-in-time.
  const date = selectedDate ?? format(new Date(), "yyyy-MM-dd");
  const router = useRouter();
  const { startScan } = useCamera();

  const [barcodeScanState, setBarcodeScanState] = useState<{
    barcode?: number;
    customBarcode?: number;
    scanTrigger: number;
  }>({ scanTrigger: 0 });
  const { data: customBarcodeData, isLoading: customBarcodeLoading } = useQuery(
    {
      queryKey: [apiKeys.CUSTOM_BAR_CODE, barcodeScanState.customBarcode],
      queryFn: () =>
        getCustomFoodListApi(undefined, barcodeScanState.customBarcode),
      enabled: !!barcodeScanState.customBarcode,
    }
  );

  const { data: barCodeData, isLoading: isLoadingBarCodeData } = useQuery({
    queryKey: [apiKeys.BARCODE, barcodeScanState.barcode],
    queryFn: () => getBarcodeScanApi(barcodeScanState.barcode),
    enabled: !!barcodeScanState.barcode,
  });

  useEffect(() => {
    if (barcodeScanState.barcode === undefined) return;

    // This function will perform a complete reset of the scan-related state.
    const resetScanState = () => {
      setBarcodeScanState((prev) => ({
        ...prev,
        barcode: undefined,
        customBarcode: undefined, // Also clear customBarcode for robustness
      }));
    };

    if (barCodeData === "0") {
      // Hand-off to the custom barcode query
      setBarcodeScanState((prev) => ({
        ...prev,
        barcode: undefined,
        customBarcode: prev.barcode, // prev.barcode still holds the scanned value here
      }));
      return;
    }

    if (barCodeData) {
      router.push({
        pathname: screenRoutes.ADD_MEAL,
        params: {
          mealId: barCodeData,
          // mealType: "breakfast",
          dateCreated: date,
        },
      });
      // FIX: Perform a full reset, not just on the 'barcode' property.
      resetScanState();
    }
  }, [barCodeData, barcodeScanState.scanTrigger, date, router]); // Added missing dependencies

  useEffect(() => {
    if (barcodeScanState.customBarcode === undefined) return;

    const item = customBarcodeData?.data?.food_details?.[0];

    // This function ensures both barcode fields are cleared after this flow.
    const resetCustomScanState = () => {
      setBarcodeScanState((prev) => ({
        ...prev,
        barcode: undefined, // Although likely already undefined, this is safer
        customBarcode: undefined,
      }));
    };

    if (customBarcodeData && !item) {
      showErrorToast("Food Item not found!");
      router.push({
        pathname: screenRoutes.ADD_FOOD,
        params: {
          selectedDate: date,
          // mealType: "breakfast",
        },
      });
      resetCustomScanState();
      return;
    }

    if (item) {
      const customFoodData = {
        mealId: item.id,
        name: item.food_name,
        numberOfServings: item.number_of_serving,
        servingSize: item.serving_size,
        // mealType: "breakfast",
        totalMealCalories: item?.total_calroies / item.number_of_serving,
        proteinIntake: item?.protein / item.number_of_serving,
        fatsIntake: item?.fats / item.number_of_serving,
        carbsIntake: item?.carbs / item.number_of_serving,
        fiberIntake: item?.fiber / item.number_of_serving,
        sugarIntake: item?.sugar / item.number_of_serving,
        saturatedFatIntake: item?.saturated_fat / item.number_of_serving,
        polyunsaturatedFatIntake:
          item?.polyunsaturated_fat / item.number_of_serving,
        transFatIntake: item?.trans_fat / item.number_of_serving,
        cholesterolIntake: item?.cholesterol / item.number_of_serving,
        sodiumIntake: item?.sodium / item.number_of_serving,
        potassiumIntake: item?.potassium / item.number_of_serving,
        vitaminAIntake: item?.vitamin_a / item.number_of_serving,
        vitaminCIntake: item?.vitamin_c / item.number_of_serving,
        calciumIntake: item?.calcium / item.number_of_serving,
        ironIntake: item?.iron / item.number_of_serving,
      };
      router.push({
        pathname: screenRoutes.ADD_MEAL,
        params: {
          brandName: item?.brand_name ?? null,
          mealId: item.id,
          title: item.food_name,
          // mealType: "breakfast",
          dateCreated: date,
          customFoodData: JSON.stringify(customFoodData),
          skipApiCall: "true",
        },
      });
      // FIX: Use the more robust reset function.
      resetCustomScanState();
    }
  }, [customBarcodeData, barcodeScanState.scanTrigger, date, router]); // Added missing dependencies

  const handleBarcodeScan = async () => {
    try {
      const result: ScanResult | null = await startScan("barcode");
      if (result?.data) {
        setBarcodeScanState((prev) => ({
          barcode: parseInt(result.data),
          customBarcode: undefined, // This is correctly reset here
          scanTrigger: prev.scanTrigger + 1,
        }));
      }
    } catch (error) {
      setBarcodeScanState((prev) => ({
        ...prev,
        barcode: undefined,
        customBarcode: undefined, // This is also correctly reset here
      }));
      console.error("Error during scan:", error);
    }
  };

  return {
    handleBarcodeScan,
    customBarcodeLoading: customBarcodeLoading,
  };
};

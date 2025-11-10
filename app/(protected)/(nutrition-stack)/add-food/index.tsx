import { FoodEntry } from "@/api/apiFunctions";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomKeyboardAwareScrollView } from "@/components/custom-keyboard-aware-scroll-view/CustomKeyboardAwareScrollView";
import { CustomView } from "@/components/custom-view/CustomView";
import ControlledTextInput from "@/components/form-wrappers/ControlledTextInput";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { addFoodSchema } from "@/constants/validationSchema";
import { useThemedStyle } from "@/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { styleProvider } from "./addFood.styles";
import { useAddFood } from "./useAddFood";
import { formatServingSize } from "@/constants/stringUtils";
import { screenRoutes } from "@/constants/screenRoutes";
import ControlledBarcodeScanField from "@/components/form-wrappers/ControlledBarcodeScanField";
import { KeyboardAvoidingView, Platform } from "react-native";

type FormData = z.infer<typeof addFoodSchema>;

const initialValues: FoodEntry = {
  food_name: "",
  serving_size: "",
  number_of_serving: 0,
  brand_name: "",
  barcode_id: "",
  carbs: 0,
  fats: 0,
  saturated_fat: 0,
  polyunsaturated_fat: 0,
  trans_fat: 0,
  cholesterol: 0,
  sodium: 0,
  potassium: 0,
  total_calroies: 0,
  sugar: 0,
  protein: 0,
  vitamin_a: 0,
  vitamin_c: 0,
  calcium: 0,
  iron: 0,
  fiber: 0,
};

const AddFood = () => {
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();
  const { addFoodLoading, handleAddFood } = useAddFood();

  const methods = useForm<FormData>({
    resolver: zodResolver(addFoodSchema),
    defaultValues: initialValues,
  });
  const { mealType, selectedDate } = useLocalSearchParams<{
    mealType: string;
    selectedDate: string;
  }>();

  const handleSubmit = async () => {
    try {
      await methods.handleSubmit(async (values) => {
        console.log("Submitted values:", {
          ...values,
          serving_size: formatServingSize(values.serving_size),
        });
        const body = {
          ...values,
          serving_size: formatServingSize(values.serving_size),
        };
        // if (values.barcode_id) {
        //   values.barcode_id = parseInt(values.barcode_id);
        // }
        const result = await handleAddFood(body as FoodEntry);
        console.log("result----->", result);
        const {
          food_detail: {
            _id,
            food_name,
            number_of_serving,
            serving_size,
            brand_name,
            total_calroies,
            protein,
            fats,
            carbs,
            fiber,
            sugar,
            saturated_fat,
            polyunsaturated_fat,
            trans_fat,
            cholesterol,
            sodium,
            potassium,
            vitamin_a,
            vitamin_c,
            calcium,
            iron,
          },
        } = result;

        const params: Record<string, string | boolean> = {
          mealId: _id,
          title: food_name,
          mealType: mealType || "",
          dateCreated: selectedDate,
          brandName: brand_name,
          skipApiCall: true,
        };

        params.customFoodData = JSON.stringify({
          mealId: _id,
          name: food_name,
          numberOfServings: number_of_serving,
          servingSize: serving_size,
          totalMealCalories: total_calroies
            ? total_calroies / number_of_serving
            : 0,
          proteinIntake: protein ? protein / number_of_serving : 0,
          fatsIntake: fats ? fats / number_of_serving : 0,
          carbsIntake: carbs ? carbs / number_of_serving : 0,
          fiberIntake: fiber ? fiber / number_of_serving : 0,

          sugarIntake: sugar ? sugar / number_of_serving : 0,
          saturatedFatIntake: saturated_fat
            ? saturated_fat / number_of_serving
            : 0,
          polyunsaturatedFatIntake: polyunsaturated_fat
            ? polyunsaturated_fat / number_of_serving
            : 0,
          transFatIntake: trans_fat ? trans_fat / number_of_serving : 0,
          cholesterolIntake: cholesterol ? cholesterol / number_of_serving : 0,
          sodiumIntake: sodium ? sodium / number_of_serving : 0,
          potassiumIntake: potassium ? potassium / number_of_serving : 0,
          vitaminAIntake: vitamin_a ? vitamin_a / number_of_serving : 0,
          vitaminCIntake: vitamin_c ? vitamin_c / number_of_serving : 0,
          calciumIntake: calcium ? calcium / number_of_serving : 0,
          ironIntake: iron ? iron / number_of_serving : 0,
        });

        console.log("params------>", params);

        router.push({
          pathname: screenRoutes.ADD_MEAL,
          params,
        });
      })();
    } catch (error: any) {
      console.log("Submission error:", error);
    }
  };

  return (
    <Screen screenWithDefaultHorizontalPadding ignoreBottomInsets>
      <PrimaryHeader isShowRightBtn={false} title="Create Food" />
      <FormProvider {...methods}>
        <KeyboardAvoidingView 
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          // keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
        >
          <CustomKeyboardAwareScrollView style={styles.scrollView}>
            <ControlledTextInput
              name="food_name"
              placeholder="Food Name"
              title="Food Name"
              containerStyle={styles.input}
              required
            />

            <ControlledTextInput
              name="serving_size"
              placeholder="Serving Size (e.g. 100g)"
              title="Serving Size (e.g. 100g)"
              containerStyle={styles.halfInput}
              required
            />
            <ControlledTextInput
              name="number_of_serving"
              placeholder="No. of Servings"
              title="No. of Servings"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
              required
            />
            <ControlledTextInput
              name="brand_name"
              placeholder="Brand Name"
              title="Brand Name"
              containerStyle={styles.halfInput}
            />
            <ControlledBarcodeScanField
              name="barcode_id"
              containerStyle={styles.halfInput}
              title="Scan Your Food's Barcode"
            />

            <ControlledTextInput
              name="carbs"
              placeholder="Carbs (g)"
              title="Carbs (g)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
            <ControlledTextInput
              name="fats"
              placeholder="Fats (g)"
              title="Fats (g)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />

            <ControlledTextInput
              name="saturated_fat"
              placeholder="Saturated Fat (g)"
              title="Saturated Fat (g)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
            <ControlledTextInput
              name="polyunsaturated_fat"
              placeholder="Polyunsaturated Fat (g)"
              title="Polyunsaturated Fat (g)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />

            <ControlledTextInput
              name="trans_fat"
              placeholder="Trans Fat (g)"
              title="Trans Fat (g)"
              keyboardType="numeric"
              containerStyle={styles.input}
            />

            <ControlledTextInput
              name="cholesterol"
              placeholder="Cholesterol (mg)"
              title="Cholesterol (mg)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
            <ControlledTextInput
              name="sodium"
              placeholder="Sodium (mg)"
              title="Sodium (mg)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />

            <ControlledTextInput
              name="potassium"
              placeholder="Potassium (mg)"
              title="Potassium (mg)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
            <ControlledTextInput
              name="total_calroies"
              placeholder="Total Calories"
              title="Total Calories"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />

            <ControlledTextInput
              name="sugar"
              placeholder="Sugar (g)"
              title="Sugar (g)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
            <ControlledTextInput
              name="protein"
              placeholder="Protein (g)"
              title="Protein (g)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />

            <ControlledTextInput
              name="vitamin_a"
              placeholder="Vitamin A (%)"
              title="Vitamin A (%)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
            <ControlledTextInput
              name="vitamin_c"
              placeholder="Vitamin C (%)"
              title="Vitamin C (%)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />

            <ControlledTextInput
              name="calcium"
              placeholder="Calcium (mg)"
              title="Calcium (mg)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
            <ControlledTextInput
              name="iron"
              placeholder="Iron (%)"
              title="Iron (%)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
            <ControlledTextInput
              name="fiber"
              placeholder="Fiber (g)"
              title="Fiber (g)"
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
          </CustomKeyboardAwareScrollView>
          <CustomView style={styles.bottomContainer}>
            <CustomButton
              title="Save Food"
              onPress={handleSubmit}
              isLoading={addFoodLoading}
            />
          </CustomView>
        </KeyboardAvoidingView>
      </FormProvider>
    </Screen>
  );
};

export default AddFood;

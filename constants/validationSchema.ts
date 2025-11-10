import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-zA-Z]/, "Password must contain at least one letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export const signupSchema = z
  .object({
    firstName: z
      .string({ required_error: "First name is required" })
      .min(1, "First name is required"),
    lastName: z
      .string({ required_error: "Last name is required" })
      .min(1, "Last name is required"),
    // country: z
    //   .string({ required_error: "Country is required" })
    //   .min(1, "Country is required"),
    email: z.string().email("Please enter a valid email"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-zA-Z]/, "Password must contain at least one letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string({
      required_error: "Please confirm your password",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // error will show on confirmPassword field
  });

// const servingSizeSchema = z
//   .string({ required_error: "Required" })
//   .min(1, "Required")
//   .regex(/^\d+(\.\d+)?\s[a-zA-Z]+$/, {
//     message: "Must be in format like '1 egg', '1 oz', or '1 kg'",
//   });
const servingSizeSchema = z
  .string({ required_error: "Required" })
  .min(1, "Required")
  .regex(/^\d+(\.\d+)?\s?[a-zA-Z]+$/, {
    message: "Must be in format like '1egg', '1 egg', '1oz', or '1 oz'",
  });

export const addFoodSchema = z.object({
  food_name: z
    .string({
      required_error: "Required",
    })
    .min(1, "Required"),
  serving_size: servingSizeSchema,
  number_of_serving: z
    .number({ required_error: "Required" })
    .min(1, "Required"),
  brand_name: z.string().optional(),
  barcode_id: z.string().optional(),
  carbs: z.number({ required_error: "Required" }).optional(),
  fats: z.number().optional(),
  saturated_fat: z.number().optional(),
  polyunsaturated_fat: z.number().optional(),
  trans_fat: z.number().optional(),
  cholesterol: z.number().optional(),
  sodium: z.number().optional(),
  potassium: z.number().optional(),
  total_calroies: z.number().optional(),
  sugar: z.number().optional(),
  protein: z.number().optional(),
  vitamin_a: z.number().optional(),
  vitamin_c: z.number().optional(),
  calcium: z.number().optional(),
  iron: z.number().optional(),
  fiber: z.number().optional(),
});

const optionSchema = z.object({
  label: z.string(),
  value: z.string(),
});

const questionSchema: z.ZodType<any> = z.lazy(() =>
  z.object({
    id: z.string(),
    type: z.union([z.literal("text"), z.literal("singleselect")]),
    label: z.string().nullable(),
    placeholder: z.string().nullable(),
    required: z.boolean(),
    options: z.array(optionSchema).nullable(),
    conditional_followup: z
      .object({
        trigger_value: z.string(),
        question: questionSchema, // recursion!
      })
      .nullable(),
  })
);

const sectionSchema = z.object({
  _id: z.string(),
  title: z.string(),
  questions: z.array(questionSchema),
  created_at: z.string(), // or z.coerce.date() if needed
});

export const weeklyCheckInSchema = z.array(sectionSchema);

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string({ required_error: "Current password is required" })
      .min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-zA-Z]/, "Password must contain at least one letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmNewPassword: z.string({
      required_error: "Please confirm your new password",
    }),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "New passwords do not match",
    path: ["confirmNewPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password",
    path: ["newPassword"],
  });

export const weightSchema = z.object({
  weight: z
    .number({
      required_error: "Weight is required",
      invalid_type_error: "Please enter a valid number",
    })
    .positive("Weight must be greater than 0")
    .min(1, "Weight must be at least 1")
    .max(1000, "Weight cannot exceed 1000"),
});
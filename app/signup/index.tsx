import AuthHeader from "@/components/auth-header/AuthHeader";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomKeyboardAwareScrollView } from "@/components/custom-keyboard-aware-scroll-view/CustomKeyboardAwareScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import ControlledCountryPicker from "@/components/form-wrappers/ControlledCountryPicker";
import ControlledTextInput from "@/components/form-wrappers/ControlledTextInput";
import { Screen } from "@/components/screen/Screen";
import { screenRoutes } from "@/constants/screenRoutes";
import { signupSchema } from "@/constants/validationSchema";
import { useThemedStyle } from "@/theme";
import { showSuccessToast } from "@/utils/toastUtils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { styleProvider } from "./signup.styles";
import { useSignup } from "./useSignup";

type SignupFormData = z.infer<typeof signupSchema>;
const initialValues = {
  firstName: "",
  lastName: "",
  // country: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const SignUp = () => {
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();
  const { loading, handleSignup } = useSignup();

  // Auth store
  // const { login, forgotPassword, isLoading, error, isLoggedIn } =
  //   useAuthUserStore();

  const methods = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: initialValues,
  });

  const handleSubmit = async () => {
    try {
      await methods.handleSubmit(async (values) => {
        console.log("TEST------>", {
          firstName: values.firstName,
          lastName: "",
          // country: values.country,
          email: values.email,
          password: values.password,
        });
        await handleSignup({
          firstName: values.firstName,
          lastName: values.lastName,
          // country: values.country,
          email: values.email,
          password: values.password,
        });
        showSuccessToast(
          "We sent a 6-digit code to your email. Please verify your account."
        );

        router.push({ pathname: screenRoutes.VERIFY_OTP, params: { email: values.email, password: values.password, flow: 'signup' } });

        console.log(values);
      })();
    } catch (error) {
      console.log("error----->", error);
    }
  };
  // const selectedCountry = methods.watch("country");
  // console.log("country--->", selectedCountry);
  return (
    <Screen ignoreTopInsets containerStyle={styles.container}>
      <CustomKeyboardAwareScrollView>
        <AuthHeader />
        <CustomText type="title" style={styles.title}>
          Create Account
        </CustomText>
        <CustomText type="subtext">
          Enter your details to sign up to your account
        </CustomText>
        <FormProvider {...methods}>
          <CustomView style={styles.inputContainer}>
            <ControlledTextInput
              name="firstName"
              placeholder="First Name"
              autoCapitalize="none"
            />
            <ControlledTextInput
              name="lastName"
              placeholder="Last Name"
              autoCapitalize="none"
              containerStyle={styles.input}
            />
            {/* <ControlledCountryPicker
              name="country"
              containerStyle={styles.input}
              titleStyle={!!!selectedCountry ? styles.placeholder : {}}
            /> */}
            <ControlledTextInput
              name="email"
              placeholder="Your Email"
              keyboardType="email-address"
              autoCapitalize="none"
              containerStyle={styles.input}
            />

            <ControlledTextInput
              name="password"
              placeholder="Your Password"
              type="password"
              containerStyle={styles.input}
            />
            <ControlledTextInput
              name="confirmPassword"
              placeholder="Confirm Password"
              type="password"
              containerStyle={styles.input}
            />

            <CustomButton
              title="Sign Up"
              onPress={handleSubmit}
              containerStyle={styles.signup}
              isLoading={loading}
            />
          </CustomView>
        </FormProvider>
      </CustomKeyboardAwareScrollView>
      {/* <CustomView style={styles.bottomContainer}>
        <CustomText textAlignment="center" type="subtext">
          Or Use Other Options
        </CustomText>

        <SocialSignInButton type="google" onPress={() => {}} />
        <SocialSignInButton type="apple" onPress={() => {}} />
      </CustomView> */}
    </Screen>
  );
};

export default SignUp;

import { Platform } from "react-native";
import * as AppleAuthentication from "expo-apple-authentication";
import { supabase } from "./supabase";
import { ROLES } from "@/utils/constants";

export const signInWithApple = async () => {
  if (Platform.OS !== "ios") {
    console.log("Apple Sign-in is only available on iOS.");
    return null;
  }

  try {
    const credential = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
    });
    console.log("credential", credential);

    if (credential.identityToken) {
      const { error, data } = await supabase.auth.signInWithIdToken({
        provider: "apple",
        token: credential.identityToken,
      });

      if (error) {
        console.error("Supabase sign in error:", error.message);
        return null;
      }

      // Build update object only with values that exist
      const updateData: Record<string, any> = {
        role: ROLES.USER,
        country: "",
      };
      if (credential.fullName?.givenName) {
        updateData.first_name = credential.fullName.givenName;
      }
      if (credential.fullName?.familyName) {
        updateData.last_name = credential.fullName.familyName;
      }

      if (Object.keys(updateData).length > 0) {
        await supabase.auth.updateUser({ data: updateData });
      }

      return {
        token: data.session?.access_token,
        refreshToken: data.session?.refresh_token,
        userId: data.user?.identities?.[0]?.user_id,
        name: credential.fullName?.givenName ?? data?.user?.user_metadata?.first_name,
        email: data.user?.email,
        lastName: credential.fullName?.familyName ?? data?.user?.user_metadata?.last_name,
      };
    }

    return null;
  } catch (e) {
    console.log("Apple err--->", e);
    throw e;
  }
};


export const handleAppleLogout = async (): Promise<void> => {
  try {
    // Sign out from Supabase
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Supabase logout error:", error.message);
    }

    console.log("User logged out successfully");
  } catch (e) {
    console.error("Google logout error:", e);
  }
};

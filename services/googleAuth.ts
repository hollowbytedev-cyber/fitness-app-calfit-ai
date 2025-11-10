import { ROLES } from "@/utils/constants";
import {
  GoogleSignin,
  isSuccessResponse,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { supabase } from "./supabase";

type GoogleSignInResult = {
  token: string | undefined;
  refreshToken: string | undefined;
  userId: string | undefined;
  name: string | undefined;
  email: string | undefined;
} | null;

export const handleGoogleSignIn = async (): Promise<GoogleSignInResult> => {
  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    if (isSuccessResponse(userInfo)) {
      const idToken = userInfo?.data?.idToken;
      if (!idToken) throw new Error("No ID token returned");

      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: "google",
        token: idToken,
      });

      const parts = data?.session?.user?.user_metadata?.name?.trim().split(" ");
      const firstName = parts[0] || "";
      const lastName = parts.length > 1 ? parts.slice(1).join(" ") : "";

      //update role in the metadata
      await supabase.auth.updateUser({
        data: {
          role: ROLES.USER,
          country: "",
          first_name: firstName,
          last_name: lastName,
        }, // 👈 this goes into raw_user_meta_data
      });

      if (error) {
        console.error("Supabase sign in error:", error.message);
        throw error;
      }

      return {
        token: data.session?.access_token,
        refreshToken: data.session?.refresh_token,
        userId: data.user?.identities?.[0]?.user_id,
        name: data.user?.identities?.[0]?.identity_data?.name,
        email: data.user?.email,
        lastName: lastName
      };
    }
    throw "user cancelled login";
  } catch (e: any) {
    if (e.code === statusCodes.SIGN_IN_CANCELLED) {
      throw "User cancelled the login flow";
    } else if (e.code === statusCodes.IN_PROGRESS) {
      throw "Sign in already in progress";
    } else if (e.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      throw "Play Services not available or outdated";
    } else {
      throw e;
    }
  }
};

export const handleGoogleLogout = async (): Promise<void> => {
  try {
    // Sign out from Google
    await GoogleSignin.signOut();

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

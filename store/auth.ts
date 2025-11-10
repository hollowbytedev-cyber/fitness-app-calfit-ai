import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthState {
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  country: string | null;
  userId: string | null;
  isAuthenticated: boolean;
  isOnboardingComplete: boolean;
  token: string | null;
  refreshToken: string | null;
  isSocialLogin: boolean;
  expoPushToken: string | null; 
  isTokenRegistered: boolean;
  isFree: boolean;
  signup: (firstName: string, lastName: string) => void;
  login: (
    token: string,
    refreshToken: string,
    userId?: string | null,
    firstName?: string,
    country?: string,
    isSocialLogin?: boolean,
    lastName?: string
  ) => void;
  setAuth: (toke: string, refreshToken: string) => void;
  logout: () => void;
  setOnBoardingComplete: () => void;
  completeOnboardingAndLogin: (token: string) => void;
  setUserId: (userId: string) => void;
  setEmail: (email: string) => void;
  setExpoPushToken: (token: string) => void;
  setTokenRegistered: (registered: boolean) => void;
  setIsFree: (isFree: boolean) => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      firstName: null,
      lastName: null,
      email: null,
      country: null,
      userId: null,
      isAuthenticated: false,
      isOnboardingComplete: false,
      token: null,
      refreshToken: null,
      isSocialLogin: false,
      expoPushToken: null,
      isTokenRegistered: false,
      isFree: false,
      signup: (firstName, lastName) =>
        set((state) => ({ ...state, firstName, lastName })),
      login: (
        token,
        refreshToken,
        userId,
        name,
        country,
        isSocialLogin = false,
        lastName
      ) =>
        set((state) => ({
          ...state,
          isAuthenticated: true,
          token,
          refreshToken,
          userId,
          isOnboardingComplete: !!userId, //if user id exist it means the onboarding is completed
          firstName: name,
          country,
          isSocialLogin,
          lastName,
        })),
      setAuth: (token, refreshToken) =>
        set((state) => ({ ...state, token, refreshToken })),
      logout: () =>
        set((state) => ({
          ...state,
          isAuthenticated: false,
          token: null,
          refreshToken: null,
          isSocialLogin: false,
          isTokenRegistered: false,
          expoPushToken: null,
          isFree: false,
        })),
      setOnBoardingComplete: () =>
        set((state) => ({ ...state, isOnboardingComplete: true })),
      completeOnboardingAndLogin: (token: string) =>
        set((state) => ({
          ...state,
          isAuthenticated: true,
          token,
          isOnboardingComplete: true,
        })),
      setUserId: (userId) => set((state) => ({ ...state, userId })),
      setEmail: (email) =>
        set((state) => ({
          ...state,
          email,
        })),
      setExpoPushToken: (expoPushToken) =>
        set((state) => ({ ...state, expoPushToken })),
      setTokenRegistered: (isTokenRegistered) =>
        set((state) => ({ ...state, isTokenRegistered })),
      setIsFree: (isFree) => set((state) => ({ ...state, isFree })),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

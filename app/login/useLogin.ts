import { _addUpdateSocialMapping, loginApi } from "@/api/apiFunctions";
import { useAuth } from "@/store/auth";
import { showConsoleLogs } from "@/utils/globalUtils";
import { useMutation } from "@tanstack/react-query";

export const useLogin = () => {
  const login = useAuth((state) => state.login);

  const setAuthDataToStore = ({
    token,
    refreshToken,
    userId,
    name,
    country,
    isSocialLogin = false,
    lastName
  }: {
    token: string;
    refreshToken: string;
    userId?: string | null;
    name: string;
    country: string;
    isSocialLogin: boolean;
    lastName?: string
  }) => {
    login(token, refreshToken, userId, name, country, isSocialLogin, lastName);
  };

  const {
    mutateAsync: handleLogin,
    isPending: loading,
    error,
    isError,
  } = useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      showConsoleLogs("USER LOGINED DATA", data)
      if (data.access_token && data.refresh_token) {
        setAuthDataToStore({
          country: data?.country,
          name: data?.first_name,
          refreshToken: data.refresh_token,
          token: data.access_token,
          userId: data?.user_id,
          isSocialLogin: false,
          lastName: data?.last_name
        });
      }
    },
  });

  const { mutateAsync: handleUserMapping, isPending: userMappingLoading } =
    useMutation({
      mutationFn: _addUpdateSocialMapping,
      onSuccess: (data) => { },
    });

  return {
    handleLogin,
    loading,
    isError,
    error: error as Error | null,
    setAuthDataToStore,
    handleUserMapping,
    userMappingLoading,
  };
};

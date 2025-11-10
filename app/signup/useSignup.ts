import { signUpApi } from "@/api/apiFunctions";
import { useAuth } from "@/store/auth";
import { useMutation } from "@tanstack/react-query";

export const useSignup = () => {
  const signup = useAuth((state) => state.signup);

  const {
    mutateAsync: handleSignup,
    isPending: loading,
    error,
    isError,
  } = useMutation({
    mutationFn: signUpApi,
    // onSuccess: (data) => {
    //   if (data?.firstName && data?.lastName) {
    //     signup(data.firstName, data.lastName);
    //   }
    // },
  });

  return {
    handleSignup,
    loading,
    isError,
    error: error as Error | null,
  };
};

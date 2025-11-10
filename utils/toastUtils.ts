import * as Burnt from "burnt";

export const showSuccessToast = (message = "Success!") => {
  Burnt.toast({
    title: message ?? "",
    preset: "done",
    duration: 1,
    shouldDismissByDrag: true,
  });
};

export const showErrorToast = (message = "Something went wrong.") => {
  Burnt.toast({
    title: message ?? "",
    preset: "error",
    duration: 1,
    shouldDismissByDrag: true,
  });
};

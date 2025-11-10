import { styleProvider } from "./withProgress.style";
import React, { PropsWithChildren } from "react";
import { useTheme, useThemedStyle } from "@/theme";
import {
  ProgressIndicator,
  ProgressIndicatorProps,
} from "../progress-indicator/ProgressIndicator";
import { CustomView } from "../custom-view/CustomView";

interface WithProgressProps extends ProgressIndicatorProps {
  isLoading: boolean;
  centered?: boolean;
}

export const WithProgress: React.FC<PropsWithChildren<WithProgressProps>> = ({
  isLoading,
  centered,
  children,
  style,
  ...props
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  return (
    <>
      {isLoading ? (
        <CustomView
          style={[styles.container, style]}
          fill={centered}
          flex={centered}
        >
          <ProgressIndicator color={theme.pallet.primaryBtn} {...props} />
        </CustomView>
      ) : (
        children
      )}
    </>
  );
};

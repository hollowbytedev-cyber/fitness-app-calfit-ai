import { useCallback, useRef } from "react";

export function usePreventDoubleClick(submitFn, timeout = 1000) {
  const isSubmittingRef = useRef(false); // Synchronous check

  const handler = useCallback(
    async (...args) => {
      if (isSubmittingRef.current) return;
      isSubmittingRef.current = true;

      try {
        await submitFn(...args);
      } finally {
        setTimeout(() => {
          isSubmittingRef.current = false;
        }, timeout);
      }
    },
    [submitFn, timeout]
  );

  return { handler };
}

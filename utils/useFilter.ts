import { useMemo } from "react";

export const useFilter = <T>(
  data: T[],
  predicate: (item: T, index?: number) => boolean
) => {
  return useMemo(
    () => data.filter((item, index) => predicate(item, index)),
    [data]
  );
};

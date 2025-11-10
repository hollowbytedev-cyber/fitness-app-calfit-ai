export type AggregatedData<T> = Partial<Record<string, T[]>>;

export const filterKeyedArray = <T extends { key: string }>(
  source?: T[],
  keys?: string[]
) => {
  return source ? source.filter((item) => keys?.includes(item.key)) : [];
};

export const removeElement = <T extends number | string>(
  source: T[],
  key: T
) => {
  return source.filter((item) => item !== key);
};

export const sortNumbers = (
  numbers?: number[],
  type: "asc" | "des" = "asc"
) => {
  return numbers?.sort((a, b) => (type == "des" ? b - a : a - b));
};

export const aggregate = <T, U extends keyof T>(data: T[], key: U) => {
  const aggregation: AggregatedData<T> = {};
  data?.forEach((item) => {
    if (aggregation[String(item[key])]) {
      aggregation[item[key]]?.push(item);
    } else {
      aggregation[String(item[key])] = [item];
    }
  });
  return aggregation;
};

export const arrToSet = (arr: string[]) => {
  const set = new Set(arr);
  return Array.from(set);
};

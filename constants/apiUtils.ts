export function makeParams(arr: any[]) {
  const parts = arr
    .filter((elem) => elem && (elem.value || elem.value === 0))
    .map((elem) => `${elem?.key}=${elem.value}`);

  return parts.join("&");
}

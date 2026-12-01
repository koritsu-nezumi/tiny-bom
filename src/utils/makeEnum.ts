export const makeEnum = <
  const T extends string,
  U extends Record<string, number>,
>(
  name: T,
  x: U,
): Record<keyof U, number & { __enum: typeof name }> => x as any;

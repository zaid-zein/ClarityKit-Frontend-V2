export const enlargeAspect = (number: number) => {
  if (number <= 300) {
    return number * 2.5;
  }

  return number;
};

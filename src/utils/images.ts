export const enlargeAspect = (width: number, height: number) => {
  if (width <= 480) {
    return [width * 2.5, height * 2.5];
  }

  return [width, height];
};

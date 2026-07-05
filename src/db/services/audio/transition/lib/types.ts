export const FADER_SHAPES = [
  "linear",
  "logarithmic",
  "exponential",
  "s-curve",
] as const;

export type FaderShape = keyof typeof FADER_SHAPES;

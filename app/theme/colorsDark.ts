const palette = {
  neutral900: "#FFFFFF",
  neutral800: "#F4F7FC",
  neutral700: "#DCE5F2",
  neutral600: "#AABAD0",
  neutral500: "#7890AD",
  neutral400: "#4D6583",
  neutral300: "#263D5C",
  neutral200: "#071D42",
  neutral100: "#03102A",

  primary600: "#EAF2FF",
  primary500: "#CFE0FF",
  primary400: "#8CB6FF",
  primary300: "#4F8DFF",
  primary200: "#1769FF",
  primary100: "#0D4FD1",

  secondary500: "#DCDDE9",
  secondary400: "#BCC0D6",
  secondary300: "#9196B9",
  secondary200: "#626894",
  secondary100: "#41476E",

  accent500: "#FFEED4",
  accent400: "#FFE1B2",
  accent300: "#FDD495",
  accent200: "#FBC878",
  accent100: "#FFBB50",

  angry100: "#F2D6CD",
  angry500: "#C03403",

  overlay20: "rgba(7, 29, 66, 0.2)",
  overlay50: "rgba(7, 29, 66, 0.5)",
} as const

export const colors = {
  palette,
  transparent: "rgba(0, 0, 0, 0)",
  text: palette.neutral800,
  textDim: palette.neutral600,
  background: palette.neutral200,
  border: palette.neutral400,
  tint: palette.primary500,
  tintInactive: palette.neutral300,
  separator: palette.neutral300,
  error: palette.angry500,
  errorBackground: palette.angry100,
} as const

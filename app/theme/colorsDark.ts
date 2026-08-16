const palette = {
  neutral900: "#FFFFFF",
  neutral800: "#0F172A",
  neutral700: "#475569",
  neutral600: "#94A3B8",
  neutral500: "#E5E7EB",
  neutral400: "#E2E8F0",
  neutral300: "#F1F5F9",
  neutral200: "#F8FAFC",
  neutral100: "#FFFFFF",

  primary600: "#1D4ED8",
  primary500: "#2563EB",
  primary400: "#60A5FA",
  primary300: "#93C5FD",
  primary200: "#BFDBFE",
  primary100: "#DBEAFE",

  secondary500: "#1E3A5F",
  secondary400: "#3E6FA6",
  secondary300: "#7EA7CF",
  secondary200: "#B7CBE3",
  secondary100: "#DCE6F3",

  accent500: "#3B82F6",
  accent400: "#60A5FA",
  accent300: "#93C5FD",
  accent200: "#BFDBFE",
  accent100: "#DBEAFE",

  success100: "#DCFCE7",
  success500: "#16A34A",

  warning100: "#FEF3C7",
  warning500: "#F59E0B",

  error100: "#FEE2E2",
  error500: "#DC2626",

  info100: "#E0F2FE",
  info500: "#0284C7",

  overlay20: "rgba(15, 23, 42, 0.2)",
  overlay50: "rgba(15, 23, 42, 0.5)",
} as const

export const colors = {
  palette,
  transparent: "rgba(0, 0, 0, 0)",
  text: palette.neutral800,
  textDim: palette.neutral700,
  background: "#F8FAFC",
  border: "#E2E8F0",
  tint: "#2563EB",
  tintInactive: "#94A3B8",
  separator: "#E5E7EB",
  error: "#DC2626",
  errorBackground: "#FEE2E2",
} as const

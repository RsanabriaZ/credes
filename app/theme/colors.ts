const palette = {
  neutral100: "#FFFFFF",
  neutral200: "#F8FAFC",
  neutral300: "#F1F5F9",
  neutral400: "#E2E8F0",
  neutral500: "#E5E7EB",
  neutral600: "#94A3B8",
  neutral700: "#475569",
  neutral800: "#0F172A",
  neutral900: "#000000",

  primary100: "#DBEAFE",
  primary200: "#BFDBFE",
  primary300: "#93C5FD",
  primary400: "#60A5FA",
  primary500: "#2563EB",
  primary600: "#1D4ED8",

  secondary100: "#DCE6F3",
  secondary200: "#B7CBE3",
  secondary300: "#7EA7CF",
  secondary400: "#3E6FA6",
  secondary500: "#1E3A5F",

  accent100: "#DBEAFE",
  accent200: "#BFDBFE",
  accent300: "#93C5FD",
  accent400: "#60A5FA",
  accent500: "#3B82F6",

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
  /**
   * The palette is available to use, but prefer using the name.
   * This is only included for rare, one-off cases. Try to use
   * semantic names as much as possible.
   */
  palette,
  /**
   * A helper for making something see-thru.
   */
  transparent: "rgba(0, 0, 0, 0)",
  /**
   * The default text color in many components.
   */
  text: palette.neutral800,
  /**
   * Secondary text information.
   */
  textDim: palette.neutral700,
  /**
   * The default color of the screen background.
   */
  background: "#F8FAFC",
  /**
   * The default border color.
   */
  border: "#E2E8F0",
  /**
   * The main tinting color.
   */
  tint: "#2563EB",
  /**
   * The inactive tinting color.
   */
  tintInactive: "#94A3B8",
  /**
   * A subtle color used for lines.
   */
  separator: "#E5E7EB",
  /**
   * Error messages.
   */
  error: "#DC2626",
  /**
   * Error Background.
   */
  errorBackground: "#FEE2E2",
} as const

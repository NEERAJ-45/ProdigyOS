export const colors = {
  bg: '#0a0a0a',
  surface: '#141414',
  raised: '#1c1c1c',
  sunken: '#0f0f0f',
  border: '#1f1f1f',
  borderStrong: '#2b2b2b',
  borderControl: '#646464',

  text: '#ededed',
  textSecondary: '#a3a3a3',
  textTertiary: '#8a8a8a',

  accent: '#5a67a8',
  accentPressed: '#4b568f',
  accentText: '#adb6df',
  accentSubtle: '#1d2340',
  onAccent: '#ffffff',

  success: '#4b9478',
  successText: '#86c4ab',
  successSubtle: '#12291f',

  warning: '#b8924c',
  warningText: '#e3c48c',
  warningSubtle: '#2b2110',

  danger: '#b96a6a',
  dangerText: '#e6b3b3',
  dangerSubtle: '#2c1414',

  info: '#4f9aaa',
  infoText: '#9bcbd4',
  infoSubtle: '#112f36',

  purple: '#916fb1',
  purpleText: '#c9b2dd',
  purpleSubtle: '#2a1d37',
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
} as const;

export const layout = {
  screenX: 20,
  contentWidth: 350,
  dockHeight: 68,
} as const;

export const fonts = {
  regular: 'Geist_400Regular',
  medium: 'Geist_500Medium',
  semibold: 'Geist_600SemiBold',
  bold: 'Geist_700Bold',
} as const;

export const type = {
  display: { fontFamily: fonts.semibold, fontSize: 28, lineHeight: 32, letterSpacing: -0.3 },
  title: { fontFamily: fonts.semibold, fontSize: 20, lineHeight: 25, letterSpacing: -0.2 },
  heading: { fontFamily: fonts.semibold, fontSize: 17, lineHeight: 22 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18 },
  caption: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 17 },
  overline: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 15, letterSpacing: 0.55 },
} as const;

export type TypeVariant = keyof typeof type;

export const tone = {
  neutral: { bg: colors.raised, fg: colors.textSecondary },
  accent: { bg: colors.accentSubtle, fg: colors.accentText },
  success: { bg: colors.successSubtle, fg: colors.successText },
  warning: { bg: colors.warningSubtle, fg: colors.warningText },
  danger: { bg: colors.dangerSubtle, fg: colors.dangerText },
  info: { bg: colors.infoSubtle, fg: colors.infoText },
  purple: { bg: colors.purpleSubtle, fg: colors.purpleText },
} as const;

export type ToneName = keyof typeof tone;

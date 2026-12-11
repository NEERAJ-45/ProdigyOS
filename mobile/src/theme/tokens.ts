export const colors = {
  bg: '#0a0a0a',
  surface: '#121319',
  raised: '#191b25',
  sunken: '#0d0e13',
  border: '#262938',
  borderStrong: '#343850',
  borderControl: '#6f7690',

  text: '#eef0f7',
  textSecondary: '#a2a6b8',
  textTertiary: '#7c8194',

  accent: '#6673b8',
  accentPressed: '#5561a4',
  accentText: '#b9c2ee',
  accentSubtle: '#1c2038',
  onAccent: '#ffffff',

  success: '#4b9478',
  successText: '#9fd8c0',
  successSubtle: '#12291f',

  warning: '#b8924c',
  warningText: '#ead2a2',
  warningSubtle: '#2b2110',

  danger: '#c96b6b',
  dangerText: '#f0baba',
  dangerSubtle: '#2e1515',

  info: '#4f9aaa',
  infoText: '#a8dbe4',
  infoSubtle: '#112f36',

  purple: '#916fb1',
  purpleText: '#ddc7ef',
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
  display: { fontFamily: fonts.semibold, fontSize: 30, lineHeight: 36, letterSpacing: -0.5 },
  title: { fontFamily: fonts.semibold, fontSize: 22, lineHeight: 28, letterSpacing: -0.3 },
  heading: { fontFamily: fonts.semibold, fontSize: 17, lineHeight: 24 },
  body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24 },
  bodyStrong: { fontFamily: fonts.medium, fontSize: 16, lineHeight: 24 },
  label: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 18 },
  overline: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 16, letterSpacing: 0.55 },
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

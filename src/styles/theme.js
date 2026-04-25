export const colors = {
  background: '#101114',
  surface: '#181A1F',
  surfaceAlt: '#1F2229',
  border: '#2A2E36',
  text: '#F5F1E8',
  mutedText: '#A9AFBA',
  accent: '#D4A937',
  accentSoft: '#2A2313',
  danger: '#D96C6C',
  success: '#78C39A',
  input: '#121419',
  overlay: 'rgba(0, 0, 0, 0.35)',
};

export const spacing = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
};

export const typography = {
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
};

export const navigationTheme = {
  dark: true,
  colors: {
    primary: colors.accent,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.accent,
  },
};

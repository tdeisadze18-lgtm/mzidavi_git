/**
 * მზიდავი — Design System Constants
 *
 * Deep navy + white + charcoal + blue accent
 * Georgian transport & logistics marketplace
 */

export const Colors = {
  brand: {
    50: '#EBF0F9',
    100: '#C8D5EC',
    200: '#A4BADF',
    300: '#809FD2',
    400: '#5C84C5',
    500: '#3969B8',
    600: '#2E5494',
    700: '#234070',
    800: '#172B4C',
    900: '#0F2B5B',
    950: '#091A38',
  },
  accent: '#3B82F6',
  accentLight: '#60A5FA',
  accentDark: '#2563EB',

  white: '#FFFFFF',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceTertiary: '#F1F5F9',
  border: '#E2E8F0',

  text: '#1E293B',
  textSecondary: '#475569',
  textTertiary: '#94A3B8',
  textFaint: '#CBD5E1',

  success: '#10B981',
  successLight: '#D1FAE5',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
} as const;

export const TabBarTheme = {
  light: {
    background: Colors.white,
    activeTint: Colors.brand[900],
    inactiveTint: Colors.textTertiary,
    borderTop: Colors.border,
  },
} as const;

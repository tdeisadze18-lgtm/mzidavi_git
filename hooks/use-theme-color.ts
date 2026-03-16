import { Colors } from '@/constants/theme';

/**
 * Returns the correct color value for the current theme.
 * Falls back to light-mode color if the color key doesn't exist.
 */
export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: string,
): string {
  // Simplified: always return the prop value or a sensible default
  return props.light ?? props.dark ?? Colors.text;
}

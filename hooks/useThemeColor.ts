/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { useColorScheme } from 'react-native';

import { theme } from '@/constants/Colors';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof theme.light & keyof typeof theme.dark
) {
  const selectedtheme = useColorScheme() ?? 'light';
  const colorFromProps = props[selectedtheme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return theme[selectedtheme][colorName];
  }
}

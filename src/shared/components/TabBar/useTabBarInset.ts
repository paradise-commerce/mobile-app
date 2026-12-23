import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TAB_BAR_HEIGHT }    from './TabBar.styles';
import { spacing }           from "@/shared/theme";

const DEFAULT_EXTRA_SPACING = spacing.verticalGap;

export function useTabBarInset(extraSpacing: number = DEFAULT_EXTRA_SPACING): number {
  const { bottom } = useSafeAreaInsets();
  return TAB_BAR_HEIGHT + bottom + extraSpacing;
}
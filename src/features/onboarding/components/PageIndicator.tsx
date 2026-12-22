
import { StyleSheet, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

interface PageIndicatorProps {
  count: number;
  activeIndex: number;
}

export function PageIndicator({
  count,
  activeIndex,
}: PageIndicatorProps) {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityLabel={`${activeIndex + 1} / ${count}`}
    >
      {Array.from({ length: count }, (_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === activeIndex && styles.activeDot,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.textMuted,
  },

  activeDot: {
    width: 24,
    backgroundColor: colors.accent,
  },
});

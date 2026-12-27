import { StyleSheet, View } from 'react-native';

import { colors } from '@/shared/theme';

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
    gap: 6,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.lightGray,
  },

  activeDot: {
    width: 20,
    backgroundColor: colors.goldenYellow,
  },
});

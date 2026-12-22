
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { fonts }  from '@/shared/theme/fonts';

import type { OnboardingPage } from '../onboardingContent';

interface OnboardingSlideProps {
  page: OnboardingPage;
  width: number;
}

function ImagePlaceholder() {
  return (
    <View style={styles.placeholder}>
      <Ionicons
        name="image-outline"
        size={32}
        color={colors.textMuted}
      />
    </View>
  );
}

export function OnboardingSlide({
  page,
  width,
}: OnboardingSlideProps) {
  return (
    <View style={[styles.container, { width }]}>
      <View style={styles.media}>
        {page.layout === 'single' && (
          <ImagePlaceholder />
        )}

        {page.layout === 'vertical' && (
          <View style={styles.row}>
            <View style={styles.largeBlock}>
              <ImagePlaceholder />
            </View>

            <View style={styles.smallColumn}>
              <ImagePlaceholder />
              <ImagePlaceholder />
            </View>
          </View>
        )}

        {page.layout === 'horizontal' && (
          <View style={styles.column}>
            <View style={styles.largeBlock}>
              <ImagePlaceholder />
            </View>

            <View style={styles.smallRow}>
              <ImagePlaceholder />
              <ImagePlaceholder />
            </View>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          {page.title}
        </Text>

        <Text style={styles.description}>
          {page.description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },

  media: {
    flex: 1,
    minHeight: 120,
  },

  placeholder: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  row: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },

  column: {
    flex: 1,
    gap: 8,
  },

  largeBlock: {
    flex: 2,
  },

  smallColumn: {
    flex: 1,
    gap: 8,
  },

  smallRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },

  content: {
    paddingTop: 24,
    paddingBottom: 16,
    gap: 12,
    alignItems: 'center',
  },

  title: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.textPrimary,
    textAlign: 'center',
  },

  description: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

import { Ionicons } from '@expo/vector-icons';

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors, fonts, spacing } from '@/shared/theme';

import {
  BrandLogo,
  HeartIcon,
  BellIcon,
} from '@/shared/ui/icons';

import { PageIndicator } from './PageIndicator';

import {
  onboardingLabels,
  onboardingPages,
} from '../onboardingContent';

import type {
  OnboardingPage,
  OnboardingFeature,
  OnboardingFeatureIcon,
} from '../onboardingContent';

interface OnboardingSlideProps {
  page: OnboardingPage;
  width: number;
  index: number;
}

function FeatureIcon({
  icon,
}: {
  icon: OnboardingFeatureIcon;
}) {
  switch (icon) {
    case 'grid':
      return (
        <Ionicons
          name="grid-outline"
          size={20}
          color={colors.warmCream}
        />
      );

    case 'heart':
      return (
        <HeartIcon
          size={22}
          color={colors.warmCream}
        />
      );

    case 'bell':
      return (
        <BellIcon
          size={22}
          color={colors.warmCream}
        />
      );
  }
}

function FeatureItem({
  feature,
}: {
  feature: OnboardingFeature;
}) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.featureIcon}>
        <FeatureIcon icon={feature.icon} />
      </View>

      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>
          {feature.title}
        </Text>

        <Text style={styles.featureDescription}>
          {feature.description}
        </Text>
      </View>
    </View>
  );
}

export function OnboardingSlide({
  page,
  width,
  index,
}: OnboardingSlideProps) {
  const contentWidth =
    width - spacing.screenHorizontal * 2;

  const scale = Math.min(contentWidth / 374, 1.15);

  const mediaHeight =
    page.layout === 'single'
      ? contentWidth * (440 / 374)
      : page.layout === 'vertical'
        ? contentWidth * (366 / 374)
        : contentWidth * (286 / 374);

  return (
    <View style={[styles.container, { width }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
        contentContainerStyle={styles.scrollContent}
      >
        <View
          style={[
            styles.media,
            { height: mediaHeight },
          ]}
        >
          {page.layout === 'vertical' ? (
            <View style={styles.imageRow}>
              <View style={styles.mainImageBlock}>
                <Image
                  source={page.images[0]}
                  style={styles.image}
                  resizeMode="cover"
                />
              </View>

              <View style={styles.smallColumn}>
                <Image
                  source={page.images[1]}
                  style={styles.image}
                  resizeMode="cover"
                />

                <Image
                  source={page.images[2]}
                  style={styles.image}
                  resizeMode="cover"
                />
              </View>
            </View>
          ) : (
            <Image
              source={page.images[0]}
              resizeMode="cover"
              style={[
                styles.image,
                page.layout === 'horizontal' &&
                  styles.outlinedImage,
              ]}
            />
          )}
        </View>

        <View style={styles.brandRow}>
          <Text style={styles.brandText}>
            {onboardingLabels.brand}
          </Text>

          <BrandLogo size={23} />
        </View>

        <Text
          style={[
            styles.title,
            {
              fontSize: 28 * scale,
              lineHeight: 44 * scale,
            },
          ]}
        >
          {page.title}
        </Text>

        <Text
          style={[
            styles.description,
            {
              fontSize: 14 * scale,
              lineHeight: 18 * scale,
            },
          ]}
        >
          {page.description}
        </Text>

        {page.features && (
          <View style={styles.features}>
            {page.features.map((feature) => (
              <FeatureItem
                key={feature.id}
                feature={feature}
              />
            ))}
          </View>
        )}

        <View style={styles.indicator}>
          <PageIndicator
            count={onboardingPages.length}
            activeIndex={index}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.screenHorizontal,
  },

  scrollContent: {
    paddingTop: 8,
    paddingBottom: 16,
  },

  media: {
    width: '100%',
  },

  image: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: 10,
    backgroundColor: colors.surface,
  },

  outlinedImage: {
    borderWidth: 1,
    borderColor: colors.lightGray,
  },

  imageRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 10,
  },

  mainImageBlock: {
    flex: 410,
  },

  smallColumn: {
    flex: 318,
    gap: 10,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: spacing.verticalGap,
    marginBottom: 14,
  },

  brandText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.warmCream,
  },

  title: {
    fontFamily: fonts.regular,
    color: colors.warmCream,
    includeFontPadding: false,
  },

  description: {
    fontFamily: fonts.regular,
    color: colors.warmCream,
    marginTop: 6,
    includeFontPadding: false,
  },

  features: {
    marginTop: 26,
    gap: 18,
  },

  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  featureIcon: {
    width: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  featureContent: {
    flex: 1,
    gap: 8,
  },

  featureTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 18,
    color: colors.warmCream,
    includeFontPadding: false,
  },

  featureDescription: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.warmCream,
    includeFontPadding: false,
  },

  indicator: {
    marginTop: spacing.verticalGap,
    alignItems: 'center',
  },
});

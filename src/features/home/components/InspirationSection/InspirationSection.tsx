import { memo }      from 'react';
import { colors }    from '@/shared/theme';
import { styles }    from './InspirationSection.styles';
import { BrandLogo } from '@/shared/ui/icons/BrandLogo';

import {
  Image,
  ImageSourcePropType,
  Pressable,
  Text,
  View
} from 'react-native';

const DEFAULT_MODELS_IMAGE = require('../../assets/inspiration-banner.png');

export type InspirationSectionProps = {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  imageSource?: ImageSourcePropType;
  onPress?: () => void;
};

export const InspirationSection = memo(function InspirationSection({
  title = 'WEAR THE INSPIRATION',
  subtitle = 'Discover curated outfits and find your next favorite look.',
  buttonLabel = 'SEE NOW',
  imageSource = DEFAULT_MODELS_IMAGE,
  onPress,
}: InspirationSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.logoLarge} pointerEvents="none">
        <BrandLogo size={150} color={colors.goldenYellow} />
      </View>

      <View style={styles.logoSmall} pointerEvents="none">
        <BrandLogo size={76} color={colors.goldenYellow} />
      </View>

      <Image
        source={imageSource}
        style={styles.modelsImage}
        resizeMode="contain"
        pointerEvents="none"
      />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
          {title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={2}>
          {subtitle}
        </Text>

        <Pressable
          onPress={onPress}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>{buttonLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
});
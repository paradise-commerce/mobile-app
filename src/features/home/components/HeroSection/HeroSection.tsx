import { View }           from 'react-native';
import { components }     from '@/shared/api/schema';
import { BrandLogo }      from '@/shared/ui/icons';
import { styles }         from './HeroSection.styles';
import { HeroActions }    from './components/HeroActions';
import { HeroBackground } from './components/HeroBackground';
import { HeroTitle }      from './components/HeroTitle';

export type HeroSectionProps = {
  drop?: components['schemas']['DropDto'] | null;
  onFavoritePress?: () => void;
  onNotificationPress?: () => void;
  isFavorite?: boolean;
};

export function HeroSection({
  drop,
  onFavoritePress,
  onNotificationPress,
  isFavorite,
}: HeroSectionProps) {
  return (
    <View style={styles.container}>
      <HeroBackground imageUrl={drop?.bannerImageUrl} />
      <View style={styles.logo} pointerEvents="none">
        <BrandLogo size={112} />
      </View>
      <HeroActions
        onFavoritePress={onFavoritePress}
        onNotificationPress={onNotificationPress}
        isFavorite={isFavorite}
      />
      <HeroTitle releaseDateUtc={drop?.releaseDateUtc} />
    </View>
  );
}

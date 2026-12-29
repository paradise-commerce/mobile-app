import { Text, View } from 'react-native';
import { colors }     from '@/shared/theme';
import { GiftIcon }   from '@/shared/ui/icons';
import { styles }     from './GiftCardInfoSection.styles';

export function GiftCardInfoSection() {
  return (
    <View style={styles.container}>
      <View style={styles.textGroup}>
        <Text style={styles.title}>GIVE THE FREEDOM OF CHOICE</Text>
        <Text style={styles.subtitle}>
          Let them curate their own world with a PARADISE gift card
        </Text>
      </View>

      <View style={styles.imagePlaceholder}>
        <GiftIcon size={36} color={colors.textMuted} strokeWidth={1.6} />
      </View>
    </View>
  );
}

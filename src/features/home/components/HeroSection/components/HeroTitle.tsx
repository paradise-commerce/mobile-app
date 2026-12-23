import { Text, View } from 'react-native';
import { styles }     from './HeroTitle.styles';

type HeroTitleProps = {
  releaseDateUtc?: string | null;
};

function formatDropDate(isoDate?: string | null): string | null {
  if (!isoDate) {
    return null;
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  const day = String(parsed.getUTCDate()).padStart(2, '0');
  const month = String(parsed.getUTCMonth() + 1).padStart(2, '0');

  return `${day}/${month}`;
}

export function HeroTitle({ releaseDateUtc }: HeroTitleProps) {
  const formattedDate = formatDropDate(releaseDateUtc);

  return (
    <View style={styles.titleContainer} pointerEvents="none">
      <Text style={[styles.titleLine, styles.titleNew]}>NEW</Text>
      <Text style={[styles.titleLine, styles.titleDrop]}>DROP</Text>
      {formattedDate ? (
        <Text style={styles.dateText}>{formattedDate}</Text>
      ) : null}
    </View>
  );
}

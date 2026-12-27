import { Text, View } from 'react-native';
import { styles }     from './ProductInfo.styles';

export type ProductInfoProps = {
  title: string;
  priceText: string;
};

export function ProductInfo({ title, priceText }: ProductInfoProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} numberOfLines={2}>
        {title}
      </Text>
      <Text style={styles.price}>{priceText}</Text>
    </View>
  );
}

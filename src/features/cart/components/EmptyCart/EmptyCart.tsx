import { Pressable, Text, View } from 'react-native';

import { colors } from '@/shared/theme';
import { CartIcon } from '@/shared/ui/icons';

import { styles } from './EmptyCart.styles';

type Props = {
  onContinue: () => void;
};

export function EmptyCart({ onContinue }: Props) {
  return (
    <View style={styles.container}>
      <CartIcon
        size={72}
        color={colors.warmCream}
        strokeWidth={1.5}
      />

      <Text style={styles.title}>
        YOUR BAG IS EMPTY
      </Text>

      <Text style={styles.description}>
        Додайте товари, які вам сподобалися.
      </Text>

      <Pressable
        onPress={onContinue}
        accessibilityRole="button"
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          CONTINUE SHOPPING
        </Text>
      </Pressable>
    </View>
  );
}

import { Pressable, Text, View } from 'react-native';

import { styles } from './CartSummary.styles';

type Props = {
  totals: {
    currency: string;
    amount: number;
    symbol: string;
  }[];
};

export function CartSummary({ totals }: Props) {
  return (
    <View style={styles.container}>
      {totals.map((total) => (
        <View key={total.currency} style={styles.row}>
          <Text style={styles.label}>
            SUBTOTAL ({total.currency})
          </Text>

          <Text style={styles.amount}>
            {total.symbol}
            {total.amount.toFixed(2)}
          </Text>
        </View>
      ))}

      <Text style={styles.notice}>
        Ціни та наявність потребують підтвердження.
      </Text>

      <Pressable
        disabled
        accessibilityRole="button"
        accessibilityState={{ disabled: true }}
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          CHECKOUT
        </Text>
      </Pressable>
    </View>
  );
}

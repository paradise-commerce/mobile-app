import {
  Image,
  Pressable,
  Text,
  View,
} from 'react-native';

import { styles } from './CartItem.styles';

import type { CartItem as CartItemData } from '../../cartTypes';

type Props = {
  item: CartItemData;
  onOpen: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

export function CartItem({
  item,
  onOpen,
  onIncrease,
  onDecrease,
  onRemove,
}: Props) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onOpen}>
        {item.imageUrl ? (
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.image} />
        )}
      </Pressable>

      <View style={styles.details}>
        <Pressable onPress={onOpen}>
          <Text style={styles.title}>
            {item.title}
          </Text>
        </Pressable>

        <Text style={styles.variant}>
          {item.colorName} / {item.size}
        </Text>

        <Text style={styles.price}>
          {item.symbol}
          {(item.unitPrice * item.quantity).toFixed(2)}
        </Text>

        <View style={styles.actions}>
          <Pressable
            accessibilityLabel="Decrease quantity"
            accessibilityRole="button"
            disabled={item.quantity <= 1}
            onPress={onDecrease}
            style={[
              styles.quantityButton,
              item.quantity <= 1 && styles.disabled,
            ]}
          >
            <Text style={styles.buttonText}>-</Text>
          </Pressable>

          <Text style={styles.quantity}>
            {item.quantity}
          </Text>

          <Pressable
            accessibilityLabel="Increase quantity"
            accessibilityRole="button"
            disabled={
              item.quantity >= item.availableQuantity
            }
            onPress={onIncrease}
            style={[
              styles.quantityButton,
              item.quantity >= item.availableQuantity &&
                styles.disabled,
            ]}
          >
            <Text style={styles.buttonText}>+</Text>
          </Pressable>

          <Pressable
            onPress={onRemove}
            accessibilityRole="button"
            style={styles.removeButton}
          >
            <Text style={styles.removeText}>
              REMOVE
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

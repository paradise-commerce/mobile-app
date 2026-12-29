import { Pressable, Text, View } from 'react-native';
import { Feather }               from '@expo/vector-icons';
import { colors }                from '@/shared/theme';
import { styles }                from './DeliveryMethodOption.styles';

import type {
  GiftCardDeliveryMethod,
  GiftCardDeliveryOption,
} from '../../../types';

type DeliveryMethodOptionProps = {
  option: GiftCardDeliveryOption;
  selected: boolean;
  onPress: (method: GiftCardDeliveryMethod) => void;
};

export function DeliveryMethodOption({
  option,
  selected,
  onPress,
}: DeliveryMethodOptionProps) {
  return (
    <Pressable
      onPress={() => onPress(option.id)}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.container,
        selected && styles.containerSelected,
        pressed && styles.containerPressed,
      ]}
    >
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected ? (
          <Feather name="check" size={11} color={colors.goldenYellow} />
        ) : null}
      </View>

      <View style={styles.textGroup}>
        <Text style={styles.title}>{option.title}</Text>
        <Text style={styles.description}>{option.description}</Text>
      </View>
    </Pressable>
  );
}

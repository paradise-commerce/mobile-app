import { Text, View }           from 'react-native';
import { DeliveryMethodOption } from './components/DeliveryMethodOption';
import { styles }               from './GiftCardDeliverySection.styles';

import {
  GIFT_CARD_DELIVERY_OPTIONS,
  type GiftCardDeliveryMethod,
} from '../../types';

type GiftCardDeliverySectionProps = {
  selectedMethod: GiftCardDeliveryMethod;
  onSelectMethod: (method: GiftCardDeliveryMethod) => void;
};

export function GiftCardDeliverySection({
  selectedMethod,
  onSelectMethod,
}: GiftCardDeliverySectionProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>DELIVERY METHOD</Text>

      <View style={styles.optionsList}>
        {GIFT_CARD_DELIVERY_OPTIONS.map((option) => (
          <DeliveryMethodOption
            key={option.id}
            option={option}
            selected={selectedMethod === option.id}
            onPress={onSelectMethod}
          />
        ))}
      </View>
    </View>
  );
}

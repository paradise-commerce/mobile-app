import { colors } from '@/shared/theme';
import { styles } from './GiftCardAmountSection.styles';

import {
  Pressable,
  Text,
  TextInput,
  View
} from 'react-native';

import {
  GIFT_CARD_PRESET_AMOUNTS,
  type GiftCardAmountOption,
} from '../../types';

type GiftCardAmountSectionProps = {
  selectedOption: GiftCardAmountOption;
  customAmount: string;
  customAmountError?: string;
  onSelectOption: (option: GiftCardAmountOption) => void;
  onCustomAmountChange: (value: string) => void;
  onCustomAmountBlur: () => void;
};

export function GiftCardAmountSection({
  selectedOption,
  customAmount,
  customAmountError,
  onSelectOption,
  onCustomAmountChange,
  onCustomAmountBlur,
}: GiftCardAmountSectionProps) {
  const isCustomSelected = selectedOption === 'custom';

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>CHOOSE AMOUNT</Text>

      <View style={styles.optionsRow}>
        {GIFT_CARD_PRESET_AMOUNTS.map((amount) => {
          const isActive = selectedOption === amount;

          return (
            <Pressable
              key={amount}
              onPress={() => onSelectOption(amount)}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              style={({ pressed }) => [
                styles.chip,
                isActive && styles.chipActive,
                pressed && styles.chipPressed,
              ]}
            >
              <Text
                style={[styles.chipText, isActive && styles.chipTextActive]}
              >
                {`${amount}$`}
              </Text>
            </Pressable>
          );
        })}

        <Pressable
          onPress={() => onSelectOption('custom')}
          accessibilityRole="button"
          accessibilityState={{ selected: isCustomSelected }}
          style={({ pressed }) => [
            styles.customChip,
            isCustomSelected && styles.chipActive,
            pressed && styles.chipPressed,
          ]}
        >
          <Text
            style={[
              styles.chipText,
              isCustomSelected && styles.chipTextActive,
            ]}
          >
            CUSTOM
          </Text>
        </Pressable>
      </View>

      {isCustomSelected ? (
        <View style={styles.customInputWrapper}>
          <View
            style={[
              styles.customInputContainer,
              customAmountError && styles.customInputContainerError,
            ]}
          >
            <Text style={styles.currencyPrefix}>$</Text>
            <TextInput
              value={customAmount}
              onChangeText={onCustomAmountChange}
              onBlur={onCustomAmountBlur}
              placeholder="Enter amount (5 - 1000)"
              placeholderTextColor={colors.textMuted}
              keyboardType="decimal-pad"
              returnKeyType="done"
              style={styles.customInput}
              accessibilityLabel="Custom gift card amount"
            />
          </View>

          {customAmountError ? (
            <Text style={styles.errorText}>{customAmountError}</Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

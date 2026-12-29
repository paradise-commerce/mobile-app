import { useMemo, useState } from 'react';
import { Feather }           from '@expo/vector-icons';
import { colors }            from '@/shared/theme';
import { styles }            from './GiftCardCheckoutForm.styles';

import {
  Pressable,
  Text,
  TextInput,
  View
} from 'react-native';

import type {
  GiftCardCheckoutFormErrors,
  GiftCardCheckoutFormValues,
} from '../../validation/giftCardValidation';

type GiftCardCheckoutFormProps = {
  values: GiftCardCheckoutFormValues;
  errors: GiftCardCheckoutFormErrors;
  serverError: string | null;
  disabled?: boolean;
  onChange: (
    field: keyof GiftCardCheckoutFormValues,
    value: string,
  ) => void;
  onBlur: (field: keyof GiftCardCheckoutFormValues) => void;
};

type DeliveryDateOption = {
  value: string;
  label: string;
};

function formatDateOption(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${day}/${month}/${year}`;
}

function buildDeliveryDateOptions(): DeliveryDateOption[] {
  const now = new Date();
  const offsets = [0, 1, 3, 7, 14];

  return offsets.map((offset) => {
    const target = new Date(now);
    target.setDate(now.getDate() + offset);
    const formatted = formatDateOption(target);

    if (offset === 0) {
      return {
        value: formatted,
        label: `Today (${formatted})`,
      };
    }

    if (offset === 1) {
      return {
        value: formatted,
        label: `Tomorrow (${formatted})`,
      };
    }

    return {
      value: formatted,
      label: formatted,
    };
  });
}

export function GiftCardCheckoutForm({
  values,
  errors,
  serverError,
  disabled = false,
  onChange,
  onBlur,
}: GiftCardCheckoutFormProps) {
  const [isDateMenuOpen, setIsDateMenuOpen] = useState(false);

  const dateOptions = useMemo(() => buildDeliveryDateOptions(), []);

  function handleToggleDateMenu() {
    if (disabled) {
      return;
    }

    setIsDateMenuOpen((previous) => !previous);
  }

  function handleSelectDate(value: string) {
    onChange('deliveryDate', value);
    setIsDateMenuOpen(false);
  }

  return (
    <View style={styles.container}>
      {serverError ? (
        <View style={styles.serverErrorBanner}>
          <Text style={styles.serverErrorText}>{serverError}</Text>
        </View>
      ) : null}

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>RECIPIENT NAME</Text>
        <View
          style={[
            styles.inputRow,
            errors.recipientName && styles.inputRowError,
          ]}
        >
          <Feather name="user" size={16} color={colors.textMuted} />
          <TextInput
            value={values.recipientName}
            onChangeText={(text) => onChange('recipientName', text)}
            onBlur={() => onBlur('recipientName')}
            placeholder="Alex Rivera"
            placeholderTextColor={colors.textMuted}
            autoCapitalize="words"
            editable={!disabled}
            style={styles.input}
            accessibilityLabel="Recipient name"
          />
        </View>
        {errors.recipientName ? (
          <Text style={styles.errorText}>{errors.recipientName}</Text>
        ) : null}
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>RECIPIENT EMAIL</Text>
        <View
          style={[
            styles.inputRow,
            errors.recipientEmail && styles.inputRowError,
          ]}
        >
          <Feather name="mail" size={16} color={colors.textMuted} />
          <TextInput
            value={values.recipientEmail}
            onChangeText={(text) => onChange('recipientEmail', text)}
            onBlur={() => onBlur('recipientEmail')}
            placeholder="alex.rivera@example.com"
            placeholderTextColor={colors.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!disabled}
            style={styles.input}
            accessibilityLabel="Recipient email"
          />
        </View>
        {errors.recipientEmail ? (
          <Text style={styles.errorText}>{errors.recipientEmail}</Text>
        ) : null}
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>DELIVERY DATE</Text>
        <Pressable
          onPress={handleToggleDateMenu}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel="Select delivery date"
          style={({ pressed }) => [
            styles.inputRow,
            errors.deliveryDate && styles.inputRowError,
            pressed && styles.pressed,
          ]}
        >
          <Feather name="calendar" size={16} color={colors.textMuted} />

          {values.deliveryDate ? (
            <Text style={styles.dateValue}>{values.deliveryDate}</Text>
          ) : (
            <View style={styles.datePlaceholderWrapper}>
              <View style={styles.datePlaceholderBar} />
            </View>
          )}

          <Feather
            name={isDateMenuOpen ? 'chevron-up' : 'chevron-down'}
            size={16}
            color={colors.textMuted}
          />
        </Pressable>

        {isDateMenuOpen ? (
          <View style={styles.dateMenu}>
            {dateOptions.map((option) => {
              const isSelected = values.deliveryDate === option.value;

              return (
                <Pressable
                  key={option.value}
                  onPress={() => handleSelectDate(option.value)}
                  style={({ pressed }) => [
                    styles.dateMenuItem,
                    isSelected && styles.dateMenuItemSelected,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.dateMenuText,
                      isSelected && styles.dateMenuTextSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                  {isSelected ? (
                    <Feather
                      name="check"
                      size={14}
                      color={colors.goldenYellow}
                    />
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {errors.deliveryDate ? (
          <Text style={styles.errorText}>{errors.deliveryDate}</Text>
        ) : null}
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>PERSONAL MESSAGE (OPTIONAL)</Text>
        <View
          style={[
            styles.textareaContainer,
            errors.personalMessage && styles.inputRowError,
          ]}
        >
          <TextInput
            value={values.personalMessage}
            onChangeText={(text) => onChange('personalMessage', text)}
            onBlur={() => onBlur('personalMessage')}
            placeholder="Happy birthday! Build your own world with PARADISE. Enjoy the drop."
            placeholderTextColor={colors.textMuted}
            multiline
            textAlignVertical="top"
            maxLength={300}
            editable={!disabled}
            style={styles.textarea}
            accessibilityLabel="Personal message"
          />
        </View>
        {errors.personalMessage ? (
          <Text style={styles.errorText}>{errors.personalMessage}</Text>
        ) : null}
      </View>
    </View>
  );
}

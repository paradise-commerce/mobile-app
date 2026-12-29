import { SafeAreaView }                 from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Feather }                      from '@expo/vector-icons';
import { AppHeader }                    from '@/shared/components/AppHeader';
import { colors }                       from '@/shared/theme';
import { GiftIcon }                     from '@/shared/ui/icons';
import { GiftCardCheckoutForm }         from '../components/GiftCardCheckoutForm';
import { useGiftCardCheckoutForm }      from '../hooks/useGiftCardCheckoutForm';
import { styles }                       from './GiftCardCheckoutPage.styles';

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import {
  DEFAULT_GIFT_CARD_AMOUNT,
  DEFAULT_GIFT_CARD_DELIVERY_METHOD,
  formatGiftCardAmount,
  getDeliveryOptionSummary,
  type GiftCardDeliveryMethod,
} from '../types';

function parseAmountParam(value?: string | string[]): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = Number(raw);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    return DEFAULT_GIFT_CARD_AMOUNT;
  }

  return parsed;
}

function parseDeliveryMethodParam(
  value?: string | string[],
): GiftCardDeliveryMethod {
  const raw = Array.isArray(value) ? value[0] : value;

  if (raw === 'physical' || raw === 'email') {
    return raw;
  }

  return DEFAULT_GIFT_CARD_DELIVERY_METHOD;
}

export function GiftCardCheckoutPage() {
  const params = useLocalSearchParams<{
    amount?: string | string[];
    deliveryMethod?: string | string[];
  }>();

  const amount = parseAmountParam(params.amount);
  const deliveryMethod = parseDeliveryMethodParam(params.deliveryMethod);

  const formattedAmount = formatGiftCardAmount(amount);
  const deliverySummary = getDeliveryOptionSummary(deliveryMethod);

  const {
    values,
    errors,
    serverError,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useGiftCardCheckoutForm();

  function handleEditSelection() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/gift-card' as never);
  }

  async function handlePurchasePress() {
    const result = await handleSubmit({
      amount,
      deliveryMethod,
    });

    if (!result) {
      return;
    }

    Alert.alert(
      'Gift card ready',
      `${formatGiftCardAmount(result.amount)} (${deliverySummary}) for ${result.recipientName} (${result.recipientEmail}).`,
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <AppHeader title="GIFT CARD CHECKOUT" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            onPress={handleEditSelection}
            accessibilityRole="button"
            accessibilityLabel="Edit gift card selection"
            style={({ pressed }) => [
              styles.summaryCard,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.summaryLeft}>
              <GiftIcon
                size={20}
                color={colors.goldenYellow}
                strokeWidth={1.8}
              />

              <View style={styles.summaryTextGroup}>
                <Text style={styles.summaryTitle}>PARADISE GIFT CARD</Text>
                <Text style={styles.summarySubtitle}>
                  {`${formattedAmount} • ${deliverySummary}`}
                </Text>
              </View>
            </View>

            <Feather name="chevron-right" size={18} color={colors.warmCream} />
          </Pressable>

          <GiftCardCheckoutForm
            values={values}
            errors={errors}
            serverError={serverError}
            disabled={isSubmitting}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <Pressable
          onPress={handlePurchasePress}
          disabled={isSubmitting}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.purchaseButton,
            isSubmitting && styles.purchaseButtonDisabled,
            pressed && styles.pressed,
          ]}
        >
          <GiftIcon size={24} color={colors.warmCream} strokeWidth={1.8} />
          <Text style={styles.purchaseButtonText}>
            {`PURCHASE GIFT CARD - ${formattedAmount}`}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

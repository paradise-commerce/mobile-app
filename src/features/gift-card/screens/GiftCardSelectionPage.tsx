import { useEffect, useState }        from 'react';
import { SafeAreaView }               from 'react-native-safe-area-context';
import { router }                     from 'expo-router';
import { Feather }                    from '@expo/vector-icons';
import { AppHeader }                  from '@/shared/components/AppHeader';
import { colors }                     from '@/shared/theme';
import { GiftCardInfoSection }        from '../components/GiftCardInfoSection';
import { GiftCardAmountSection }      from '../components/GiftCardAmountSection';
import { GiftCardDeliverySection }    from '../components/GiftCardDeliverySection';
import { clearGiftCardCheckoutDraft } from '../hooks/useGiftCardCheckoutForm';
import { validateCustomAmount }       from '../validation/giftCardValidation';
import { styles }                     from './GiftCardSelectionPage.styles';

import {
  Pressable,
  ScrollView,
  Text,
  View
} from 'react-native';

import {
  DEFAULT_GIFT_CARD_AMOUNT,
  DEFAULT_GIFT_CARD_DELIVERY_METHOD,
  type GiftCardAmountOption,
  type GiftCardDeliveryMethod,
} from '../types';

export function GiftCardSelectionPage() {
  const [selectedAmountOption, setSelectedAmountOption] =
    useState<GiftCardAmountOption>(DEFAULT_GIFT_CARD_AMOUNT);

  const [customAmount, setCustomAmount] = useState('');

  const [customAmountError, setCustomAmountError] = useState<
    string | undefined
  >(undefined);

  const [deliveryMethod, setDeliveryMethod] =
    useState<GiftCardDeliveryMethod>(DEFAULT_GIFT_CARD_DELIVERY_METHOD);

  useEffect(() => {
    return () => {
      clearGiftCardCheckoutDraft();
    };
  }, []);

  function handleSelectAmountOption(option: GiftCardAmountOption) {
    setSelectedAmountOption(option);

    if (option !== 'custom') {
      setCustomAmountError(undefined);
    }
  }

  function handleCustomAmountChange(value: string) {
    setCustomAmount(value);
    setCustomAmountError(undefined);
  }

  function handleCustomAmountBlur() {
    if (selectedAmountOption === 'custom') {
      setCustomAmountError(validateCustomAmount(customAmount));
    }
  }

  function handleContinue() {
    let resolvedAmount: number;

    if (selectedAmountOption === 'custom') {
      const error = validateCustomAmount(customAmount);

      if (error) {
        setCustomAmountError(error);
        return;
      }

      resolvedAmount = Number(customAmount.trim().replace(',', '.'));
    } else {
      resolvedAmount = selectedAmountOption;
    }

    router.push({
      pathname: '/gift-card/checkout',
      params: {
        amount: String(resolvedAmount),
        deliveryMethod,
      },
    });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <AppHeader title="GIFT CARD" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <GiftCardInfoSection />

        <GiftCardAmountSection
          selectedOption={selectedAmountOption}
          customAmount={customAmount}
          customAmountError={customAmountError}
          onSelectOption={handleSelectAmountOption}
          onCustomAmountChange={handleCustomAmountChange}
          onCustomAmountBlur={handleCustomAmountBlur}
        />

        <GiftCardDeliverySection
          selectedMethod={deliveryMethod}
          onSelectMethod={setDeliveryMethod}
        />
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleContinue}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.continueButton,
            pressed && styles.continueButtonPressed,
          ]}
        >
          <Text style={styles.continueButtonText}>CONTINUE TO CHECKOUT</Text>
          <Feather name="chevron-right" size={18} color={colors.warmCream} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

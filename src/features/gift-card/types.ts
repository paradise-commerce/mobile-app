export type GiftCardDeliveryMethod = 'email' | 'physical';
export type GiftCardPresetAmount = 25 | 50 | 100;
export type GiftCardAmountOption = GiftCardPresetAmount | 'custom';

export interface GiftCardDeliveryOption {
  id: GiftCardDeliveryMethod;
  title: string;
  description: string;
  summaryLabel: string;
}

export interface GiftCardSelectionParams {
  amount: number;
  deliveryMethod: GiftCardDeliveryMethod;
}

export const GIFT_CARD_PRESET_AMOUNTS: readonly GiftCardPresetAmount[] = [ 25, 50, 100 ];
export const DEFAULT_GIFT_CARD_AMOUNT: GiftCardPresetAmount = 50;
export const DEFAULT_GIFT_CARD_DELIVERY_METHOD: GiftCardDeliveryMethod = 'email';

export const GIFT_CARD_DELIVERY_OPTIONS: readonly GiftCardDeliveryOption[] = [
  {
    id: 'email',
    title: 'SEND VIA EMAIL (INSTANT)',
    description: 'Instant digital delivery with a personal note',
    summaryLabel: 'DIGITAL EDITION',
  },
  {
    id: 'physical',
    title: 'PHYSICAL GIFT CARD',
    description: 'Premium custom packaging delivered in 2-4 days',
    summaryLabel: 'PHYSICAL EDITION',
  },
];

export function getDeliveryOptionSummary(
  method: GiftCardDeliveryMethod,
): string {
  const found = GIFT_CARD_DELIVERY_OPTIONS.find(
    (option) => option.id === method,
  );

  return found ? found.summaryLabel : 'DIGITAL EDITION';
}

export function formatGiftCardAmount(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

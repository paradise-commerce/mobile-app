export type GiftCardCheckoutFormValues = {
  recipientName: string;
  recipientEmail: string;
  deliveryDate: string;
  personalMessage: string;
};

export type GiftCardCheckoutFormErrors = Partial<
  Record<keyof GiftCardCheckoutFormValues, string>
>;

export const initialGiftCardCheckoutValues: GiftCardCheckoutFormValues = {
  recipientName: '',
  recipientEmail: '',
  deliveryDate: '',
  personalMessage: '',
};

const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 320;
const MESSAGE_MAX_LENGTH = 300;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeGiftCardEmail(email: string): string {
  return email.trim();
}

export function validateCustomAmount(value: string): string | undefined {
  const trimmed = value.trim().replace(',', '.');

  if (!trimmed) {
    return 'Enter a custom amount.';
  }

  const parsed = Number(trimmed);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    return 'Enter a valid positive amount.';
  }

  if (parsed < 5) {
    return 'Minimum gift card amount is $5.';
  }

  if (parsed > 1000) {
    return 'Maximum gift card amount is $1000.';
  }

  return undefined;
}

export function validateRecipientName(value: string): string | undefined {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'Enter recipient name.';
  }

  if (trimmed.length > NAME_MAX_LENGTH) {
    return `Name must be at most ${NAME_MAX_LENGTH} characters.`;
  }

  return undefined;
}

export function validateRecipientEmail(value: string): string | undefined {
  const email = normalizeGiftCardEmail(value);

  if (!email) {
    return 'Enter recipient email.';
  }

  if (email.length > EMAIL_MAX_LENGTH) {
    return `Email must be at most ${EMAIL_MAX_LENGTH} characters.`;
  }

  if (!EMAIL_PATTERN.test(email)) {
    return 'Enter a valid email address.';
  }

  return undefined;
}

export function validateDeliveryDate(value: string): string | undefined {
  if (!value.trim()) {
    return 'Select a delivery date.';
  }

  return undefined;
}

export function validatePersonalMessage(value: string): string | undefined {
  if (value.length > MESSAGE_MAX_LENGTH) {
    return `Message must be at most ${MESSAGE_MAX_LENGTH} characters.`;
  }

  return undefined;
}

export function validateGiftCardCheckoutForm(
  values: GiftCardCheckoutFormValues,
): GiftCardCheckoutFormErrors {
  const errors: GiftCardCheckoutFormErrors = {};

  const candidates = {
    recipientName: validateRecipientName(values.recipientName),
    recipientEmail: validateRecipientEmail(values.recipientEmail),
    deliveryDate: validateDeliveryDate(values.deliveryDate),
    personalMessage: validatePersonalMessage(values.personalMessage),
  };

  for (const key of Object.keys(candidates) as (keyof GiftCardCheckoutFormValues)[]) {
    const error = candidates[key];

    if (error) {
      errors[key] = error;
    }
  }

  return errors;
}

export function hasGiftCardCheckoutErrors(
  errors: GiftCardCheckoutFormErrors,
): boolean {
  return Object.values(errors).some(Boolean);
}

export function normalizeGiftCardCheckoutValues(
  values: GiftCardCheckoutFormValues,
): GiftCardCheckoutFormValues {
  return {
    recipientName: values.recipientName.trim(),
    recipientEmail: normalizeGiftCardEmail(values.recipientEmail),
    deliveryDate: values.deliveryDate.trim(),
    personalMessage: values.personalMessage.trim(),
  };
}

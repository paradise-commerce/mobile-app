import { useRef, useState }             from 'react';
import type { GiftCardSelectionParams } from '../types';

import {
  initialGiftCardCheckoutValues,
  validateGiftCardCheckoutForm,
  hasGiftCardCheckoutErrors,
  normalizeGiftCardCheckoutValues,
  type GiftCardCheckoutFormValues,
  type GiftCardCheckoutFormErrors,
} from '../validation/giftCardValidation';

export type GiftCardCheckoutSubmitResult =
  GiftCardSelectionParams &
  GiftCardCheckoutFormValues;

let draftValues: GiftCardCheckoutFormValues = initialGiftCardCheckoutValues;

export function clearGiftCardCheckoutDraft(): void {
  draftValues = initialGiftCardCheckoutValues;
}

export function useGiftCardCheckoutForm() {
  const [values, setValues] = useState<GiftCardCheckoutFormValues>(
    () => draftValues,
  );

  const [errors, setErrors] = useState<GiftCardCheckoutFormErrors>({});

  const [serverError, setServerError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submittingRef = useRef(false);

  function handleChange(
    field: keyof GiftCardCheckoutFormValues,
    value: string,
  ): void {
    const nextValues: GiftCardCheckoutFormValues = {
      ...draftValues,
      [field]: value,
    };

    draftValues = nextValues;
    setValues(nextValues);

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

    setServerError(null);
  }

  function resetForm(): void {
    clearGiftCardCheckoutDraft();
    setValues(initialGiftCardCheckoutValues);
    setErrors({});
    setServerError(null);
  }

  function handleBlur(field: keyof GiftCardCheckoutFormValues): void {
    const validationErrors = validateGiftCardCheckoutForm(values);

    setErrors((previous) => ({
      ...previous,
      [field]: validationErrors[field],
    }));
  }

  async function handleSubmit(
    selection: GiftCardSelectionParams,
  ): Promise<GiftCardCheckoutSubmitResult | null> {
    if (submittingRef.current) {
      return null;
    }

    setServerError(null);

    const validationErrors = validateGiftCardCheckoutForm(values);

    setErrors(validationErrors);

    if (hasGiftCardCheckoutErrors(validationErrors)) {
      return null;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const normalized = normalizeGiftCardCheckoutValues(values);

      resetForm();

      return {
        ...selection,
        ...normalized,
      };
    } catch {
      setServerError('Could not process your request. Please try again.');

      return null;
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return {
    values,
    errors,
    serverError,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
}
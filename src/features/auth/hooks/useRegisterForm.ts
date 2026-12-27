import { useRef, useState } from 'react';

import { signUp } from '../services/authService';

import type { AuthUser } from '../authTypes';

import {
  initialRegisterValues,
  validateRegisterForm,
  hasRegisterFormErrors,
  normalizeRegisterValues,
  type RegisterFormValues,
  type RegisterFormErrors,
} from '../validation/registerValidation';

export function useRegisterForm() {
  const [values, setValues] =
    useState<RegisterFormValues>(initialRegisterValues);

  const [errors, setErrors] =
    useState<RegisterFormErrors>({});

  const [serverError, setServerError] =
    useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const submittingRef = useRef(false);

  function handleChange(
    field: keyof RegisterFormValues,
    value: string,
  ): void {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
      ...(field === 'password'
        ? { confirmPassword: undefined }
        : {}),
    }));

    setServerError(null);
  }

  function handleBlur(
    field: keyof RegisterFormValues,
  ): void {
    const validationErrors =
      validateRegisterForm(values);

    setErrors((previous) => ({
      ...previous,
      [field]: validationErrors[field],
    }));
  }

  async function handleSubmit(): Promise<AuthUser | null> {
    if (submittingRef.current) {
      return null;
    }

    setServerError(null);

    const validationErrors =
      validateRegisterForm(values);

    setErrors(validationErrors);

    if (hasRegisterFormErrors(validationErrors)) {
      return null;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const user = await signUp(
        normalizeRegisterValues(values),
      );

      setValues(initialRegisterValues);
      setErrors({});

      return user;
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : '';

      const isNetworkError =
        /fetch failed|network request failed|connectexception|failed to connect|connection refused/i.test(
          message,
        );

      setServerError(
        isNetworkError
          ? 'Не вдалося підключитися до сервера. Спробуйте ще раз.'
          : 'Не вдалося створити акаунт. Перевірте дані або спробуйте увійти, якщо акаунт вже існує.',
      );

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
  };
}

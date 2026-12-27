import { useRef, useState } from 'react';

import { signIn } from '../services/authService';

import type { AuthUser } from '../authTypes';

import {
  normalizeEmail,
  validateLoginEmail,
  validateLoginPassword,
  validateLoginForm,
  hasLoginFormErrors,
  type LoginFormErrors,
} from '../validation/loginValidation';

export function useLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] =
    useState<LoginFormErrors>({});

  const [serverError, setServerError] =
    useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const submittingRef = useRef(false);

  function handleEmailChange(value: string): void {
    setEmail(value);
    setServerError(null);

    setErrors((previous) => ({
      ...previous,
      email: undefined,
    }));
  }

  function handlePasswordChange(value: string): void {
    setPassword(value);
    setServerError(null);

    setErrors((previous) => ({
      ...previous,
      password: undefined,
    }));
  }

  function handleEmailBlur(): void {
    setErrors((previous) => ({
      ...previous,
      email: validateLoginEmail(email),
    }));
  }

  function handlePasswordBlur(): void {
    setErrors((previous) => ({
      ...previous,
      password: validateLoginPassword(password),
    }));
  }

  async function handleSubmit(): Promise<AuthUser | null> {
    if (submittingRef.current) {
      return null;
    }

    setServerError(null);

    const validationErrors = validateLoginForm({
      email,
      password,
    });

    setErrors(validationErrors);

    if (hasLoginFormErrors(validationErrors)) {
      return null;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const user = await signIn({
        email: normalizeEmail(email),
        password,
      });

      setPassword('');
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
          : 'Не вдалося увійти. Перевірте введені дані або спробуйте пізніше.',
      );

      return null;
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return {
    email,
    password,
    errors,
    serverError,
    isSubmitting,
    handleEmailChange,
    handlePasswordChange,
    handleEmailBlur,
    handlePasswordBlur,
    handleSubmit,
  };
}

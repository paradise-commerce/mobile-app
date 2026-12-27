export type LoginFormValues = {
  email: string;
  password: string;
};

export type LoginFormErrors = Partial<
  Record<keyof LoginFormValues, string>
>;

const EMAIL_MAX_LENGTH = 320;
const PASSWORD_MAX_LENGTH = 128;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(
  email: string,
): string {
  return email.trim();
}

export function validateLoginEmail(
  value: string,
): string | undefined {
  const email = normalizeEmail(value);

  if (!email) {
    return 'Введіть електронну пошту.';
  }

  if (email.length > EMAIL_MAX_LENGTH) {
    return 'Електронна пошта не може містити більше 320 символів.';
  }

  if (!EMAIL_PATTERN.test(email)) {
    return 'Введіть коректну електронну пошту.';
  }

  return undefined;
}

export function validateLoginPassword(
  password: string,
): string | undefined {
  if (!password) {
    return 'Введіть пароль.';
  }

  if (password.length > PASSWORD_MAX_LENGTH) {
    return 'Пароль не може містити більше 128 символів.';
  }

  return undefined;
}

export function validateLoginForm(
  values: LoginFormValues,
): LoginFormErrors {
  const errors: LoginFormErrors = {};

  const emailError = validateLoginEmail(
    values.email,
  );

  const passwordError = validateLoginPassword(
    values.password,
  );

  if (emailError) {
    errors.email = emailError;
  }

  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}

export function hasLoginFormErrors(
  errors: LoginFormErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

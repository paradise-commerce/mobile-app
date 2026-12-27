import {
  normalizeEmail,
  validateLoginEmail,
} from './loginValidation';

export type RegisterFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type RegisterFormErrors = Partial<
  Record<keyof RegisterFormValues, string>
>;

export const initialRegisterValues: RegisterFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export function validateRegisterName(
  value: string,
): string | undefined {
  if (value.trim().length > 100) {
    return 'Максимальна довжина — 100 символів.';
  }

  return undefined;
}

export function validateRegisterPassword(
  password: string,
): string | undefined {
  if (password.length < 8) {
    return 'Пароль має містити щонайменше 8 символів.';
  }

  if (password.length > 128) {
    return 'Пароль не може містити більше 128 символів.';
  }

  if (!/\p{L}/u.test(password)) {
    return 'Пароль має містити хоча б одну літеру.';
  }

  if (!/[0-9]/.test(password)) {
    return 'Пароль має містити хоча б одну цифру.';
  }

  return undefined;
}

export function validateConfirmPassword(
  password: string,
  confirmation: string,
): string | undefined {
  if (!confirmation) {
    return 'Підтвердіть пароль.';
  }

  if (password !== confirmation) {
    return 'Паролі не збігаються.';
  }

  return undefined;
}

export function validateRegisterForm(
  values: RegisterFormValues,
): RegisterFormErrors {
  const errors: RegisterFormErrors = {};

  const candidates = {
    firstName: validateRegisterName(values.firstName),
    lastName: validateRegisterName(values.lastName),
    email: validateLoginEmail(values.email),
    password: validateRegisterPassword(values.password),
    confirmPassword: validateConfirmPassword(
      values.password,
      values.confirmPassword,
    ),
  };

  for (const key of Object.keys(candidates) as
    (keyof RegisterFormValues)[]) {
    const error = candidates[key];

    if (error) {
      errors[key] = error;
    }
  }

  return errors;
}

export function hasRegisterFormErrors(
  errors: RegisterFormErrors,
): boolean {
  return Object.values(errors).some(Boolean);
}

export function normalizeRegisterValues(
  values: RegisterFormValues,
) {
  return {
    firstName: values.firstName.trim() || null,
    lastName: values.lastName.trim() || null,
    email: normalizeEmail(values.email),
    password: values.password,
  };
}

import type { components } from '@/shared/api';

type Schemas = components['schemas'];

export type RegisterRequest = Schemas['RegisterRequest'];

export type LoginRequest = Schemas['LoginRequest'];

export type AuthResponse = Schemas['AuthResponse'];

export type AuthUser = Schemas['AuthUserResponse'];

export type LogoutRequest = Schemas['LogoutRequest'];

export type ChangePasswordRequest =
  Schemas['ChangePasswordRequest'];

export type OAuthLoginRequest =
  Schemas['OAuthLoginRequest'];

export type GuestSession =
  Schemas['GuestSessionResponse'];

export type GuestMergeSummary =
  Schemas['GuestMergeSummaryResponse'];

import axios from 'axios';
import { authHttp } from './auth-http';

export interface AuthUser {
  id?: number | string;
  name?: string;
  username?: string;
  email?: string;
  member_type?: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface SignUpInput extends SignInInput {
  name: string;
}

export async function signIn(input: SignInInput): Promise<AuthUser> {
  const { data } = await authHttp.post<unknown>('/sign-in', input);
  return parseAuthUser(data);
}

export async function signUp(input: SignUpInput): Promise<void> {
  await authHttp.post('/sign-up', input);
}

export async function signOut(): Promise<void> {
  await authHttp.post('/sign-out');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function optionalString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function optionalId(value: unknown): number | string | undefined {
  return typeof value === 'number' || typeof value === 'string'
    ? value
    : undefined;
}

function parseAuthUser(payload: unknown): AuthUser {
  if (!isRecord(payload)) {
    throw new Error('The authentication API returned an invalid user response.');
  }

  const candidate = isRecord(payload.user)
    ? payload.user
    : isRecord(payload.data)
      ? isRecord(payload.data.user)
        ? payload.data.user
        : payload.data
      : payload;

  const user = {
    id: optionalId(candidate.id),
    name: optionalString(candidate.name),
    username: optionalString(candidate.username),
    email: optionalString(candidate.email),
    member_type: optionalString(candidate.member_type),
  };

  if (
    user.id === undefined &&
    !user.name &&
    !user.username &&
    !user.email
  ) {
    throw new Error('The authentication API returned an invalid user response.');
  }

  return user;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const { data } = await authHttp.get<unknown>('/me');
    return parseAuthUser(data);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }

    throw error;
  }
}

export function getAuthErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const responseData: unknown = error.response?.data;
    if (isRecord(responseData)) {
      const message =
        optionalString(responseData.message) ??
        optionalString(responseData.detail) ??
        optionalString(responseData.error);
      if (message) return message;
    }

    if (!error.response) {
      return 'Unable to reach the authentication service. Please try again.';
    }
  }

  if (error instanceof Error && error.message) return error.message;
  return 'Authentication failed. Please try again.';
}

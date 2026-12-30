'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  signIn,
  signOut,
  signUp,
  type AuthUser,
  type SignInInput,
  type SignUpInput,
} from '../api/auth-api';
import { authKeys } from './use-auth';

export function useSignIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: SignInInput) => signIn(input),
    onSuccess: (user: AuthUser) => {
      queryClient.setQueryData(authKeys.currentUser, user);
    },
  });
}

export function useSignUp() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: SignUpInput) => signUp(input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser }),
  });
}

export function useSignOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.setQueryData(authKeys.currentUser, null);
    },
  });
}

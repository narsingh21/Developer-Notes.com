'use client';

import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '../api/auth-api';

export const authKeys = {
  currentUser: ['auth', 'current-user'] as const,
};

export function useAuth() {
  return useQuery({
    queryKey: authKeys.currentUser,
    queryFn: getCurrentUser,
  });
}

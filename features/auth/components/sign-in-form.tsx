'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { getAuthErrorMessage } from '../api/auth-api';
import { useSignIn } from '../hooks/use-auth-mutations';

export function SignInForm() {
  const router = useRouter();
  const mutation = useSignIn();
  const [errorMessage, setErrorMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');

    const formData = new FormData(event.currentTarget);
    mutation.mutate(
      {
        email: String(formData.get('email')).trim(),
        password: String(formData.get('password')),
      },
      {
        onSuccess: () => router.replace('/'),
        onError: (error) => setErrorMessage(getAuthErrorMessage(error)),
      },
    );
  }

  return (
    <form className='space-y-5' onSubmit={handleSubmit}>
      <div className='space-y-2'>
        <label htmlFor='email' className='text-sm font-medium'>
          Email
        </label>
        <input
          id='email'
          name='email'
          type='email'
          autoComplete='email'
          required
          className='h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring'
          placeholder='you@example.com'
        />
      </div>

      <div className='space-y-2'>
        <label htmlFor='password' className='text-sm font-medium'>
          Password
        </label>
        <input
          id='password'
          name='password'
          type='password'
          autoComplete='current-password'
          required
          className='h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring'
          placeholder='Enter your password'
        />
      </div>

      {errorMessage && (
        <p role='alert' className='text-sm text-destructive'>
          {errorMessage}
        </p>
      )}

      <Button type='submit' className='h-11 w-full' disabled={mutation.isPending}>
        {mutation.isPending ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  );
}

'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { getAuthErrorMessage } from '../api/auth-api';
import { useSignUp } from '../hooks/use-auth-mutations';

export function SignUpForm() {
  const router = useRouter();
  const mutation = useSignUp();
  const [errorMessage, setErrorMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get('password'));
    if (password !== String(formData.get('confirmPassword'))) {
      setErrorMessage('The passwords do not match.');
      return;
    }

    mutation.mutate(
      {
        name: String(formData.get('name')).trim(),
        email: String(formData.get('email')).trim(),
        password,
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
        <label htmlFor='name' className='text-sm font-medium'>
          Name
        </label>
        <input
          id='name'
          name='name'
          type='text'
          autoComplete='name'
          minLength={2}
          required
          className='h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring'
          placeholder='Your name'
        />
      </div>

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
          autoComplete='new-password'
          minLength={8}
          required
          className='h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring'
          placeholder='At least 8 characters'
        />
      </div>

      <div className='space-y-2'>
        <label htmlFor='confirmPassword' className='text-sm font-medium'>
          Confirm password
        </label>
        <input
          id='confirmPassword'
          name='confirmPassword'
          type='password'
          autoComplete='new-password'
          minLength={8}
          required
          className='h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring'
          placeholder='Enter your password again'
        />
      </div>

      {errorMessage && (
        <p role='alert' className='text-sm text-destructive'>
          {errorMessage}
        </p>
      )}

      <Button type='submit' className='h-11 w-full' disabled={mutation.isPending}>
        {mutation.isPending ? 'Creating account...' : 'Create account'}
      </Button>
    </form>
  );
}

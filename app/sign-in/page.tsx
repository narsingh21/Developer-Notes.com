import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthCard } from '@/features/auth/components/auth-card';
import { SignInForm } from '@/features/auth/components/sign-in-form';

export const metadata: Metadata = {
  title: 'Sign in | Developer Notes',
};

export default function SignInPage() {
  return (
    <AuthCard
      title='Welcome back'
      description='Sign in to continue to Developer Notes.'
      footer={
        <>
          New to Developer Notes?{' '}
          <Link
            href='/sign-up'
            className='font-medium text-foreground underline-offset-4 hover:underline'
          >
            Create an account
          </Link>
        </>
      }
    >
      <SignInForm />
    </AuthCard>
  );
}

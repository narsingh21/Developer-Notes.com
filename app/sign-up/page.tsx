import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthCard } from '@/features/auth/components/auth-card';
import { SignUpForm } from '@/features/auth/components/sign-up-form';

export const metadata: Metadata = {
  title: 'Create an account | Developer Notes',
};

export default function SignUpPage() {
  return (
    <AuthCard
      title='Create your account'
      description='Join Developer Notes and keep learning.'
      footer={
        <>
          Already have an account?{' '}
          <Link
            href='/sign-in'
            className='font-medium text-foreground underline-offset-4 hover:underline'
          >
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm />
    </AuthCard>
  );
}

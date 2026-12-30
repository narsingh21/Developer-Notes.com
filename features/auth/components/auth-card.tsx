import Link from 'next/link';
import type { ReactNode } from 'react';

interface AuthCardProps {
  title: string;
  description: string;
  footer: ReactNode;
  children: ReactNode;
}

export function AuthCard({
  title,
  description,
  footer,
  children,
}: AuthCardProps) {
  return (
    <section className='mx-auto w-full max-w-md px-4 py-12 sm:py-16'>
      <div className='mb-8 text-center'>
        <Link
          href='/'
          className='text-sm font-semibold tracking-wide text-primary'
        >
          DEVELOPER NOTES
        </Link>
        <h1 className='mt-5 font-heading text-3xl font-bold tracking-tight'>
          {title}
        </h1>
        <p className='mt-2 text-sm text-muted-foreground'>{description}</p>
      </div>

      <div className='rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8'>
        {children}
        <div className='mt-6 border-t border-border pt-5 text-center text-sm text-muted-foreground'>
          {footer}
        </div>
      </div>
    </section>
  );
}

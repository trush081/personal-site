import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import AuthCard from '@/components/Template/AuthCard';
import LoginForm from '@/components/Dashboard/LoginForm';
import { getAuthState } from '@/lib/auth';
import { safeRedirect } from '@/lib/redirect';

export const metadata: Metadata = {
  title: 'Sign in',
  robots: { index: false, follow: false },
};

const Login = async ({ searchParams }: { searchParams: Promise<{ next?: string }> }) => {
  const { next } = await searchParams;
  // Already signed in: go straight to where they were headed.
  if ((await getAuthState()).status !== 'signed-out') redirect(safeRedirect(next));

  return (
    <AuthCard title="Sign in" id="login">
      <LoginForm next={next} />
    </AuthCard>
  );
};

export default Login;

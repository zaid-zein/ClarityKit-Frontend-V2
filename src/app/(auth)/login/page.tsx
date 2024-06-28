'use client';

import { LoginForm } from '@/components/login-form';
import { VerifyOTPForm } from '@/components/verify-otp-form';
import { useVerifyAccount } from '@/providers/verify-account-provider';

export default function LoginPage() {
  const { email, password } = useVerifyAccount();

  if (email && password) {
    return <VerifyOTPForm variant="login" />;
  }

  return <LoginForm />;
}

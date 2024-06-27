'use client';

import { RegisterForm } from '@/components/register-form';
import { VerifyOTPForm } from '@/components/verify-otp-form';
import { useVerifyAccount } from '@/providers/verify-account-provider';

export default function RegisterPage() {
  const { email } = useVerifyAccount();

  if (email) {
    return <VerifyOTPForm />;
  }

  return <RegisterForm />;
}

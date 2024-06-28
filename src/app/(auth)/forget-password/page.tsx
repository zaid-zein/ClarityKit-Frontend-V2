'use client';

import { ForgetPassword } from '@/components/forget-password-form';
import { ResetPasswordForm } from '@/components/reset-password-form';
import { VerifyOTPForm } from '@/components/verify-otp-form';
import { useVerifyAccount } from '@/providers/verify-account-provider';

export default function ForgetPasswordPage() {
  const { email, token } = useVerifyAccount();

  if (token) {
    return <ResetPasswordForm />;
  }

  if (email) {
    return <VerifyOTPForm variant="forget-password" />;
  }

  return <ForgetPassword />;
}

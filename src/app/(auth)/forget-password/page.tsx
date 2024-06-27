'use client';

import { ForgetPassword } from '@/components/forget-password-form';
import { ResetPasswordForm } from '@/components/reset-password-form';
import { VerifyOTPForm } from '@/components/verify-otp-form';
import { useResetPassword } from '@/providers/reset-password-provider';

export default function ForgetPasswordPage() {
  const { email, token } = useResetPassword();

  if (token) {
    return <ResetPasswordForm />;
  }

  if (email) {
    return <VerifyOTPForm />;
  }

  return <ForgetPassword />;
}

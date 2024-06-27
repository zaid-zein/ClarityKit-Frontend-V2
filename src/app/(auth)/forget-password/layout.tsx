import React from 'react';

import { ResetPasswordProvider } from '@/providers/reset-password-provider';

export default function ForgetPasswordLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ResetPasswordProvider>{children}</ResetPasswordProvider>;
}

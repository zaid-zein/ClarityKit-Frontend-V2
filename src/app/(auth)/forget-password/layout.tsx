import React from 'react';

import { VerifyAccountProvider } from '@/providers/verify-account-provider';

export default function ForgetPasswordLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <VerifyAccountProvider>{children}</VerifyAccountProvider>;
}

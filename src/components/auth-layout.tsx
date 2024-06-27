import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import type { PropsWithChildren } from 'react';

import { AUTH_GUARD, USER_GUARD } from '@/constants/auth';
import { AuthProvider } from '@/providers/auth-provider';
import * as userService from '@/services/user-service';

export default async function AuthLayout({ children }: PropsWithChildren) {
  const [creditBalance, userInfo] = await Promise.all([userService.getCreditBalance(), userService.getUserInfo()]);
  const headerList = headers();
  const pathname = headerList.get('x-current-path');

  if (pathname && !userInfo.success && AUTH_GUARD.some((path) => path.includes(pathname))) {
    return redirect('/login');
  }

  if (pathname && userInfo.success && USER_GUARD.some((path) => path.includes(pathname))) {
    return redirect('/preprocessing');
  }

  return (
    <AuthProvider {...(userInfo.success ? { ...userInfo.data, credits: creditBalance.data } : {})}>
      {children}
    </AuthProvider>
  );
}

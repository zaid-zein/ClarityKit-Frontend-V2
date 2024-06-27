'use client';

import type { PropsWithChildren } from 'react';
import React, { createContext, useContext, useState } from 'react';

interface UserResetInfo {
  email?: string;
  otp?: number;
  token?: string;
}

interface ResetPasswordContextValue extends UserResetInfo {
  updateUserInfo?(data: UserResetInfo): void;
}

const resetPasswordDefaultValue: ResetPasswordContextValue = {
  updateUserInfo: () => {},
  email: '',
  token: '',
  otp: 0,
};

const ResetPasswordContext = createContext(resetPasswordDefaultValue);

export const useResetPassword = () => useContext(ResetPasswordContext);

export const ResetPasswordProvider = ({ children }: PropsWithChildren) => {
  const [userResetInfo, setUserResetInfo] = useState<UserResetInfo>({
    email: '',
    token: '',
    otp: 0,
  });

  const updateUserInfo = (data: UserResetInfo) => {
    setUserResetInfo((prev) => ({ ...prev, ...data }));
  };

  const values = {
    updateUserInfo,
    ...userResetInfo,
  };

  return <ResetPasswordContext.Provider value={values}>{children}</ResetPasswordContext.Provider>;
};

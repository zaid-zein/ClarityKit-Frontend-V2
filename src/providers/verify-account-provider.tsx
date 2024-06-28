'use client';

import type { PropsWithChildren } from 'react';
import React, { createContext, useContext, useState } from 'react';

interface VerifyAccountInfo {
  email?: string;
  otp?: number;
  token?: string;
  password?: string;
}

interface VerifyAccountContextValue extends VerifyAccountInfo {
  updateVerifyAccountInfo(data: VerifyAccountInfo): void;
}

const verifyAccountDefaultValue: VerifyAccountContextValue = {
  updateVerifyAccountInfo: () => {},
  email: '',
  token: '',
  password: '',
};

const VerifyAccountContext = createContext(verifyAccountDefaultValue);

export const useVerifyAccount = () => useContext(VerifyAccountContext);

export const VerifyAccountProvider = ({ children }: PropsWithChildren) => {
  const [verifyAccountInfo, setVerifyAccountInfo] = useState<VerifyAccountInfo>({});

  const updateVerifyAccountInfo = (data: VerifyAccountInfo) => {
    setVerifyAccountInfo((prev) => ({ ...prev, ...data }));
  };

  const values = {
    updateVerifyAccountInfo,
    ...verifyAccountInfo,
  };

  return <VerifyAccountContext.Provider value={values}>{children}</VerifyAccountContext.Provider>;
};

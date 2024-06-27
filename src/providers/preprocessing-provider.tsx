'use client';

import type { PropsWithChildren } from 'react';
import React, { createContext, useContext, useState } from 'react';

// import { useConfirmNavigationAway } from '@/hooks/useConfirmNavigationAway';

type StageKey = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const MAX_STAGE = 7;
export const MIN_STAGE = 1;

interface PreprocessingInfo {
  activeStage?: StageKey;
  preprocessImage?: string;
  postprocessImage?: string;
  imageName?: string;
  imageType?: string;
  isPending?: boolean;
}

interface PreprocessingContextValue extends Required<PreprocessingInfo> {
  forward(): void;
  backward(): void;
  reset(): void;
  update(data: PreprocessingInfo): void;
}

const preprocessingDefaultValue: PreprocessingContextValue = {
  activeStage: 1,
  preprocessImage: '',
  postprocessImage: '',
  imageName: '',
  imageType: '',
  isPending: false,
  forward: () => {},
  backward: () => {},
  reset: () => {},
  update: () => {},
};

const PreprocessingContext = createContext(preprocessingDefaultValue);

export const usePreprocessing = () => useContext(PreprocessingContext);

export const PreprocessingProvider = ({ children }: PropsWithChildren) => {
  const [preprocessingInfo, setPreprocessingInfo] = useState<Required<PreprocessingInfo>>({
    activeStage: 1,
    preprocessImage: '',
    postprocessImage: '',
    imageName: '',
    imageType: '',
    isPending: false,
  });

  //   useConfirmNavigationAway();

  const forward = () => {
    setPreprocessingInfo((prev) => ({
      ...prev,
      activeStage: MAX_STAGE === prev.activeStage ? prev.activeStage : ((prev.activeStage + 1) as StageKey),
    }));
  };

  const backward = () => {
    setPreprocessingInfo((prev) => ({
      ...prev,
      activeStage: MIN_STAGE === prev.activeStage ? prev.activeStage : ((prev.activeStage - 1) as StageKey),
    }));
  };

  const reset = () => {
    setPreprocessingInfo((prev) => ({
      ...prev,
      activeStage: 1 as StageKey,
    }));
  };

  const update = (data: PreprocessingInfo) => {
    setPreprocessingInfo((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const values = {
    ...preprocessingInfo,
    forward,
    reset,
    backward,
    update,
  };

  return <PreprocessingContext.Provider value={values}>{children}</PreprocessingContext.Provider>;
};

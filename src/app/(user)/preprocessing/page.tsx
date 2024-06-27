'use client';

import dynamic from 'next/dynamic';
import React from 'react';

import { Icons } from '@/components/icons';
import { usePreprocessing } from '@/providers/preprocessing-provider';

const stageComponents = {
  1: dynamic(() => import('@/components/preprocessing/edit-image'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  2: dynamic(() => import('@/components/preprocessing/enhance-photo'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  3: dynamic(() => import('@/components/preprocessing/photo-colorizer'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  4: dynamic(() => import('@/components/preprocessing/remove-background'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  5: dynamic(() => import('@/components/preprocessing/face-extraction'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  6: dynamic(() => import('@/components/preprocessing/blur-image'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  7: dynamic(() => import('@/components/preprocessing/final-edit-image'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
};

export default function PreprocessingPage() {
  const { activeStage } = usePreprocessing();
  const ActiveComponent = stageComponents[activeStage];

  return <ActiveComponent />;
}

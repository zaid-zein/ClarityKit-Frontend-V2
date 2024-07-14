'use client';

import dynamic from 'next/dynamic';
import React from 'react';

import { Icons } from '@/components/icons';
import {
  EDIT_IMAGE,
  ENHANCE_PHOTO,
  PHOTO_COLORIZER,
  REMOVE_BACKGROUND,
  FACE_EXTRACTION,
  BLUR_IMAGE,
  FINAL_EDIT_IMAGE,
  usePreprocessing,
} from '@/providers/preprocessing-provider';

const stageComponents = {
  [EDIT_IMAGE]: dynamic(() => import('@/components/preprocessing/edit-image-view/edit-image'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  [ENHANCE_PHOTO]: dynamic(() => import('@/components/preprocessing/enhance-photo-view/enhance-photo'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  [PHOTO_COLORIZER]: dynamic(() => import('@/components/preprocessing/photo-colorizer-view/photo-colorizer'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  [REMOVE_BACKGROUND]: dynamic(() => import('@/components/preprocessing/remove-background-view/remove-background'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  [FACE_EXTRACTION]: dynamic(() => import('@/components/preprocessing/face-extraction-view/face-extraction'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  [BLUR_IMAGE]: dynamic(() => import('@/components/preprocessing/blur-image-view/blur-image'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
  [FINAL_EDIT_IMAGE]: dynamic(() => import('@/components/preprocessing/final-edit-image-view/final-edit-image'), {
    loading: () => <Icons.loader className="mx-auto mb-4 size-10 animate-spin" />,
  }),
};

export default function PreprocessingPage() {
  const { activeStage } = usePreprocessing();
  const ActiveComponent = stageComponents[activeStage];

  return <ActiveComponent />;
}

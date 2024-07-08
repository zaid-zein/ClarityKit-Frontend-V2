'use client';

import type { PropsWithChildren, RefObject } from 'react';
import React, { createContext, useContext, useRef, useState } from 'react';
import type { ReactCropperElement } from 'react-cropper';

type StageData = {
  postprocessingImage?: string;
  preprocessingImage?: string;
  confirmed?: boolean;
};

type Stages =
  | 'BLUR_IMAGE'
  | 'EDIT_IMAGE'
  | 'ENHANCE_PHOTO'
  | 'PHOTO_COLORIZER'
  | 'REMOVE_BACKGROUND'
  | 'FACE_EXTRACTION'
  | 'FINAL_EDIT_IMAGE';

type Metadata = {
  imageName?: string;
  imageType?: string;
  imageHeight?: number;
  imageWidth?: number;
  postImageHeight?: number;
  postImageWidth?: number;
};

type EditorStages = Record<Stages, StageData>;

interface PreprocessingContextValue {
  metadata: Metadata;
  stages: EditorStages;
  activeStage: Stages;
  isPending: boolean;
  cropperRef: RefObject<ReactCropperElement> | null;
  forward(): void;
  unConfirm(): void;
  reset(): void;
  skip(): void;
  updateActiveStage(value: Stages): void;
  updateIsPending(value: boolean): void;
  updateMetadata(value: Metadata): void;
  updateStage(name: Stages, value: StageData): void;
}

export const EDIT_IMAGE = 'EDIT_IMAGE';
export const ENHANCE_PHOTO = 'ENHANCE_PHOTO';
export const PHOTO_COLORIZER = 'PHOTO_COLORIZER';
export const REMOVE_BACKGROUND = 'REMOVE_BACKGROUND';
export const FACE_EXTRACTION = 'FACE_EXTRACTION';
export const BLUR_IMAGE = 'BLUR_IMAGE';
export const FINAL_EDIT_IMAGE = 'FINAL_EDIT_IMAGE';

export const EDITOR_STEPS = [
  { id: EDIT_IMAGE, title: 'Edit Image' },
  { id: ENHANCE_PHOTO, title: 'Enhance Photo' },
  { id: PHOTO_COLORIZER, title: 'Photo Colorizer' },
  { id: REMOVE_BACKGROUND, title: 'Remove Background' },
  { id: FACE_EXTRACTION, title: 'Face Extraction' },
  { id: BLUR_IMAGE, title: 'Blur Image' },
  { id: FINAL_EDIT_IMAGE, title: 'Edit Image' },
];

const STAGES_ORDER: Stages[] = [
  EDIT_IMAGE,
  ENHANCE_PHOTO,
  PHOTO_COLORIZER,
  REMOVE_BACKGROUND,
  FACE_EXTRACTION,
  BLUR_IMAGE,
  FINAL_EDIT_IMAGE,
];

export const MAX_STAGE = 7;
export const MIN_STAGE = 1;

const initialMetadata = {
  imageName: '',
  imageType: '',
  imageWidth: 0,
  imageHeight: 0,
};

const initialStages = {
  [EDIT_IMAGE]: {
    postprocessingImage: '',
    preprocessingImage: '',
    confirmed: false,
  },
  [ENHANCE_PHOTO]: {
    postprocessingImage: '',
    preprocessingImage: '',
    confirmed: true,
  },
  [PHOTO_COLORIZER]: {
    postprocessingImage: '',
    preprocessingImage: '',
    confirmed: true,
  },
  [REMOVE_BACKGROUND]: {
    postprocessingImage: '',
    preprocessingImage: '',
    confirmed: true,
  },
  [FACE_EXTRACTION]: {
    postprocessingImage: '',
    preprocessingImage: '',
    confirmed: true,
  },
  [BLUR_IMAGE]: {
    postprocessingImage: '',
    preprocessingImage: '',
    confirmed: false,
  },
  [FINAL_EDIT_IMAGE]: {
    postprocessingImage: '',
    preprocessingImage: '',
    confirmed: false,
  },
};

const preprocessingDefaultValue: PreprocessingContextValue = {
  metadata: initialMetadata,
  isPending: false,
  activeStage: EDIT_IMAGE,
  stages: initialStages,
  cropperRef: null,
  forward: () => {},
  unConfirm: () => {},
  reset: () => {},
  skip: () => {},
  updateMetadata: () => {},
  updateIsPending: () => {},
  updateActiveStage: () => {},
  updateStage: () => {},
};

const PreprocessingContext = createContext(preprocessingDefaultValue);

export const usePreprocessing = () => useContext(PreprocessingContext);

export const PreprocessingProvider = ({ children }: PropsWithChildren) => {
  const [stages, setStages] = useState<EditorStages>(initialStages);
  const [metadata, setMetadata] = useState<Metadata>(initialMetadata);
  const [isPending, setIsPending] = useState(false);
  const [activeStage, setActiveStage] = useState<Stages>(EDIT_IMAGE);
  const cropperRef = useRef<ReactCropperElement>(null);

  const forward = () => {
    const lastStage = STAGES_ORDER.at(-1);
    if (activeStage === lastStage) return;

    const currentStageIndex = STAGES_ORDER.indexOf(activeStage);
    const nextStage = STAGES_ORDER[currentStageIndex + 1];
    const { postprocessingImage, preprocessingImage } = stages[activeStage];
    const { postImageHeight, postImageWidth, imageHeight, imageWidth } = metadata;

    const updatedImage = postprocessingImage || preprocessingImage;
    const updatedImageHeight = postImageHeight || imageHeight;
    const updatedImageWidth = postImageWidth || imageWidth;

    setActiveStage(nextStage);
    updateMetadata({ imageHeight: updatedImageHeight, imageWidth: updatedImageWidth });
    updateStage(nextStage, { preprocessingImage: updatedImage });
  };

  const unConfirm = () => {
    updateStage(activeStage, { confirmed: false, postprocessingImage: '' });
  };

  const skip = () => {
    const lastStage = STAGES_ORDER.at(-1);
    if (activeStage === lastStage) return;

    const currentStageIndex = STAGES_ORDER.indexOf(activeStage);
    const nextStage = STAGES_ORDER[currentStageIndex + 1];
    const { preprocessingImage } = stages[activeStage];

    setActiveStage(nextStage);
    updateStage(nextStage, { preprocessingImage });
  };

  const reset = () => {
    setStages(initialStages);
    setIsPending(false);
    setActiveStage(EDIT_IMAGE);
    setMetadata(initialMetadata);
  };

  const updateStage = (name: Stages, value: StageData) => {
    setStages((prevState) => ({
      ...prevState,
      [name]: {
        ...prevState[name],
        ...value,
      },
    }));
  };

  const updateActiveStage = (value: Stages) => {
    setActiveStage(value);
  };

  const updateIsPending = (value: boolean) => {
    setIsPending(value);
  };

  const updateMetadata = (value: Metadata) => {
    setMetadata((prevState) => ({
      ...prevState,
      ...value,
    }));
  };

  const values = {
    metadata,
    isPending,
    activeStage,
    stages,
    cropperRef,
    updateMetadata,
    updateIsPending,
    updateActiveStage,
    updateStage,
    forward,
    unConfirm,
    reset,
    skip,
  };

  return <PreprocessingContext.Provider value={values}>{children}</PreprocessingContext.Provider>;
};

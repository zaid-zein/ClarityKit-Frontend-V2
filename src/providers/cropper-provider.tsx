'use client';

import type { RefObject, PropsWithChildren } from 'react';
import React, { createContext, useState, useContext, useRef } from 'react';
import { type ReactCropperElement } from 'react-cropper';

interface CropperData {
  name?: string;
  type?: string;
  width?: number;
  height?: number;
  originalImage?: string;
  previewImage?: string;
  finalImage?: string;
}

interface CropperContextValue {
  uploadFile(e: File[]): void;
  rotate(method: string): void;
  zoomIn(): void;
  zoomOut(): void;
  reset(): void;
  preview(): void;
  destroy(): void;
  confirm(): void;
  updateCropperData(data: CropperData): void;
  setDragMode(mode: 'crop' | 'move'): void;
  steps?: Record<string, string>[];
  cropperRef: RefObject<ReactCropperElement> | null;
  cropperData?: CropperData;
}

const cropperDefaultValue: CropperContextValue = {
  uploadFile: () => {},
  rotate: () => {},
  zoomIn: () => {},
  zoomOut: () => {},
  reset: () => {},
  preview: () => {},
  destroy: () => {},
  confirm: () => {},
  setDragMode: () => {},
  updateCropperData: () => {},
  cropperRef: null,
  cropperData: {},
  steps: [],
};

const CropperContext = createContext(cropperDefaultValue);

export const useCropper = () => useContext(CropperContext);

export const CropperProvider = ({ children }: PropsWithChildren) => {
  const [cropperData, setCropperData] = useState<CropperData>();
  const cropperRef = useRef<ReactCropperElement>(null);

  const uploadFile = (e: File[]) => {
    const file = e[0];

    const reader = new FileReader();
    reader.onload = () => {
      const { type = '', name = '' } = file;
      const image = new Image();
      image.src = reader.result as string;

      image.onload = () => {
        const { width, height } = image;

        setCropperData((prev) => ({
          ...prev,
          name,
          type,
          width,
          height,
          originalImage: image.src,
        }));
      };
    };

    reader.readAsDataURL(file);
  };

  const rotate = (method: string) => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    const data = cropper.getImageData();
    const { scaleY, scaleX } = data;

    const newScaleX = scaleX === 1 ? -1 : 1;
    const newScaleY = scaleY === 1 ? -1 : 1;

    switch (method) {
      case 'left':
        cropper.rotate(-90);
        break;
      case 'right':
        cropper.rotate(90);
        break;
      case 'flip-x':
        cropper.scale(newScaleX, scaleY);
        break;
      case 'flip-y':
        cropper.scale(scaleX, newScaleY);
        break;
    }
  };

  const zoomIn = () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    cropper.zoom(0.1);
  };

  const zoomOut = () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    cropper.zoom(-0.1);
  };

  const reset = () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    cropper.reset();
    cropper.clear();
    setCropperData((prev) => ({ ...prev, previewImage: '' }));
  };

  const preview = () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    const canvas = cropper.getCroppedCanvas();
    const previewImage = canvas.toDataURL();

    setCropperData((prev) => ({
      ...prev,
      previewImage,
    }));

    setTimeout(() => window.scrollTo(0, document.body.scrollHeight));
  };

  const confirm = () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    const canvas = cropper.getCroppedCanvas();
    const finalImage = canvas.toDataURL();
    const { width, height } = cropper.getData();

    setCropperData((prev) => ({
      ...prev,
      finalImage,
      width: width || cropperData?.width,
      height: height || cropperData?.height,
    }));

    cropper.destroy();
  };

  const destroy = () => {
    setCropperData(undefined);

    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    cropper.destroy();
  };

  const setDragMode = (mode: 'crop' | 'move') => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    cropper.setDragMode(mode);
  };

  const updateCropperData = (data: CropperData) => {
    setCropperData((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const values = {
    cropperData,
    cropperRef,
    reset,
    rotate,
    uploadFile,
    zoomIn,
    zoomOut,
    preview,
    destroy,
    confirm,
    setDragMode,
    updateCropperData,
  };

  return <CropperContext.Provider value={values}>{children}</CropperContext.Provider>;
};

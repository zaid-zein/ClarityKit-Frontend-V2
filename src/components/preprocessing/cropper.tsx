import React from 'react';
import { Cropper as ReactCropper } from 'react-cropper';

import { CustomizeButtons } from '@/components/preprocessing/customize-buttons';
import { useCropperKeydown } from '@/hooks/use-cropper-keydown';
import { usePreprocessing } from '@/providers/preprocessing-provider';

import 'cropperjs/dist/cropper.css';

interface CropperProps {
  src: string;
}

export const Cropper = ({ src }: CropperProps) => {
  const { cropperRef, metadata } = usePreprocessing();
  const { imageHeight, imageWidth } = metadata || {};
  const initialAspectRatio = imageWidth! / imageHeight!;

  useCropperKeydown();

  return (
    <div className="relative">
      <ReactCropper
        className="mx-12"
        dragMode="crop"
        initialAspectRatio={initialAspectRatio}
        minContainerHeight={604}
        movable
        zoomTo={0.8}
        ref={cropperRef}
        responsive
        src={src}
      />

      <CustomizeButtons />
    </div>
  );
};

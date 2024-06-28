import React from 'react';
import { Cropper as ReactCropper } from 'react-cropper';

import { useCropper } from '@/providers/cropper-provider';

import 'cropperjs/dist/cropper.css';

export const Cropper = () => {
  const { cropperRef, cropperData: { originalImage, width = 100, height = 100 } = {} } = useCropper();
  const initialAspectRatio = width / height;

  return (
    <ReactCropper
      dragMode="crop"
      initialAspectRatio={initialAspectRatio}
      minContainerHeight={604}
      movable
      zoomTo={0.8}
      ref={cropperRef}
      responsive
      src={originalImage}
    />
  );
};

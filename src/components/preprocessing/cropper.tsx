import React from 'react';
import { Cropper as ReactCropper } from 'react-cropper';

import { useCropper } from '@/providers/cropper-provider';

import 'cropperjs/dist/cropper.css';

export const Cropper = () => {
  const { cropperRef, cropperData: { originalImage } = {} } = useCropper();

  return (
    <ReactCropper
      dragMode="crop"
      initialAspectRatio={1}
      minContainerHeight={504}
      movable
      viewMode={1}
      ref={cropperRef}
      responsive
      src={originalImage}
    />
  );
};

import React from 'react';

import { BeforeAfterView } from '@/components/preprocessing/before-after-view';
import { Cropper } from '@/components/preprocessing/cropper';
import { CustomizeButtons } from '@/components/preprocessing/customize-buttons';
import { Dropzone } from '@/components/preprocessing/dropzone';
import { SinglePreview } from '@/components/preprocessing/single-preview';
import { useCropper } from '@/providers/cropper-provider';

const EditImage = () => {
  const { cropperData: { originalImage, previewImage, finalImage } = {} } = useCropper();

  if (finalImage) {
    return <SinglePreview src={finalImage} />;
  }

  if (originalImage && previewImage) {
    return (
      <>
        <div className="relative">
          <Cropper />
          <CustomizeButtons />
        </div>
        <BeforeAfterView beforeImage={originalImage} afterImage={previewImage} />
      </>
    );
  }

  if (originalImage) {
    return (
      <div className="relative">
        <Cropper />
        <CustomizeButtons />
      </div>
    );
  }

  return <Dropzone />;
};

export default EditImage;

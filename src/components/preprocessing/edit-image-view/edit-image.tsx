import React from 'react';

import { Cropper } from '@/components/preprocessing/cropper';
import { Dropzone } from '@/components/preprocessing/dropzone';
import { SinglePreview } from '@/components/preprocessing/single-preview';
import { usePreprocessing } from '@/providers/preprocessing-provider';

const EditImage = () => {
  const { stages, activeStage } = usePreprocessing();
  const { preprocessingImage, postprocessingImage, confirmed } = stages[activeStage] || {};

  if (confirmed) {
    return <SinglePreview src={postprocessingImage!} />;
  }

  if (preprocessingImage) {
    return <Cropper src={preprocessingImage} />;
  }

  return <Dropzone />;
};

export default EditImage;

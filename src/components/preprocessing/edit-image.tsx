import React from 'react';

import { Cropper } from '@/components/preprocessing/cropper';
import { Dropzone } from '@/components/preprocessing/dropzone';
import { usePreprocessing } from '@/providers/preprocessing-provider-v2';

import { SinglePreview } from './single-preview';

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

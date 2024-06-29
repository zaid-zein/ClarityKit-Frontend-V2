import React from 'react';

import { Cropper } from '@/components/preprocessing/cropper';
import { SinglePreview } from '@/components/preprocessing/single-preview';
import { usePreprocessing } from '@/providers/preprocessing-provider-v2';

const FinalEditImage = () => {
  const { stages, activeStage } = usePreprocessing();
  const { preprocessingImage, confirmed, postprocessingImage } = stages[activeStage] || {};

  if (confirmed) {
    return <SinglePreview src={postprocessingImage!} />;
  }

  if (preprocessingImage) {
    return <Cropper src={preprocessingImage} />;
  }
};

export default FinalEditImage;

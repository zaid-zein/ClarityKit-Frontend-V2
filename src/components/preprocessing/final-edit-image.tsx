import React from 'react';

import { SinglePreview } from '@/components/preprocessing/single-preview';
import { usePreprocessing } from '@/providers/preprocessing-provider';

const FinalEditImage = () => {
  const { postprocessImage, preprocessImage } = usePreprocessing();

  return <SinglePreview src={postprocessImage || preprocessImage} />;
};

export default FinalEditImage;

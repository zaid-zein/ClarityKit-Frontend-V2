import React from 'react';

import { KonvaCanvas } from '@/components/preprocessing/blur-image-view/konva-canvas';
import { usePreprocessing } from '@/providers/preprocessing-provider';

export const BlurPlayground = () => {
  const { stages, activeStage, metadata } = usePreprocessing();
  const { imageHeight, imageWidth } = metadata || {};
  const { preprocessingImage, postprocessingImage } = stages[activeStage];

  return (
    <>
      <div className="bg-stripes-gray my-8 grid min-h-[550px] w-full place-items-center justify-center p-8">
        <div className="relative">
          {!postprocessingImage && <KonvaCanvas />}
          <img src={postprocessingImage || preprocessingImage} width={imageWidth} height={imageHeight} alt="" />
        </div>
      </div>
    </>
  );
};

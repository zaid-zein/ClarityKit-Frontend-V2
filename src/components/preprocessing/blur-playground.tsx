import React from 'react';

import { KonvaCanvas } from '@/components/preprocessing/konva-canvas';
import { usePreprocessing } from '@/providers/preprocessing-provider';
import { enlargeAspect } from '@/utils/images';

export const BlurPlayground = () => {
  const { stages, activeStage, metadata } = usePreprocessing();
  const { imageHeight, imageWidth } = metadata || {};
  const [updateWidth, updateHeight] = enlargeAspect(imageWidth!, imageHeight!);

  return (
    <>
      <div className="bg-stripes-gray my-8 grid min-h-[550px] w-full place-items-center justify-center p-8">
        <div className="relative">
          <KonvaCanvas />
          <img
            className="border border-solid border-white"
            src={stages[activeStage].preprocessingImage!}
            width={updateWidth}
            height={updateHeight}
            alt=""
          />
        </div>
      </div>
    </>
  );
};

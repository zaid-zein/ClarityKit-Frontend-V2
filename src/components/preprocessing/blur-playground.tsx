import Image from 'next/image';
import React from 'react';

import { KonvaCanvas } from '@/components/preprocessing/Konva-canvas';
import { useCropper } from '@/providers/cropper-provider';
import { usePreprocessing } from '@/providers/preprocessing-provider';
import { enlargeAspect } from '@/utils/images';

export const BlurPlayground = () => {
  const { preprocessImage } = usePreprocessing();
  const { cropperData: { width = 100, height = 100 } = {} } = useCropper();
  const [updateWidth, updateHeight] = enlargeAspect(width, height);

  return (
    <>
      <div className="bg-stripes-gray grid min-h-[550px] w-full place-items-center justify-center p-8">
        <div className="relative">
          <KonvaCanvas />
          <Image
            className="border border-solid border-white"
            src={preprocessImage}
            width={updateWidth}
            height={updateHeight}
            alt=""
          />
        </div>
      </div>
    </>
  );
};

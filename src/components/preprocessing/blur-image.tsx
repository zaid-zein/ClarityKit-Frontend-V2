import React from 'react';

import { Icons } from '@/components/icons';
import { BeforeAfterView } from '@/components/preprocessing/before-after-view';
import { BlurConfig } from '@/components/preprocessing/blur-config';
import { BlurPlayground } from '@/components/preprocessing/blur-playground';
import { Button } from '@/components/ui/button';
import { useBlurImageProcessing } from '@/hooks/use-blur-image-processing';
import * as preprocessingService from '@/services/preprocessing-service';
import { cn } from '@/utils/cn';

const BlurImage = () => {
  const { isPending, preprocessImage, postprocessImage, processImageHandler } = useBlurImageProcessing(
    preprocessingService.blurImage
  );

  return (
    <>
      <h1 className="mb-4 flex items-center text-foreground/80">
        <Icons.draw className="mr-2 size-4" /> Start drawing...
      </h1>

      <BlurPlayground />
      <BlurConfig />

      <Button
        className={cn('mx-auto mb-4 flex text-center', {
          'pointer-events-none opacity-50': isPending || postprocessImage,
        })}
        onClick={processImageHandler}
      >
        {isPending && <Icons.loader className="mr-2 size-4 animate-spin" />} Blur Image
      </Button>
      <BeforeAfterView beforeImage={preprocessImage} afterImage={postprocessImage} />
    </>
  );
};

export default BlurImage;

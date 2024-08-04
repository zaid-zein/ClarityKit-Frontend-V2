import React from 'react';

import { Icons } from '@/components/icons';
import { BlurConfig } from '@/components/preprocessing/blur-image-view/blur-config';
import { BlurPlayground } from '@/components/preprocessing/blur-image-view/blur-playground';
import { SinglePreview } from '@/components/preprocessing/single-preview';
import { Button } from '@/components/ui/button';
import { useBlurImageProcessing } from '@/hooks/use-blur-image-processing';
import { BlurProvider } from '@/providers/blur-provider';
import * as preprocessingService from '@/services/preprocessing-service';
import { cn } from '@/utils/cn';

const BlurImage = () => {
  const { isPending, postprocessingImage, processImageHandler, confirmed } = useBlurImageProcessing(
    preprocessingService.blurImage
  );

  if (confirmed) {
    return <SinglePreview src={postprocessingImage!} />;
  }

  return (
    <>
      <Button
        className={cn('mx-auto mb-4 flex text-center', {
          'pointer-events-none opacity-50': isPending || postprocessingImage,
        })}
        onClick={processImageHandler}
      >
        {isPending && <Icons.loader className="mr-2 size-4 animate-spin" />} Blur Image
      </Button>

      <BlurConfig />
      <BlurPlayground />
    </>
  );
};

const BlurWrapper = () => {
  return (
    <BlurProvider>
      <BlurImage />
    </BlurProvider>
  );
};

export default BlurWrapper;

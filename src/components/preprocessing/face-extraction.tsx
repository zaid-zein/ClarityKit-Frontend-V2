import React from 'react';

import { Icons } from '@/components/icons';
import { BeforeAfterView } from '@/components/preprocessing/before-after-view';
import { SinglePreview } from '@/components/preprocessing/single-preview';
import { Button } from '@/components/ui/button';
import { useImageProcessing } from '@/hooks/use-image-processing';
import * as preprocessingService from '@/services/preprocessing-service';
import { cn } from '@/utils/cn';

const FaceExtraction = () => {
  const { postprocessingImage, preprocessingImage, isPending, processImageHandler, confirmed } = useImageProcessing(
    preprocessingService.faceExtraction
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
        {isPending && <Icons.loader className="mr-2 size-4 animate-spin" />} Face Extraction
      </Button>
      <BeforeAfterView beforeImage={preprocessingImage} afterImage={postprocessingImage} />
    </>
  );
};

export default FaceExtraction;

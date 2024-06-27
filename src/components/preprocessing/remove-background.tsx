import React from 'react';

import { Icons } from '@/components/icons';
import { BeforeAfterView } from '@/components/preprocessing/before-after-view';
import { Button } from '@/components/ui/button';
import { usePreprocessing } from '@/providers/preprocessing-provider';
import * as preprocessingService from '@/services/preprocessing-service';
import { cn } from '@/utils/cn';
import { convertUrlToFile } from '@/utils/preprocessing';

export const RemoveBackground = () => {
  const { preprocessImage, postprocessImage, imageName, imageType, update, isPending } = usePreprocessing();

  const removeBackgroundHandler = async () => {
    if (isPending || postprocessImage) return;

    try {
      update({ isPending: true });

      const file = await convertUrlToFile(preprocessImage, imageName, imageType);
      if (!file) return;

      const results = await preprocessingService.enhancePhoto(file, imageName, imageType);
      if (!results.success) return;

      const imageUrl = results.data;
      update({ postprocessImage: imageUrl, isPending: false });
    } catch (error) {
      console.log('Something went wrong!!', error);
    }
  };

  return (
    <>
      <Button
        className={cn('mx-auto mb-4 flex text-center', {
          'pointer-events-none opacity-50': isPending || postprocessImage,
        })}
        onClick={removeBackgroundHandler}
      >
        {isPending && <Icons.loader className="mr-2 size-4 animate-spin" />} Remove Background
      </Button>
      <BeforeAfterView beforeImage={preprocessImage} afterImage={postprocessImage} />
    </>
  );
};

export default RemoveBackground;

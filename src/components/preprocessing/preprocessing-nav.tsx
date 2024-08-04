'use client';

import React from 'react';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { BLUR_IMAGE, EDIT_IMAGE, FINAL_EDIT_IMAGE, usePreprocessing } from '@/providers/preprocessing-provider';
import { cn } from '@/utils/cn';
import { createImage, destroy } from '@/utils/cropper';
import { promptSaveAs } from '@/utils/preprocessing';

export const PreprocessingNav = () => {
  const {
    skip,
    unConfirm,
    forward,
    metadata: { imageName, imageWidth, imageHeight } = {},
    stages,
    updateStage,
    activeStage,
    reset,
    cropperRef,
    updateMetadata,
    isPending,
  } = usePreprocessing();
  const { confirmed, postprocessingImage, preprocessingImage } = stages[activeStage] || {};
  const isCropperEditorStage = [EDIT_IMAGE, FINAL_EDIT_IMAGE].includes(activeStage);
  const showPrevious = isCropperEditorStage || BLUR_IMAGE === activeStage;

  const hideNext = !showPrevious && !postprocessingImage;

  if (!preprocessingImage) return;

  return (
    <div className="mb-6 flex flex-wrap justify-between gap-3">
      <div className="flex flex-wrap gap-3">
        <Button
          size="icon"
          variant="destructive"
          onClick={() => {
            if (window.confirm('Do you really want to delete all the changes?')) {
              destroy(cropperRef?.current?.cropper);
              reset();
            }
          }}
          title="Delete"
        >
          <Icons.trash className="size-6" />
        </Button>
        <Button
          size="icon"
          variant="outline"
          onClick={() =>
            promptSaveAs(confirmed ? postprocessingImage || preprocessingImage : preprocessingImage, imageName)
          }
          title="Download"
        >
          <Icons.download className="size-6" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        {showPrevious && (
          <Button
            className={cn({ 'pointer-events-none opacity-50': !confirmed })}
            variant="outline"
            onClick={() => {
              if (!confirmed) return;

              unConfirm();
            }}
            title="Previous Step"
          >
            <Icons.back className="mr-2 size-6" />
            Previous
          </Button>
        )}

        <Button
          className={cn({ 'pointer-events-none opacity-50': activeStage === FINAL_EDIT_IMAGE || isPending })}
          variant="outline"
          onClick={() => skip()}
          title="Skip forward"
        >
          Skip
          <Icons.skipForward className="ml-2 size-6" />
        </Button>

        <Button
          className={cn({
            'pointer-events-none opacity-50':
              hideNext || (!confirmed && showPrevious) || activeStage === FINAL_EDIT_IMAGE,
          })}
          variant="outline"
          onClick={() => {
            if (hideNext || (!confirmed && showPrevious) || activeStage === FINAL_EDIT_IMAGE) return;
            forward();
          }}
          title="Proceed to next"
        >
          Next
          <Icons.next className="ml-2 size-6" />
        </Button>

        {isCropperEditorStage && (
          <Button
            className={cn({ 'pointer-events-none opacity-50': confirmed })}
            variant="outline"
            title="Proceed to next"
            onClick={() => {
              if (confirmed) return;

              const { url, width, height } = createImage(cropperRef?.current?.cropper) || {};
              const updatedImageHeight = height || imageHeight;
              const updatedImageWidth = width || imageWidth;

              updateMetadata({ imageHeight: updatedImageHeight, imageWidth: updatedImageWidth });
              updateStage(activeStage, { confirmed: true, postprocessingImage: url });
            }}
          >
            Confirm
            <Icons.confirm className="ml-2 size-6" />
          </Button>
        )}

        {BLUR_IMAGE === activeStage && (
          <Button
            className={cn({ 'pointer-events-none opacity-50': confirmed || !postprocessingImage })}
            variant="outline"
            onClick={() => {
              if (confirmed || !postprocessingImage) return;

              updateStage(activeStage, { confirmed: true });
            }}
            title="Proceed to next"
          >
            Confirm
            <Icons.confirm className="ml-2 size-6" />
          </Button>
        )}
      </div>
    </div>
  );
};

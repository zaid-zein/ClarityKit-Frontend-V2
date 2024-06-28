'use client';

import React from 'react';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { useCropper } from '@/providers/cropper-provider';
import { MAX_STAGE, MIN_STAGE, usePreprocessing } from '@/providers/preprocessing-provider';
import { promptSaveAs } from '@/utils/preprocessing';

export const PreprocessingNav = () => {
  const { cropperData: { originalImage, finalImage, type, name } = {}, preview, destroy, confirm } = useCropper();
  const { forward, activeStage, reset, update, postprocessImage, preprocessImage } = usePreprocessing();

  if (!originalImage) return null;

  const firstStage = activeStage === MIN_STAGE;
  const notFinalStage = activeStage !== MAX_STAGE;
  const editImageConfirmed = finalImage && firstStage;
  const postprocessingConfirmed = postprocessImage && notFinalStage;
  const enableNextButton = editImageConfirmed || postprocessingConfirmed;
  const downloadImage = postprocessImage || preprocessImage || finalImage;

  return (
    <div className="mb-6 flex flex-wrap justify-end gap-3">
      <Button
        variant="destructive"
        onClick={() => {
          if (window.confirm('Do you really want to delete?')) {
            destroy();
            reset();
          }
        }}
        title="Remove"
      >
        Delete
        <Icons.trash className="ml-2 size-6" />
      </Button>

      {!finalImage && (
        <Button variant="outline" onClick={() => preview()} title="preview">
          Preview
          <Icons.preview className="ml-2 size-6" />
        </Button>
      )}

      {downloadImage && (
        <Button variant="outline" onClick={() => promptSaveAs(downloadImage, name)} title="Download">
          Download
          <Icons.download className="ml-2 size-6" />
        </Button>
      )}

      {notFinalStage && (
        <Button
          variant="outline"
          onClick={() => {
            forward();
            update({
              preprocessImage: preprocessImage || originalImage,
              imageName: name,
              imageType: type,
              postprocessImage: '',
            });
          }}
          title="Skip forward"
        >
          Skip
          <Icons.skipForward className="ml-2 size-6" />
        </Button>
      )}

      {enableNextButton && (
        <Button
          variant="outline"
          onClick={() => {
            forward();
            update({
              preprocessImage: postprocessImage || finalImage,
              imageName: name,
              imageType: type,
              postprocessImage: '',
            });
          }}
          title="Proceed to next"
        >
          Next
          <Icons.next className="ml-2 size-6" />
        </Button>
      )}

      {!finalImage && (
        <Button
          variant="outline"
          onClick={() => {
            confirm();
          }}
          title="Proceed to next"
        >
          Confirm
          <Icons.confirm className="ml-2 size-6" />
        </Button>
      )}
    </div>
  );
};

import { useEffect } from 'react';

import { usePreprocessing } from '@/providers/preprocessing-provider';

export const useCropperKeydown = () => {
  const { cropperRef } = usePreprocessing();

  useEffect(() => {
    const cropper = cropperRef?.current?.cropper;

    // Handle Escape key to reset Cropper
    const handleEscape = (event: KeyboardEvent) => {
      if (cropper && event.key === 'Escape') {
        cropper.clear();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      cropper?.destroy();
    };
  }, [cropperRef]);
};

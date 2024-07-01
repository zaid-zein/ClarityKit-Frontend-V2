import React from 'react';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { usePreprocessing } from '@/providers/preprocessing-provider';
import { reset, rotate, setDragMode, zoomIn, zoomOut } from '@/utils/cropper';

export const CustomizeButtons = () => {
  const { cropperRef } = usePreprocessing();

  const getCropper = () => cropperRef?.current?.cropper;

  return (
    <Card className="absolute bottom-0 left-4 top-0 -translate-x-1/2 p-1 2xl:left-0">
      <div className="sticky top-[78px] inline-flex flex-col flex-wrap items-center justify-center gap-2">
        <Button size="icon" variant="outline" onClick={() => setDragMode('crop', getCropper())} title="Crop">
          <Icons.crop className="size-5" />
        </Button>
        <Button size="icon" variant="outline" onClick={() => setDragMode('move', getCropper())} title="Movable">
          <Icons.move className="size-5" />
        </Button>
        <Button size="icon" variant="outline" onClick={() => rotate('right', getCropper())} title="rotate right">
          <Icons.rotateRight className="size-5" />
        </Button>
        <Button size="icon" variant="outline" onClick={() => rotate('left', getCropper())} title="rotate left">
          <Icons.rotateLeft className="size-5" />
        </Button>
        <Button size="icon" variant="outline" onClick={() => rotate('flip-x', getCropper())} title="flip horizontal">
          <Icons.flipHorizontal className="size-5" />
        </Button>
        <Button size="icon" variant="outline" onClick={() => rotate('flip-y', getCropper())} title="rotate vertical">
          <Icons.flipVertical className="size-5" />
        </Button>
        <Button size="icon" variant="outline" onClick={() => zoomIn(getCropper())} title="zoom in">
          <Icons.zoomIn className="size-5" />
        </Button>
        <Button size="icon" variant="outline" onClick={() => zoomOut(getCropper())} title="zoom out">
          <Icons.zoomOut className="size-5" />
        </Button>
        <Button
          size="icon"
          variant="destructive"
          onClick={() => {
            if (window.confirm('Do you really want to revert all the changes?')) reset(getCropper());
          }}
          title="reset to original"
        >
          <Icons.cancel className="size-5" />
        </Button>
      </div>
    </Card>
  );
};

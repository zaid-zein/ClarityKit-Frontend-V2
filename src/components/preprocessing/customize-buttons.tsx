import React from 'react';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCropper } from '@/providers/cropper-provider';

export const CustomizeButtons = () => {
  const { rotate, zoomIn, zoomOut, reset, setDragMode } = useCropper();

  return (
    <Card className="absolute left-4 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 flex-col flex-wrap items-center justify-center gap-2 p-1 2xl:left-0">
      <Button size="icon" variant="outline" onClick={() => setDragMode('crop')} title="Crop">
        <Icons.crop className="size-5" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => setDragMode('move')} title="Movable">
        <Icons.move className="size-5" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => rotate('right')} title="rotate right">
        <Icons.rotateRight className="size-5" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => rotate('left')} title="rotate left">
        <Icons.rotateLeft className="size-5" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => rotate('flip-x')} title="flip horizontal">
        <Icons.flipHorizontal className="size-5" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => rotate('flip-y')} title="rotate vertical">
        <Icons.flipVertical className="size-5" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => zoomIn()} title="zoom in">
        <Icons.zoomIn className="size-5" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => zoomOut()} title="zoom out">
        <Icons.zoomOut className="size-5" />
      </Button>
      <Button
        size="icon"
        variant="destructive"
        onClick={() => {
          if (window.confirm('Do you really want to revert all the changes?')) {
            reset();
          }
        }}
        title="reset to original"
      >
        <Icons.cancel className="size-5" />
      </Button>
    </Card>
  );
};

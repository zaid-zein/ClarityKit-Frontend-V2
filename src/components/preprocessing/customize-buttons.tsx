import React from 'react';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCropper } from '@/providers/cropper-provider';
import { cn } from '@/utils/cn';

export const CustomizeButtons = () => {
  const { rotate, zoomIn, zoomOut, reset, setDragMode } = useCropper();

  return (
    <Card className={cn('mx-auto my-6 flex max-w-2xl flex-wrap items-center justify-center gap-2 p-2')}>
      <Button size="icon" variant="outline" onClick={() => setDragMode('crop')} title="Crop">
        <Icons.crop className="size-6" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => setDragMode('move')} title="Movable">
        <Icons.move className="size-6" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => rotate('right')} title="rotate right">
        <Icons.rotateRight className="size-6" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => rotate('left')} title="rotate left">
        <Icons.rotateLeft className="size-6" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => rotate('flip-x')} title="flip horizontal">
        <Icons.flipHorizontal className="size-6" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => rotate('flip-y')} title="rotate vertical">
        <Icons.flipVertical className="size-6" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => zoomIn()} title="zoom in">
        <Icons.zoomIn className="size-6" />
      </Button>
      <Button size="icon" variant="outline" onClick={() => zoomOut()} title="zoom out">
        <Icons.zoomOut className="size-6" />
      </Button>
      <Button size="icon" variant="destructive" onClick={() => reset()} title="reset to original">
        <Icons.cancel className="size-6" />
      </Button>
    </Card>
  );
};

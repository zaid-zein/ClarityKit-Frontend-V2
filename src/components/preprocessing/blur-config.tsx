import React from 'react';

import { Icons } from '@/components/icons';
import { Slider } from '@/components/ui/slider';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useBlur } from '@/providers/blur-provider';

export const BlurConfig = () => {
  const { updateTool, tool, updateStrokeWidth, updateBlurDegree, strokeWidth, blurDegree } = useBlur();

  return (
    <div className="mb-6 flex w-full max-w-xl flex-col flex-wrap items-start gap-5 *:grow">
      <ToggleGroup type="single" onValueChange={updateTool} defaultValue={tool}>
        <ToggleGroupItem value="pen">
          <Icons.pen className="size-6" />
        </ToggleGroupItem>
        <ToggleGroupItem value="eraser">
          <Icons.eraser className="size-6" />
        </ToggleGroupItem>
      </ToggleGroup>
      <div className="flex w-full gap-5">
        <div className="w-full text-foreground/90">
          <p>Brush Size:</p>
          <Slider
            className="mt-5"
            onValueChange={(value) => updateStrokeWidth(value[0])}
            defaultValue={[strokeWidth]}
            max={100}
            min={10}
            step={10}
          />
        </div>
        <div className="w-full text-foreground/90">
          <p>Blur degree:</p>
          <Slider
            className="mt-5"
            onValueChange={(value) => updateBlurDegree(value[0])}
            defaultValue={[blurDegree]}
            max={80}
            min={30}
            step={10}
          />
        </div>
      </div>
    </div>
  );
};

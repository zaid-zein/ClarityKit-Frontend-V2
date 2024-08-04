import React from 'react';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useBlur } from '@/providers/blur-provider';
import { usePreprocessing } from '@/providers/preprocessing-provider';
import { cn } from '@/utils/cn';

export const BlurConfig = () => {
  const { updateTool, tool, setStrokeWidth, setBlurDegree, strokeWidth, blurDegree, setLines } = useBlur();
  const { updateStage, activeStage, stages } = usePreprocessing();
  const { postprocessingImage } = stages[activeStage];

  return (
    <Card className="max-w-lg p-2">
      <div className="flex flex-wrap items-center gap-4">
        <Button
          size="icon"
          variant="destructive"
          title="reset to original"
          onClick={() => {
            if (window.confirm('Do you really want to revert all the changes?')) {
              updateStage(activeStage, { postprocessingImage: '' });
              setLines([]);
            }
          }}
        >
          <Icons.cancel className="size-5" />
        </Button>
        <div
          className={cn('flex flex-wrap items-center gap-4', { 'pointer-events-none opacity-50': postprocessingImage })}
        >
          <ToggleGroup className="flex" type="single" onValueChange={updateTool} defaultValue={tool}>
            <ToggleGroupItem value="pen">
              <Icons.pen className="size-6" />
            </ToggleGroupItem>
            <ToggleGroupItem value="eraser">
              <Icons.eraser className="size-6" />
            </ToggleGroupItem>
          </ToggleGroup>
          <Separator orientation="vertical" className="h-8" />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => setStrokeWidth((prev) => Math.min(prev + 10, 100))}
              title="increase brush size"
            >
              <Icons.plus className="size-5" />
            </Button>
            <div className="flex flex-col items-center text-sm">
              <span>Size</span>
              {strokeWidth}
            </div>
            <Button
              size="icon"
              variant="outline"
              onClick={() => setStrokeWidth((prev) => Math.max(prev - 10, 10))}
              title="decrease brush size"
            >
              <Icons.minus className="size-5" />
            </Button>
          </div>
          <Separator orientation="vertical" className="h-8" />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => setBlurDegree((prev) => Math.min(prev + 10, 80))}
              title="increase blur degree"
            >
              <Icons.plus className="size-5" />
            </Button>
            <div className="flex flex-col items-center text-sm">
              <span>Blur</span>
              {blurDegree} °
            </div>
            <Button
              size="icon"
              variant="outline"
              onClick={() => setBlurDegree((prev) => Math.max(prev - 10, 30))}
              title="decrease blur degree"
            >
              <Icons.minus className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

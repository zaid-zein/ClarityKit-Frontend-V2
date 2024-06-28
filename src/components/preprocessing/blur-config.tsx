import React from 'react';

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useBlur } from '@/providers/blur-provider';

export const BlurConfig = () => {
  const { updateTool, tool, updateStrokeWidth, strokeWidth } = useBlur();

  return (
    <div className="my-6 flex max-w-xs flex-wrap gap-2 *:grow">
      <Select onValueChange={updateTool} defaultValue={tool}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select a drawing type" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="pen">Pen</SelectItem>
            <SelectItem value="eraser">Eraser</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Slider
        className="mt-5"
        onValueChange={(value) => updateStrokeWidth(value[0])}
        defaultValue={[strokeWidth]}
        max={20}
        min={1}
        step={1}
      />
    </div>
  );
};

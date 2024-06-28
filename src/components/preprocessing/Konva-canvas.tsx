import type Konva from 'konva';
import React, { useRef, useState } from 'react';
import { Stage, Layer, Line } from 'react-konva';

import { useBlur } from '@/providers/blur-provider';
import { useCropper } from '@/providers/cropper-provider';

interface LineType {
  tool: string;
  points: number[];
  strokeWidth: number;
}

export const KonvaCanvas = () => {
  const { tool, strokeWidth, stageRef } = useBlur();
  const [lines, setLines] = useState<LineType[]>([]);
  const isDrawing = useRef(false);
  const { cropperData: { width = 100, height = 100 } = {} } = useCropper();

  const handleMouseDown = (evt: Konva.KonvaEventObject<MouseEvent>) => {
    const konvaElement = evt.target;
    if (!konvaElement) return;

    isDrawing.current = true;
    const pointerPosition = konvaElement.getStage()?.getPointerPosition();

    setLines((prevState) => [
      ...prevState,
      { tool, points: [pointerPosition?.x || 0, pointerPosition?.y || 0], strokeWidth },
    ]);
  };

  const handleMouseMove = (evt: Konva.KonvaEventObject<MouseEvent>) => {
    const konvaElement = evt.target;
    if (!isDrawing.current || !konvaElement) return;

    const stage = konvaElement.getStage();
    const pointerPosition = stage?.getPointerPosition();
    const lastLine = lines[lines.length - 1];
    lastLine.points = lastLine.points.concat([pointerPosition?.x || 0, pointerPosition?.y || 0]);
    lines.splice(lines.length - 1, 1, lastLine);
    setLines(lines.concat());
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  return (
    <div className="absolute inset-0">
      <Stage
        width={width}
        height={height}
        onMouseDown={handleMouseDown}
        onMousemove={handleMouseMove}
        onMouseup={handleMouseUp}
        ref={stageRef}
      >
        <Layer>
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke="#fff"
              strokeWidth={line.strokeWidth}
              tension={0.5}
              lineCap="round"
              lineJoin="round"
              globalCompositeOperation={line.tool === 'eraser' ? 'destination-out' : 'source-over'}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
};

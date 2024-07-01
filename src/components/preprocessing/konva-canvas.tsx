import type Konva from 'konva';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Stage, Layer, Line } from 'react-konva';

import { useBlur } from '@/providers/blur-provider';

interface LineType {
  tool: string;
  points: number[];
  strokeWidth: number;
}

const CustomCursor = () => {
  const { strokeWidth, stageRef } = useBlur();
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const konvaElement = stageRef.current;

    const updateCursorPos = () => {
      if (konvaElement) {
        const pointerPosition = konvaElement.getStage()?.getPointerPosition();
        if (pointerPosition) setCursorPos(pointerPosition);
      }
    };

    const hideCursor = () => {
      if (cursorRef.current) {
        cursorRef.current.style.display = 'none';
      }
    };

    const showCursor = () => {
      if (cursorRef.current) {
        cursorRef.current.style.display = 'block';
      }
    };

    window.addEventListener('mousemove', updateCursorPos);
    konvaElement.addEventListener('mouseleave', hideCursor);
    konvaElement.addEventListener('mouseenter', showCursor);

    return () => {
      window.removeEventListener('mousemove', updateCursorPos);
      konvaElement.removeEventListener('mouseleave', hideCursor);
      konvaElement.removeEventListener('mouseenter', showCursor);
    };
  }, [stageRef]);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
      style={{
        width: `${strokeWidth}px`,
        height: `${strokeWidth}px`,
        left: `${cursorPos.x}px`,
        top: `${cursorPos.y}px`,
        display: 'none',
      }}
    />
  );
};

export const KonvaCanvas = () => {
  const { tool, strokeWidth, stageRef } = useBlur();
  const [lines, setLines] = useState<LineType[]>([]);
  const isDrawing = useRef(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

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

  useLayoutEffect(() => {
    function fitStageIntoParentContainer() {
      const container = wrapperRef.current;
      const konvaElement = stageRef.current;
      if (!container || !konvaElement) return;

      const containerWidth = container.offsetWidth;
      const containerHeight = container.offsetHeight;

      konvaElement.width(containerWidth);
      konvaElement.height(containerHeight);
    }

    fitStageIntoParentContainer();
    window.addEventListener('resize', fitStageIntoParentContainer);

    return () => {
      window.removeEventListener('resize', fitStageIntoParentContainer);
    };
  }, [stageRef]);

  return (
    <div className="absolute inset-0" ref={wrapperRef}>
      <Stage
        onMouseDown={handleMouseDown}
        onMousemove={handleMouseMove}
        onMouseLeave={handleMouseUp}
        onMouseup={handleMouseUp}
        ref={stageRef}
      >
        <Layer>
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke={line.tool === 'eraser' ? '#fff' : '#ffffff75'}
              strokeWidth={line.strokeWidth}
              tension={0.5}
              lineCap="round"
              lineJoin="round"
              globalCompositeOperation={line.tool === 'eraser' ? 'destination-out' : 'source-over'}
            />
          ))}
        </Layer>
      </Stage>
      <CustomCursor />
    </div>
  );
};

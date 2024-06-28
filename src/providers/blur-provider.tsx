'use client';

/* eslint-disable  @typescript-eslint/no-explicit-any */
import type { PropsWithChildren } from 'react';
import React, { createContext, useContext, useRef, useState } from 'react';

interface BlurContextValue {
  tool: string;
  stageRef?: any;
  exportDrawingImage(): string;
  updateTool(value: string): void;
  updateStrokeWidth(value: number): void;
  strokeWidth: number;
}

const blurDefaultValue: BlurContextValue = {
  tool: 'pen',
  updateTool: () => {},
  exportDrawingImage: () => '',
  updateStrokeWidth: () => {},
  strokeWidth: 10,
};

const BlurContext = createContext(blurDefaultValue);

export const useBlur = () => useContext(BlurContext);

export const BlurProvider = ({ children }: PropsWithChildren) => {
  const stageRef = useRef<any>(null);
  const [tool, setTool] = useState('pen');
  const [strokeWidth, setStrokeWidth] = useState<number>(10);

  const updateTool = (value: string) => {
    setTool(value);
  };

  const updateStrokeWidth = (value: number) => {
    setStrokeWidth(value);
  };

  const exportDrawingImage = () => {
    const stage = stageRef.current;
    if (!stage || !stage.children) return '';

    const layer = stage.children[0];
    // Create a new canvas with the black background and white drawing
    const backgroundCanvas = document.createElement('canvas');
    backgroundCanvas.width = stage.width();
    backgroundCanvas.height = stage.height();
    const ctx = backgroundCanvas.getContext('2d');

    if (!ctx) return '';

    // Fill the background with black
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, backgroundCanvas.width, backgroundCanvas.height);

    // Draw the lines in white
    layer.children.forEach((shape: any) => {
      ctx.strokeStyle = 'white';
      ctx.lineWidth = shape.strokeWidth();
      ctx.lineCap = shape.lineCap();
      ctx.lineJoin = shape.lineJoin();
      ctx.beginPath();
      const points = shape.points();
      ctx.moveTo(points[0], points[1]);

      for (let i = 2; i < points.length; i += 2) {
        ctx.lineTo(points[i], points[i + 1]);
      }

      ctx.stroke();
    });

    return backgroundCanvas.toDataURL();
  };

  const values = {
    tool,
    strokeWidth,
    updateStrokeWidth,
    updateTool,
    stageRef,
    exportDrawingImage,
  };

  return <BlurContext.Provider value={values}>{children}</BlurContext.Provider>;
};

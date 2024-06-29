'use client';

/* eslint-disable  @typescript-eslint/no-explicit-any */
import type { PropsWithChildren } from 'react';
import React, { createContext, useContext, useRef, useState } from 'react';

interface BlurContextValue {
  tool: string;
  stageRef?: any;
  updateTool(value: string): void;
  updateStrokeWidth(value: number): void;
  strokeWidth: number;
}

const blurDefaultValue: BlurContextValue = {
  tool: 'pen',
  updateTool: () => {},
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

  const values = {
    tool,
    strokeWidth,
    updateStrokeWidth,
    updateTool,
    stageRef,
  };

  return <BlurContext.Provider value={values}>{children}</BlurContext.Provider>;
};

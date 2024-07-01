'use client';

/* eslint-disable  @typescript-eslint/no-explicit-any */
import type { PropsWithChildren } from 'react';
import React, { createContext, useContext, useRef, useState } from 'react';

interface BlurContextValue {
  tool: string;
  stageRef?: any;
  updateTool(value: string): void;
  updateStrokeWidth(value: number): void;
  updateBlurDegree(value: number): void;
  strokeWidth: number;
  blurDegree: number;
}

const blurDefaultValue: BlurContextValue = {
  tool: 'pen',
  updateTool: () => {},
  updateStrokeWidth: () => {},
  updateBlurDegree: () => {},
  strokeWidth: 10,
  blurDegree: 50,
};

const BlurContext = createContext(blurDefaultValue);

export const useBlur = () => useContext(BlurContext);

export const BlurProvider = ({ children }: PropsWithChildren) => {
  const stageRef = useRef<any>(null);
  const [tool, setTool] = useState('pen');
  const [strokeWidth, setStrokeWidth] = useState<number>(30);
  const [blurDegree, setBlurDegree] = useState<number>(50);

  const updateTool = (value: string) => {
    setTool(value);
  };

  const updateStrokeWidth = (value: number) => {
    setStrokeWidth(value);
  };

  const updateBlurDegree = (value: number) => {
    setBlurDegree(value);
  };

  const values = {
    blurDegree,
    stageRef,
    strokeWidth,
    tool,
    updateBlurDegree,
    updateStrokeWidth,
    updateTool,
  };

  return <BlurContext.Provider value={values}>{children}</BlurContext.Provider>;
};

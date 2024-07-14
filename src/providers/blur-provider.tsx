'use client';

/* eslint-disable  @typescript-eslint/no-explicit-any */
import type { PropsWithChildren } from 'react';
import React, { createContext, useContext, useRef, useState } from 'react';

interface LineType {
  tool: string;
  points: number[];
  strokeWidth: number;
}

interface BlurContextValue {
  tool: string;
  stageRef?: any;
  updateTool(value: string): void;
  setBlurDegree: React.Dispatch<React.SetStateAction<number>>;
  setStrokeWidth: React.Dispatch<React.SetStateAction<number>>;
  setLines: React.Dispatch<React.SetStateAction<LineType[]>>;
  strokeWidth: number;
  blurDegree: number;
  lines: LineType[];
}

const blurDefaultValue: BlurContextValue = {
  tool: 'pen',
  updateTool: () => {},
  setStrokeWidth: () => {},
  setBlurDegree: () => {},
  strokeWidth: 10,
  blurDegree: 50,
  setLines: () => {},
  lines: [],
};

const BlurContext = createContext(blurDefaultValue);

export const useBlur = () => useContext(BlurContext);

export const BlurProvider = ({ children }: PropsWithChildren) => {
  const stageRef = useRef<any>(null);
  const [lines, setLines] = useState<LineType[]>([]);
  const [tool, setTool] = useState('pen');
  const [strokeWidth, setStrokeWidth] = useState<number>(30);
  const [blurDegree, setBlurDegree] = useState<number>(50);

  const updateTool = (value: string) => {
    setTool(value);
  };

  const values = {
    blurDegree,
    stageRef,
    strokeWidth,
    tool,
    setBlurDegree,
    setStrokeWidth,
    updateTool,
    lines,
    setLines,
  };

  return <BlurContext.Provider value={values}>{children}</BlurContext.Provider>;
};

'use client';

import React from 'react';

import { EDITOR_STEPS, usePreprocessing } from '@/providers/preprocessing-provider';
import { cn } from '@/utils/cn';

interface EditorStepProps {
  id: string;
  order: number;
  title: string;
}

const EditorStep = ({ id, order, title }: EditorStepProps) => {
  const { activeStage } = usePreprocessing();

  return (
    <li
      className={cn('flex items-center space-x-2 text-foreground/70 rtl:space-x-reverse', {
        'text-foreground': activeStage === id,
      })}
      key={id}
    >
      <span
        className={cn('flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-foreground/70', {
          'text-foreground': activeStage === id,
        })}
      >
        {order}
      </span>
      <span>
        <h3 className="leading-tight md:text-sm lg:text-base">{title}</h3>
      </span>
    </li>
  );
};

export const EditorSteps = () => {
  return (
    <ol className="items-center justify-between space-y-4 pb-6 md:flex md:w-full md:space-x-4 md:space-y-0 rtl:space-x-reverse">
      {EDITOR_STEPS.map((step, index) => (
        <EditorStep key={step.id} {...step} order={index + 1} />
      ))}
    </ol>
  );
};

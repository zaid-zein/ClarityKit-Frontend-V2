'use client';

import React from 'react';

import { EDITOR_STEPS } from '@/constants/preprocessing';
import { usePreprocessing } from '@/providers/preprocessing-provider';
import { cn } from '@/utils/cn';

export const EditorSteps = () => {
  const { activeStage } = usePreprocessing();

  return (
    <ol className="items-center justify-between space-y-4 pb-6 md:flex md:w-full md:space-x-4 md:space-y-0 rtl:space-x-reverse">
      {EDITOR_STEPS.map((step) => (
        <li
          className={cn('flex items-center space-x-2 text-foreground/70 rtl:space-x-reverse', {
            'text-foreground': activeStage === step.number,
          })}
          key={step.number}
        >
          <span
            className={cn('flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-foreground/70', {
              'text-foreground': activeStage === step.number,
            })}
          >
            {step.number}
          </span>
          <span>
            <h3 className="leading-tight md:text-sm lg:text-base">{step.title}</h3>
          </span>
        </li>
      ))}
    </ol>
  );
};

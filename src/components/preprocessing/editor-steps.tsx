'use client';

import React from 'react';

import { EDITOR_STEPS, usePreprocessing } from '@/providers/preprocessing-provider-v2';
import { cn } from '@/utils/cn';

export const EditorSteps = () => {
  const { activeStage } = usePreprocessing();

  return (
    <ol className="items-center justify-between space-y-4 pb-6 md:flex md:w-full md:space-x-4 md:space-y-0 rtl:space-x-reverse">
      {EDITOR_STEPS.map((step, index) => (
        <li
          className={cn('flex items-center space-x-2 text-foreground/70 rtl:space-x-reverse', {
            'text-foreground': activeStage === step.id,
          })}
          key={step.id}
        >
          <span
            className={cn('flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-foreground/70', {
              'text-foreground': activeStage === step.id,
            })}
          >
            {index + 1}
          </span>
          <span>
            <h3 className="leading-tight md:text-sm lg:text-base">{step.title}</h3>
          </span>
        </li>
      ))}
    </ol>
  );
};

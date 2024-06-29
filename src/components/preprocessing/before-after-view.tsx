import React from 'react';

import {
  CompareImage,
  CompareOriginal,
  CompareUpdated,
  CompareWrapper,
} from '@/components/preprocessing/compare-wrapper';

interface BeforeAfterViewProps {
  beforeImage?: string;
  afterImage?: string;
}

export const BeforeAfterView = ({ beforeImage, afterImage }: BeforeAfterViewProps) => {
  return (
    <CompareWrapper>
      <CompareOriginal>
        <CompareImage src={beforeImage} />
      </CompareOriginal>
      <CompareUpdated>
        <CompareImage src={afterImage} />
      </CompareUpdated>
    </CompareWrapper>
  );
};

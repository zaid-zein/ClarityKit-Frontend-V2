import React, { type ComponentProps, type PropsWithChildren } from 'react';

import { Icons } from '@/components/icons';
import { Badge } from '@/components/ui/badge';

export const CompareWrapper = ({ children }: PropsWithChildren) => {
  return (
    <div className="relative">
      <Icons.compare className="absolute left-[calc(50%-2px)] top-1/2 size-8 -translate-x-1/2 -translate-y-1/2" />
      <div className="flex aspect-video flex-col divide-y *:grow md:flex-row md:divide-x md:divide-y-0">{children}</div>
    </div>
  );
};

export const CompareOriginal = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-col items-center px-5 py-6">
      <Badge variant="outline" className="mb-4">
        Original Image
      </Badge>
      {children}
    </div>
  );
};

export const CompareUpdated = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-col items-center px-5 py-6">
      <Badge variant="outline" className="mb-4">
        Updated Image
      </Badge>

      {children}
    </div>
  );
};

export const CompareImage = ({ src }: ComponentProps<'img'>) => {
  return (
    <div className="relative h-full min-h-[400px] w-full">
      <div className="bg-stripes-gray absolute inset-0 opacity-50"></div>
      <div
        className="relative h-full w-full bg-auto bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${src})`,
        }}
      />
    </div>
  );
};

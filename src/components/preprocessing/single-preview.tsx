import React from 'react';

interface SinglePreviewProps {
  src: string;
}

export const SinglePreview = ({ src }: SinglePreviewProps) => {
  return (
    <div className="bg-stripes-gray grid min-h-[550px] place-items-center py-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} className="mx-auto w-full" alt="" />
    </div>
  );
};

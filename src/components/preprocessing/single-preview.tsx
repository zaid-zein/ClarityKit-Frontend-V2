import React from 'react';

interface SinglePreviewProps {
  src: string;
}

export const SinglePreview = ({ src }: SinglePreviewProps) => {
  return (
    <div className="bg-stripes-gray grid aspect-video place-items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} className="mx-auto" alt="" />
    </div>
  );
};

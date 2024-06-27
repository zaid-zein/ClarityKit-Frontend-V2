import React from 'react';

import { EditorSteps } from '@/components/preprocessing/editor-steps';
import { PreprocessingNav } from '@/components/preprocessing/preprocessing-nav';
import { CropperProvider } from '@/providers/cropper-provider';
import { PreprocessingProvider } from '@/providers/preprocessing-provider';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CropperProvider>
      <PreprocessingProvider>
        <div className="mx-auto max-w-[1440px] px-3 md:px-6">
          <PreprocessingNav />
          <EditorSteps />
        </div>
        <section className="mx-auto max-w-7xl px-3 pb-8 md:px-6">{children}</section>
      </PreprocessingProvider>
    </CropperProvider>
  );
}

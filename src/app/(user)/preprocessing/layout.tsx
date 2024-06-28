import React from 'react';

import { Blocker } from '@/components/navigation-block';
import { EditorSteps } from '@/components/preprocessing/editor-steps';
import { PreprocessingNav } from '@/components/preprocessing/preprocessing-nav';
import { BlurProvider } from '@/providers/blur-provider';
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
        <BlurProvider>
          <Blocker />
          <div className="mx-auto max-w-[1440px] px-3 md:px-6">
            <PreprocessingNav />
            <EditorSteps />
          </div>
          <section className="pb:px-6 mx-auto mb-8 max-w-[1440px] px-3">{children}</section>
        </BlurProvider>
      </PreprocessingProvider>
    </CropperProvider>
  );
}

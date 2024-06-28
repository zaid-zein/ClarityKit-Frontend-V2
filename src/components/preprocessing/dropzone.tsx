import React from 'react';
import ReactDropzone from 'react-dropzone';

import { Icons } from '@/components/icons';
import { useCropper } from '@/providers/cropper-provider';

export const Dropzone = () => {
  const { uploadFile } = useCropper();

  return (
    <ReactDropzone
      onDropAccepted={uploadFile}
      multiple={false}
      accept={{
        'image/jpg': [],
        'image/jpeg': [],
        'image/png': [],
      }}
    >
      {({ getRootProps, getInputProps }) => (
        <div
          className="mx-auto flex aspect-video max-w-5xl cursor-pointer items-center justify-center border-2 border-dashed p-4 text-center outline-offset-4"
          {...getRootProps()}
        >
          <input {...getInputProps()} />
          <div className="grid place-items-center">
            <p className="mb-4">Drag 'n' drop an image here, or click to select an image</p>
            <Icons.upload className="size-12 md:size-16" strokeWidth={1} />
          </div>
        </div>
      )}
    </ReactDropzone>
  );
};

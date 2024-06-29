export const convertFileToBlob = (files: File[]) => {
  if (!files || !files[0]) {
    return '';
  }

  const blob = URL.createObjectURL(files[0]);
  return blob;
};

export const promptSaveAs = (url?: string, name: string = '') => {
  if (!url) return;

  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const prepareImageToUpload = (
  canvas: HTMLCanvasElement,
  name: string = '',
  type: string = '',
  callback?: (file: File) => void
) => {
  canvas.toBlob((blob) => {
    if (blob) {
      const file = new File([blob], name, { type: `image/${type}` });

      if (callback) {
        callback(file);
      }
    }
  }, type);
};

export const destroyUploadedFile = (image: string) => {
  // to allow the garbage collector to destroy the uploaded before file
  URL.revokeObjectURL(image);
};

export const convertUrlToFile = async (url: string, name: string, type: string) => {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      return null;
    }

    const blob = await response.blob();
    const file = new File([blob], name, { type });

    return file;
  } catch (error) {
    console.error('Error converting image URL to image file:', error);
    return null;
  }
};

export const enlargeAspect = (width: number, height: number) => {
  if (width <= 480) {
    return [width * 2.5, height * 2.5];
  }

  return [width, height];
};

interface UploadedData {
  name: string;
  type: string;
  width: number;
  height: number;
  src: string;
}

export const uploadImage = (e: File[], callback: (data: UploadedData) => void) => {
  const file = e[0];

  const reader = new FileReader();
  reader.onload = () => {
    const { type = '', name = '' } = file;
    const image = new Image();
    image.src = reader.result as string;

    image.onload = () => {
      const { width, height, src } = image;

      callback({
        width,
        height,
        type,
        name,
        src,
      });
    };
  };

  reader.readAsDataURL(file);
};

export const getImageDimensions = (url: string, callback: (width?: number, height?: number) => void) => {
  const img = new Image();

  img.onload = function () {
    const width = Math.floor(img.width);
    const height = Math.floor(img.height);
    callback(width, height);
  };

  img.onerror = function () {
    console.error('Error loading image');
    callback();
  };

  img.src = url;
};

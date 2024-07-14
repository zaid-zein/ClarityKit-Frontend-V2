import type Cropper from 'cropperjs';

export const rotate = (method: string, cropper?: Cropper) => {
  if (!cropper) return;

  const data = cropper.getImageData();
  const { scaleY, scaleX } = data;

  const newScaleX = scaleX === 1 ? -1 : 1;
  const newScaleY = scaleY === 1 ? -1 : 1;

  switch (method) {
    case 'left':
      cropper.rotate(-90);
      break;
    case 'right':
      cropper.rotate(90);
      break;
    case 'flip-x':
      cropper.scale(newScaleX, scaleY);
      break;
    case 'flip-y':
      cropper.scale(scaleX, newScaleY);
      break;
  }
};

export const zoomIn = (cropper?: Cropper) => {
  if (!cropper) return;

  cropper.zoom(0.1);
};

export const zoomOut = (cropper?: Cropper) => {
  if (!cropper) return;

  cropper.zoom(-0.1);
};

export const reset = (cropper?: Cropper) => {
  if (!cropper) return;

  cropper.reset();
  cropper.clear();
};

export const destroy = (cropper?: Cropper) => {
  if (!cropper) return;

  cropper.destroy();
};

export const setDragMode = (mode: 'crop' | 'move', cropper?: Cropper) => {
  if (!cropper) return;

  cropper.setDragMode(mode);
};

export const createImage = (cropper?: Cropper) => {
  if (!cropper) return;

  const canvas = cropper.getCroppedCanvas();
  const { width, height } = cropper.getData(true);

  const updatedHeight = Math.round(height);
  const updatedWidth = Math.round(width);

  return { url: canvas.toDataURL(), width: updatedWidth, height: updatedHeight };
};

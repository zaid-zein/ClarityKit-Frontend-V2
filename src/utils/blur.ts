/* eslint-disable  @typescript-eslint/no-explicit-any */
export const createDrawingImage = (stage: any, width: number, height: number) => {
  if (!stage || !stage.children) return '';

  const layer = stage.children[0];
  // Create a new canvas with the black background and white drawing
  const backgroundCanvas = document.createElement('canvas');
  backgroundCanvas.width = Math.round(stage.attrs.width);
  backgroundCanvas.height = Math.round(stage.attrs.height);
  const ctx = backgroundCanvas.getContext('2d');

  if (!ctx) return '';

  // Fill the background with black
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, backgroundCanvas.width, backgroundCanvas.height);

  // Draw the lines in white
  layer.children.forEach((shape: any) => {
    const operation = shape.attrs.globalCompositeOperation;
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = operation === 'destination-out' ? 'black' : 'white';
    ctx.lineWidth = shape.strokeWidth();
    ctx.lineCap = shape.lineCap();
    ctx.lineJoin = shape.lineJoin();
    ctx.beginPath();
    const points = shape.points();
    ctx.moveTo(points[0], points[1]);

    for (let i = 2; i < points.length; i += 2) {
      ctx.lineTo(points[i], points[i + 1]);
    }

    ctx.stroke();
    ctx.closePath();
  });

  // Create a new canvas with the target dimensions
  const resizedCanvas = document.createElement('canvas');
  resizedCanvas.width = width;
  resizedCanvas.height = height;
  const resizedCtx = resizedCanvas.getContext('2d');

  if (!resizedCtx) return '';

  // Calculate the scale factor to ensure accurate resizing
  const scaleX = width / backgroundCanvas.width;
  const scaleY = height / backgroundCanvas.height;

  // Use scale factor to draw the original canvas content to the new canvas
  resizedCtx.scale(scaleX, scaleY);
  resizedCtx.drawImage(backgroundCanvas, 0, 0);

  // Export the resized canvas as a DataURL
  return resizedCanvas.toDataURL();
};

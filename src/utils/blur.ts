/* eslint-disable  @typescript-eslint/no-explicit-any */
export const createDrawingImage = (stage: any, width: number, height: number) => {
  if (!stage || !stage.children) return '';

  const layer = stage.children[0];
  // Create a new canvas with the black background and white drawing
  const backgroundCanvas = document.createElement('canvas');
  backgroundCanvas.width = width;
  backgroundCanvas.height = height;
  const ctx = backgroundCanvas.getContext('2d');

  if (!ctx) return '';

  // Fill the background with black
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, backgroundCanvas.width, backgroundCanvas.height);

  // Draw the lines in white
  layer.children.forEach((shape: any) => {
    ctx.strokeStyle = 'white';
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
  });

  return backgroundCanvas.toDataURL();
};

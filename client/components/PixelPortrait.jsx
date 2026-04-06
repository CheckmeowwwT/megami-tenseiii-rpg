import { useEffect, useRef } from "react";

export function PixelPortrait({ pixels, scale = 4 }) {
  const canvasRef = useRef(null);
  const rows = pixels.length;
  const cols = pixels[0].length;

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, cols * scale, rows * scale);

    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        if (pixels[y][x]) {
          ctx.fillStyle = pixels[y][x];
          ctx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
    }
  }, [cols, pixels, rows, scale]);

  return <canvas ref={canvasRef} width={cols * scale} height={rows * scale} style={{ display:"block", imageRendering:"pixelated" }} />;
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { ResumePreviewSheet } from './ResumePreviewSheet';

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

export function ScaledResumeThumbnail({
  data,
  templateId,
  accentColor,
  className = '',
}) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.35);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / A4_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full aspect-[210/297] overflow-hidden bg-white select-none ${className}`}
    >
      <div
        className="origin-top-left pointer-events-none"
        style={{
          width: `${A4_WIDTH}px`,
          height: `${A4_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      >
        <ResumePreviewSheet data={data} templateId={templateId} accentColor={accentColor} />
      </div>
    </div>
  );
}

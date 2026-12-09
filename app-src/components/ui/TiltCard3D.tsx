import React, { useRef, useState } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  asLink?: { onClick: () => void };
}

/**
 * Interactive mouse-responsive 3D card tilt + cursor specular glare wrapper
 * cleanly respecting touch devices and reduced-motion accessibility.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  onClick
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [styleVars, setStyleVars] = useState<React.CSSProperties>({});

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((py / 100) * 2 - 1) * -6;
    const ry = ((px / 100) * 2 - 1) * 6;
    setStyleVars({
      ['--rx' as string]: `${rx.toFixed(2)}deg`,
      ['--ry' as string]: `${ry.toFixed(2)}deg`,
      ['--mx' as string]: `${px.toFixed(1)}%`,
      ['--my' as string]: `${py.toFixed(1)}%`
    });
  };

  const onLeave = () => {
    setStyleVars({
      ['--rx' as string]: '0deg',
      ['--ry' as string]: '0deg'
    });
  };

  return (
    <div
      ref={ref}
      className={`tilt-3d-card ${className}`}
      style={styleVars}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import type { CameraMode, RouteId } from '../../state/worldTypes';

export const CINEMA_TOTAL_FRAMES = 144;

export function frameSrc(index: number): string {
  const clamped = Math.max(0, Math.min(CINEMA_TOTAL_FRAMES - 1, Math.round(index)));
  return `./assets/cinema-frames/f_${String(clamped).padStart(3, '0')}.webp`;
}

// Shared progressive image cache across the entire session so routes never reload frames
const framePool: (HTMLImageElement | null)[] = new Array(CINEMA_TOTAL_FRAMES).fill(null);
const frameReady: boolean[] = new Array(CINEMA_TOTAL_FRAMES).fill(false);
let preloadStarted = false;

export function startCinemaPreload(onCriticalProgress?: (pct: number) => void, onCriticalDone?: () => void) {
  if (preloadStarted) {
    onCriticalProgress?.(100);
    onCriticalDone?.();
    return;
  }
  preloadStarted = true;

  // Priority Queue 1: 16 evenly spaced key frames (~880 KB total) for fast crisp startup
  const criticalIndices: number[] = [];
  for (let i = 0; i < 16; i++) {
    criticalIndices.push(Math.round((i * (CINEMA_TOTAL_FRAMES - 1)) / 15));
  }
  const criticalSet = new Set(criticalIndices);

  let criticalLoaded = 0;
  let criticalFinished = false;
  const finishCritical = () => {
    if (criticalFinished) return;
    criticalFinished = true;
    onCriticalProgress?.(100);
    onCriticalDone?.();
    // Kick off Priority Queue 2 (even frames) & 3 (odd frames) quietly after hero unlocks
    loadRemaining();
  };

  const loadFrame = (idx: number, isCritical: boolean) => {
    if (framePool[idx]) return;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      frameReady[idx] = true;
      if (isCritical) {
        criticalLoaded += 1;
        const pct = Math.min(100, Math.round((criticalLoaded / criticalIndices.length) * 100));
        onCriticalProgress?.(pct);
        if (criticalLoaded >= criticalIndices.length) finishCritical();
      }
    };
    img.onerror = () => {
      if (isCritical) {
        criticalLoaded += 1;
        if (criticalLoaded >= criticalIndices.length) finishCritical();
      }
    };
    img.src = frameSrc(idx);
    framePool[idx] = img;
  };

  const loadRemaining = () => {
    // Stream all remaining HD frames smoothly right after initial reveal
    const even: number[] = [];
    const odd: number[] = [];
    for (let i = 0; i < CINEMA_TOTAL_FRAMES; i++) {
      if (!criticalSet.has(i)) {
        if (i % 2 === 0) even.push(i);
        else odd.push(i);
      }
    }
    even.forEach((idx, pos) => setTimeout(() => loadFrame(idx, false), pos * 10));
    odd.forEach((idx, pos) => setTimeout(() => loadFrame(idx, false), even.length * 10 + pos * 12));
  };

  criticalIndices.forEach((idx) => loadFrame(idx, true));
  // Safety guarantee: unlock even if slow network takes >1.8s while streaming continues cleanly
  setTimeout(finishCritical, 1800);
}

function findNearestReady(target: number): HTMLImageElement | null {
  const rounded = Math.max(0, Math.min(CINEMA_TOTAL_FRAMES - 1, Math.round(target)));
  if (frameReady[rounded] && framePool[rounded]) return framePool[rounded];
  for (let d = 1; d < CINEMA_TOTAL_FRAMES; d++) {
    const up = rounded + d;
    const down = rounded - d;
    if (up < CINEMA_TOTAL_FRAMES && frameReady[up] && framePool[up]) return framePool[up];
    if (down >= 0 && frameReady[down] && framePool[down]) return framePool[down];
  }
  return framePool[0];
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  vw: number,
  vh: number,
  alpha = 1
) {
  const iw = img.naturalWidth || 1280;
  const ih = img.naturalHeight || 720;
  const scale = Math.max(vw / iw, vh / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (vw - dw) * 0.5;
  const dy = (vh - dh) * 0.5;
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, dx, dy, dw, dh);
}

interface ScrollCinemaWorldProps {
  route: RouteId;
  cameraMode: CameraMode;
  scrollProgress: number;
  reducedMotion: boolean;
}

const SCROLL_FRAME_KEYS: [number, number][] = [
  [0.0, 0],
  [0.18, 34],
  [0.37, 62],
  [0.54, 100],
  [0.70, 122],
  [0.86, 137],
  [1.0, 143]
];

function mapScrollToFrame(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < SCROLL_FRAME_KEYS.length - 1; i++) {
    const [s0, f0] = SCROLL_FRAME_KEYS[i];
    const [s1, f1] = SCROLL_FRAME_KEYS[i + 1];
    if (p >= s0 && p <= s1) {
      const t = (p - s0) / (s1 - s0 || 1);
      return f0 + (f1 - f0) * t;
    }
  }
  return CINEMA_TOTAL_FRAMES - 1;
}

const ROUTE_FRAME_TARGET: Record<RouteId, number> = {
  home: 0,
  'security-guards': 0.18,
  about: 0.37,
  services: 0.54,
  'housekeeping-services': 0.54,
  'bouncers-event-security': 0.56,
  'corporate-builder-staffing': 0.58,
  clients: 0.70,
  contact: 0.88
};

/**
 * Photorealistic Bidirectional 60FPS Scroll-Cinema Engine:
 * Drives 144 crisp HD frames forward & backward using stable refs (no loop teardown on scroll),
 * gentle velvet film velocity damping, and zero translucent ghosting blur.
 */
export const ScrollCinemaWorld: React.FC<ScrollCinemaWorldProps> = ({
  route,
  cameraMode,
  scrollProgress,
  reducedMotion
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const currentFrame = useRef(0);
  const lastDrawnImg = useRef<HTMLImageElement | null>(null);
  const autoClock = useRef(0);
  const pointer = useRef({ tx: 0, ty: 0, x: 0, y: 0 });
  const [posterFallback] = useState(() => frameSrc(0));

  // Keep dynamic playback props in refs so the RAF loop and canvas NEVER reset/clear on scroll
  const scrollProgressRef = useRef(scrollProgress);
  const cameraModeRef = useRef(cameraMode);
  const routeRef = useRef(route);
  const reducedMotionRef = useRef(reducedMotion);
  scrollProgressRef.current = scrollProgress;
  cameraModeRef.current = cameraMode;
  routeRef.current = route;
  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    startCinemaPreload();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.tx = ((e.clientX / window.innerWidth) - 0.5) * 2;
      pointer.current.ty = ((e.clientY / window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;

    const resize = () => {
      const box = stageRef.current || canvas;
      vw = box.clientWidth || window.innerWidth;
      vh = box.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawnImg.current = null;
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const curRoute = routeRef.current;
      const curMode = cameraModeRef.current;
      const isReduced = reducedMotionRef.current;

      let targetNorm = curRoute === 'home' ? scrollProgressRef.current : (ROUTE_FRAME_TARGET[curRoute] ?? 0.37);

      if (curMode === 'AUTO_PRESENTATION' && curRoute === 'home' && !isReduced) {
        // Ultra-calm 42-second continuous cinematic sweep through HQ -> Guards -> Shield -> Portals -> Gallery
        autoClock.current = (autoClock.current + dt * 0.024) % 1;
        targetNorm = (1 - Math.cos(autoClock.current * Math.PI * 2)) * 0.48;
      }

      const targetFrame = Math.round(mapScrollToFrame(targetNorm));

      if (isReduced) {
        currentFrame.current = targetFrame;
      } else {
        // Smooth velvet film damping: never whips too fast, settles crisply onto target HD frame
        const diff = targetFrame - currentFrame.current;
        if (Math.abs(diff) < 0.06) {
          currentFrame.current = targetFrame;
        } else {
          const step = diff * Math.min(1, dt * 3.1);
          const maxPerFrame = 0.65;
          currentFrame.current += Math.max(-maxPerFrame, Math.min(maxPerFrame, step));
        }
      }

      const crispIdx = Math.max(0, Math.min(CINEMA_TOTAL_FRAMES - 1, Math.round(currentFrame.current)));
      const crispImg = findNearestReady(crispIdx);

      // Gentle flat 2D parallax pan on Desktop (NO CSS 3D rotation blur on canvas pixels)
      if (stageRef.current && !isReduced && window.innerWidth > 768) {
        pointer.current.x += (pointer.current.tx - pointer.current.x) * Math.min(1, dt * 4);
        pointer.current.y += (pointer.current.ty - pointer.current.y) * Math.min(1, dt * 4);
        const tx = Math.round(-pointer.current.x * 6);
        const ty = Math.round(-pointer.current.y * 4);
        stageRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.012)`;
      } else if (stageRef.current) {
        stageRef.current.style.transform = 'none';
      }

      if (crispImg && crispImg !== lastDrawnImg.current) {
        drawCover(ctx, crispImg, vw, vh, 1);
        lastDrawnImg.current = crispImg;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="world-canvas-fixed cinema-backdrop-root" aria-hidden="true">
      <div
        ref={stageRef}
        className="cinema-stage-3d"
        style={{ backgroundImage: `url(${posterFallback})` }}
      >
        <canvas ref={canvasRef} className="cinema-scrubber-canvas" />
      </div>
      {/* Delicate Architectural Light Veil Preserving Foreground Readability */}
      <div className="cinema-ambient-vignette" />
    </div>
  );
};

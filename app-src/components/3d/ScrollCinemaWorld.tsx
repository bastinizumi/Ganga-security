import React, { useEffect, useRef, useState } from 'react';
import type { CameraMode, RouteId } from '../../state/worldTypes';

export const CINEMA_TOTAL_FRAMES = 78;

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

  // Priority Queue 1: 18 evenly spaced key frames (~1.0 MB total) for fast interactive startup
  const criticalIndices: number[] = [];
  for (let i = 0; i < 18; i++) {
    criticalIndices.push(Math.round((i * (CINEMA_TOTAL_FRAMES - 1)) / 17));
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
    // Load even frames first for 30fps smoothness, then fill odd frames for full 60fps blend
    const even: number[] = [];
    const odd: number[] = [];
    for (let i = 0; i < CINEMA_TOTAL_FRAMES; i++) {
      if (!criticalSet.has(i)) {
        if (i % 2 === 0) even.push(i);
        else odd.push(i);
      }
    }
    even.forEach((idx, pos) => setTimeout(() => loadFrame(idx, false), pos * 18));
    odd.forEach((idx, pos) => setTimeout(() => loadFrame(idx, false), even.length * 18 + pos * 20));
  };

  criticalIndices.forEach((idx) => loadFrame(idx, true));
  // Safety guarantee: unlock even if slow network takes >2.4s while streaming continues cleanly
  setTimeout(finishCritical, 2400);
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
  [0.16, 17],
  [0.34, 34],
  [0.51, 46],
  [0.68, 59],
  [0.84, 71],
  [1.0, 77]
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
  'security-guards': 0.16,
  about: 0.34,
  services: 0.51,
  'housekeeping-services': 0.51,
  'bouncers-event-security': 0.53,
  'corporate-builder-staffing': 0.55,
  clients: 0.68,
  contact: 0.88
};

/**
 * Photorealistic Bidirectional 60FPS Scroll-Cinema Engine:
 * Drives the user's 150-frame Gemini HD architectural walkthrough forward and backward
 * with velocity clamping, exponential inertia damping, cross-frame sub-pixel blending,
 * and subtle 3D mouse-perspective parallax.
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
  const lastDrawnIdx = useRef(-1);
  const autoClock = useRef(0);
  const pointer = useRef({ tx: 0, ty: 0, x: 0, y: 0 });
  const [posterFallback] = useState(() => frameSrc(0));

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
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 2 : 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawnIdx.current = -1;
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      let targetNorm = route === 'home' ? scrollProgress : (ROUTE_FRAME_TARGET[route] ?? 0.35);

      if (cameraMode === 'AUTO_PRESENTATION' && route === 'home' && !reducedMotion) {
        // Ultra-calm 34-second continuous cinematic sweep through HQ -> Guards -> Shield -> Portals -> Gallery
        autoClock.current = (autoClock.current + dt * 0.029) % 1;
        // Smooth ping-pong sinusoidal travel so it glides seamlessly forward and back without jumping
        targetNorm = (1 - Math.cos(autoClock.current * Math.PI * 2)) * 0.48;
      }

      const targetFrame = Math.round(mapScrollToFrame(targetNorm));

      if (reducedMotion) {
        currentFrame.current = targetFrame;
      } else {
        // Weighted film inertia while scrolling; settles crisply onto whole HD frame once stopped
        const diff = targetFrame - currentFrame.current;
        if (Math.abs(diff) < 0.035) {
          currentFrame.current = targetFrame;
        } else {
          const step = diff * Math.min(1, dt * 4.5);
          const maxPerFrame = 1.45;
          currentFrame.current += Math.max(-maxPerFrame, Math.min(maxPerFrame, step));
        }
      }

      const fIdx = currentFrame.current;
      const baseIdx = Math.floor(fIdx);
      const nextIdx = Math.min(CINEMA_TOTAL_FRAMES - 1, baseIdx + 1);
      const frac = fIdx - baseIdx;

      const baseImg = findNearestReady(baseIdx);
      const nextImg = frameReady[nextIdx] ? framePool[nextIdx] : null;

      // Subtle 3D Spatial Mouse Perspective Depth (Desktop only so mobile stay crisp flat 16:9)
      if (stageRef.current && !reducedMotion && window.innerWidth > 768) {
        pointer.current.x += (pointer.current.tx - pointer.current.x) * Math.min(1, dt * 4.5);
        pointer.current.y += (pointer.current.ty - pointer.current.y) * Math.min(1, dt * 4.5);
        const ry = (-pointer.current.x * 1.45).toFixed(3);
        const rx = (pointer.current.y * 1.15).toFixed(3);
        const tx = (-pointer.current.x * 10).toFixed(2);
        const ty = (-pointer.current.y * 7).toFixed(2);
        stageRef.current.style.transform = `perspective(1400px) scale(1.038) translate3d(${tx}px, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
      } else if (stageRef.current) {
        stageRef.current.style.transform = 'none';
      }

      if (baseImg) {
        // Redraw on sub-frame change or initial frame arrival
        if (Math.abs(fIdx - lastDrawnIdx.current) > 0.002 || lastDrawnIdx.current < 0) {
          drawCover(ctx, baseImg, vw, vh, 1);
          if (nextImg && nextIdx !== baseIdx && frac > 0.02) {
            drawCover(ctx, nextImg, vw, vh, frac);
          }
          ctx.globalAlpha = 1;
          lastDrawnIdx.current = fIdx;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [cameraMode, reducedMotion, route, scrollProgress]);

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

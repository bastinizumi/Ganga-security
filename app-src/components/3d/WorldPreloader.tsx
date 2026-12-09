import React, { useEffect, useState } from 'react';
import { BrandLogo } from '../common/BrandLogo';
import { startCinemaPreload } from './ScrollCinemaWorld';

interface WorldPreloaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

/**
 * Branded 3D Architectural Preloader:
 * Preloads the critical HD keyframe sequence (real loading progress 0% -> 100%)
 * over a deep charcoal vault with CSS 3D metallic orbiting rings & shield outline,
 * then reveals the Ganga Headquarters smoothly.
 */
export const WorldPreloader: React.FC<WorldPreloaderProps> = ({ onComplete, reducedMotion }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setExiting(true);
      const t = setTimeout(onComplete, 200);
      return () => clearTimeout(t);
    }

    let realPct = 0;
    let criticalReady = false;
    startCinemaPreload(
      (pct) => {
        realPct = Math.max(realPct, pct);
      },
      () => {
        criticalReady = true;
      }
    );

    const start = performance.now();
    const minDuration = 1400;
    let raf = 0;

    const tick = (now: number) => {
      const elapsedRatio = Math.min(1, (now - start) / minDuration);
      const blended = Math.min(100, Math.round((elapsedRatio * 0.6 + (realPct / 100) * 0.4) * 100));
      const shown = criticalReady && elapsedRatio >= 0.92 ? 100 : Math.min(98, blended);
      setProgress(shown);

      if (shown >= 100) {
        setExiting(true);
        setTimeout(onComplete, 420);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    if (exiting) return;
    setProgress(100);
    setExiting(true);
    setTimeout(onComplete, 220);
  };

  return (
    <div
      className={`world-preloader ${exiting ? 'is-exiting' : ''}`}
      role="dialog"
      aria-label="Loading Ganga Security 3D Headquarters"
    >
      <div className="preloader-rings-3d" aria-hidden="true">
        <div className="pre-ring pre-ring-1" />
        <div className="pre-ring pre-ring-2" />
        <div className="pre-shield-glow" />
      </div>

      <div className="preloader-foreground">
        <div className="preloader-logo-plinth visible">
          <BrandLogo className="preloader-brand-svg" />
          <div className="preloader-track">
            <span className="preloader-bar" style={{ width: `${progress}%` }} />
          </div>
          <div className="preloader-readout">
            <span>ADYAR COMMAND HEADQUARTERS &bull; CHENNAI</span>
            <strong>{progress}%</strong>
          </div>
        </div>

        <button type="button" className="preloader-skip-btn" onClick={handleSkip}>
          Enter Headquarters Directly →
        </button>
      </div>
    </div>
  );
};

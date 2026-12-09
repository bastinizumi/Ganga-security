import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { SCENE_WAYPOINTS } from '../../data/siteData';
import type { CameraMode } from '../../state/worldTypes';

interface CinematicCameraProps {
  mode: CameraMode;
  scrollProgress: number;
  targetRouteScroll?: number | null;
  activeZoneFocus?: [number, number] | null;
}

const tempPos = new THREE.Vector3();
const tempLook = new THREE.Vector3();
const currentPos = new THREE.Vector3(0, 4.4, 24);
const currentLook = new THREE.Vector3(0, 2.0, 0);

/**
 * Sample piecewise smooth waypoints along [0..1] scroll progress.
 */
function sampleWaypoint(progress: number): { pos: THREE.Vector3; look: THREE.Vector3 } {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < SCENE_WAYPOINTS.length - 1; i++) {
    const a = SCENE_WAYPOINTS[i];
    const b = SCENE_WAYPOINTS[i + 1];
    if (clamped >= a.scrollAt && clamped <= b.scrollAt) {
      const span = b.scrollAt - a.scrollAt || 1;
      const t = (clamped - a.scrollAt) / span;
      // Smooth cubic ease inside segment for cinematic acceleration & deceleration
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      tempPos.set(
        THREE.MathUtils.lerp(a.position[0], b.position[0], eased),
        THREE.MathUtils.lerp(a.position[1], b.position[1], eased),
        THREE.MathUtils.lerp(a.position[2], b.position[2], eased)
      );
      tempLook.set(
        THREE.MathUtils.lerp(a.lookAt[0], b.lookAt[0], eased),
        THREE.MathUtils.lerp(a.lookAt[1], b.lookAt[1], eased),
        THREE.MathUtils.lerp(a.lookAt[2], b.lookAt[2], eased)
      );
      return { pos: tempPos, look: tempLook };
    }
  }
  const last = SCENE_WAYPOINTS[SCENE_WAYPOINTS.length - 1];
  return {
    pos: tempPos.set(last.position[0], last.position[1], last.position[2]),
    look: tempLook.set(last.lookAt[0], last.lookAt[1], last.lookAt[2])
  };
}

export const CinematicCamera: React.FC<CinematicCameraProps> = ({
  mode,
  scrollProgress,
  activeZoneFocus
}) => {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const autoClock = useRef(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = ((e.clientX / window.innerWidth) * 2 - 1) * 0.45;
      pointer.current.y = ((e.clientY / window.innerHeight) * 2 - 1) * 0.28;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (mode === 'INTRO') {
      // Preloader pushes camera cleanly down main marble axis toward Hero HQ
      tempPos.set(0, 4.4, 21.5);
      tempLook.set(0, 2.0, 0);
    } else if (mode === 'AUTO_PRESENTATION') {
      autoClock.current += dt * 0.055;
      const tourP = (Math.sin(autoClock.current - Math.PI / 2) + 1) * 0.22; // gentle HQ -> Personnel -> Command sweep
      sampleWaypoint(tourP);
      tempPos.x += Math.sin(autoClock.current * 2.1) * 0.9;
    } else if (mode === 'PAUSED') {
      return;
    } else {
      sampleWaypoint(scrollProgress);
      if (mode === 'SCROLL_INTERACTIVE') {
        tempPos.x += pointer.current.x;
        tempPos.y -= pointer.current.y;
      }
      // Subtle focus shift when user clicks a zone on Scene 06 Chennai City Map
      if (activeZoneFocus && scrollProgress > 0.72 && scrollProgress < 0.95) {
        tempLook.x += activeZoneFocus[0] * 0.55;
        tempLook.z += activeZoneFocus[1] * 0.55;
        tempPos.x += activeZoneFocus[0] * 0.35;
      }
    }

    const damp = mode === 'REDUCED_MOTION' ? 0.25 : 1 - Math.exp(-dt * 4.5);
    currentPos.lerp(tempPos, damp);
    currentLook.lerp(tempLook, damp);

    camera.position.copy(currentPos);
    camera.lookAt(currentLook);
  });

  return null;
};

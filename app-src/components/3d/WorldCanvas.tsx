import React, { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { WorldEnvironment } from './WorldEnvironment';
import { CinematicCamera } from './CinematicCamera';
import { SecurityHeadquarters } from './SecurityHeadquarters';
import { SecurityGuardCharacter, type GuardAnimState } from './SecurityGuardCharacter';
import { FemaleGuardCharacter } from './FemaleGuardCharacter';
import { HolographicShield } from './HolographicShield';
import { ServicePortals } from './ServicePortals';
import { ClientLandmarks } from './ClientLandmarks';
import { ChennaiCity } from './ChennaiCity';
import { ContactControlRoom } from './ContactControlRoom';
import type { CameraMode, ClientItem, RouteId } from '../../state/worldTypes';

interface WorldCanvasProps {
  route: RouteId;
  cameraMode: CameraMode;
  scrollProgress: number;
  activeZoneId: string;
  activeZoneMapPos: [number, number] | null;
  onSelectZone: (zoneId: string) => void;
  onOpenRoute: (route: RouteId) => void;
  onSelectClient: (client: ClientItem) => void;
  reducedMotion: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export const WorldCanvas: React.FC<WorldCanvasProps> = ({
  route,
  cameraMode,
  scrollProgress,
  activeZoneId,
  activeZoneMapPos,
  onSelectZone,
  onOpenRoute,
  onSelectClient,
  reducedMotion
}) => {
  const [tier, setTier] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const checkViewport = () => {
      const w = window.innerWidth;
      if (w < 768) setTier('mobile');
      else if (w < 1100) setTier('tablet');
      else setTier('desktop');
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);

    try {
      const c = document.createElement('canvas');
      if (!(c.getContext('webgl2') || c.getContext('webgl'))) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
    const showCityPins = route === 'home' && scrollProgress >= 0.68 && scrollProgress <= 0.90;

  return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Derive guard animation state cleanly from camera waypoint (Scene 02 walks smoothly, settles to idle)
  const guardState: GuardAnimState =
    cameraMode === 'REDUCED_MOTION'
      ? 'idle'
      : scrollProgress < 0.25 || cameraMode === 'AUTO_PRESENTATION'
      ? 'walk'
      : 'stop';

  const fallbackBackdrop = (
    <div className="world-static-fallback" aria-hidden="true">
      <div className="fallback-grid" />
    </div>
  );

  if (!webglOk) return fallbackBackdrop;

  const showCityPins = route === 'home' && scrollProgress >= 0.68 && scrollProgress <= 0.90;

  return (
    <div className="world-canvas-fixed" aria-hidden="true">
      <WebGLErrorBoundary fallback={fallbackBackdrop}>
        <Canvas
          shadows={tier !== 'mobile'}
          dpr={tier === 'mobile' ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 4.4, 21.5], fov: tier === 'mobile' ? 54 : 44, near: 0.2, far: 140 }}
          gl={{ antialias: tier !== 'mobile', powerPreference: 'high-performance', alpha: false }}
        >
          <Suspense fallback={null}>
            <WorldEnvironment tier={tier} reducedMotion={reducedMotion} />

            <CinematicCamera
              mode={cameraMode}
              scrollProgress={scrollProgress}
              activeZoneFocus={activeZoneMapPos}
            />

            {/* SCENE 01: Futuristic Marble & Glass Security Headquarters */}
            <SecurityHeadquarters scrollProgress={scrollProgress} reducedMotion={reducedMotion} />

            {/* SCENE 02: Realistic Security Personnel Approach (Ready for GLB or Procedural Skeletal Stand-in) */}
            <SecurityGuardCharacter
              position={[1.85, 0.36, 4.8]}
              scale={1.32}
              state={guardState}
              reducedMotion={reducedMotion}
            />
            <FemaleGuardCharacter
              position={[3.6, 0.36, 5.4]}
              scale={1.32}
              reducedMotion={reducedMotion}
            />

            {/* SCENE 03: Command Center Holographic Shield */}
            <HolographicShield position={[0, 2.55, -9.5]} scale={1.45} reducedMotion={reducedMotion} />

            {/* SCENE 04: Four Monumental 3D Service Portals */}
            <ServicePortals
              onOpenRoute={onOpenRoute}
              reducedMotion={reducedMotion}
            />

            {/* SCENE 05: Six Architectural Client Landmarks Gallery */}
            <ClientLandmarks onSelectClient={onSelectClient} />

            {/* SCENE 06: 3D Stylized Chennai Service Operations Map */}
            <ChennaiCity
              activeZoneId={activeZoneId}
              onSelectZone={onSelectZone}
              reducedMotion={reducedMotion}
              showPins={showCityPins}
            />

            {/* SCENE 07: Futuristic Architectural Contact Control Room Desk */}
            <ContactControlRoom reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};

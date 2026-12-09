import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { BrandLogo } from '../common/BrandLogo';

interface WorldPreloaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

const PreloaderScene3D: React.FC<{ progress: number }> = ({ progress }) => {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const shieldRef = useRef<THREE.Group>(null);
  const camRef = useRef<THREE.Group>(null);

  const { shieldGeo, glowPoints } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.38);
    s.lineTo(1.02, 0.98);
    s.quadraticCurveTo(1.06, -0.22, 0, -1.4);
    s.quadraticCurveTo(-1.06, -0.22, -1.02, 0.98);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2
    });
    geo.center();

    const pCount = 85;
    const arr = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return { shieldGeo: geo, glowPoints: arr };
  }, []);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.9;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.72;
    }
    if (shieldRef.current) {
      const targetScale = progress > 55 ? Math.min(1.15, (progress - 55) / 38) : 0.01;
      shieldRef.current.scale.setScalar(THREE.MathUtils.lerp(shieldRef.current.scale.x, targetScale, dt * 6));
      shieldRef.current.rotation.y += dt * 0.6;
    }
    // Forward entrance tunnel push on final reveal (85% -> 100%)
    const pushZ = progress > 85 ? ((progress - 85) / 15) * 4.2 : 0;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.2 - pushZ, dt * 5);
  });

  return (
    <group ref={camRef}>
      <color attach="background" args={['#191D24']} />
      <ambientLight intensity={0.45} color="#0095DA" />
      <pointLight position={[0, 1.5, 4]} intensity={2.4} distance={18} color="#0095DA" />
      <directionalLight position={[4, 6, 4]} intensity={1.1} color="#FFFFFF" />

      {/* Architectural Charcoal Entrance Gate Frame Behind Shield */}
      <mesh position={[0, 0, -2.5]}>
        <ringGeometry args={[2.55, 2.7, 48]} />
        <meshBasicMaterial color="#0058A3" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>

      {/* Two Orbiting Royal-Blue Metallic Rings (Phase 03 04-06s sequence) */}
      <mesh
        ref={ring1Ref}
        rotation={[Math.PI * 0.36, 0.25, 0]}
        visible={progress >= 18}
      >
        <torusGeometry args={[2.0, 0.04, 14, 72]} />
        <meshStandardMaterial color="#0058A3" metalness={0.88} roughness={0.18} emissive="#004488" emissiveIntensity={0.4} />
      </mesh>
      <mesh
        ref={ring2Ref}
        rotation={[-Math.PI * 0.32, -0.35, 0]}
        visible={progress >= 25}
      >
        <torusGeometry args={[2.35, 0.028, 14, 72]} />
        <meshStandardMaterial color="#0095DA" metalness={0.75} roughness={0.22} emissive="#0095DA" emissiveIntensity={0.6} />
      </mesh>

      {/* Emergent Holographic Shield Behind Central Metallic Logo (Phase 03 06-08s sequence) */}
      <group ref={shieldRef} position={[0, 0, -0.8]} scale={0.01}>
        <mesh geometry={shieldGeo}>
          <meshPhysicalMaterial
            color="#0095DA"
            emissive="#0058A3"
            emissiveIntensity={0.55}
            transparent
            opacity={0.46}
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>
      </group>

      {/* Subtle Ambient Architectural Light Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={glowPoints.length / 3}
            array={glowPoints}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#7DD3FC" size={0.06} transparent opacity={0.65} />
      </points>
    </group>
  );
};

export const WorldPreloader: React.FC<WorldPreloaderProps> = ({ onComplete, reducedMotion }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setExiting(true);
      const t = setTimeout(onComplete, 250);
      return () => clearTimeout(t);
    }

    let raf = 0;
    let realReady = false;

    const mgr = THREE.DefaultLoadingManager;
    const prevOnLoad = mgr.onLoad;
    mgr.onLoad = () => {
      realReady = true;
      prevOnLoad?.();
    };

    const start = performance.now();
    // Smooth 2.1s cinematic sequence accelerating to 100% once WebGL & DOM settle (no fake stalling!)
    const minDuration = 2100;
    const fallbackTimer = setTimeout(() => { realReady = true; }, 1750);

    const tick = (now: number) => {
      const elapsed = now - start;
      const baseP = Math.min(1, elapsed / minDuration);
      const eased = 1 - Math.pow(1 - baseP, 2.2);
      const pct = realReady && baseP >= 0.92 ? 100 : Math.min(98, Math.round(eased * 100));
      setProgress(pct);

      if (pct >= 100) {
        setExiting(true);
        setTimeout(onComplete, 480);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallbackTimer);
    };
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    if (exiting) return;
    setProgress(100);
    setExiting(true);
    setTimeout(onComplete, 260);
  };

  return (
    <div className={`world-preloader ${exiting ? 'is-exiting' : ''}`} role="dialog" aria-label="Loading Ganga Security 3D Headquarters">
      {!reducedMotion && (
        <div className="preloader-canvas-wrap" aria-hidden="true">
          <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.1, 6.2], fov: 44 }}>
            <PreloaderScene3D progress={progress} />
          </Canvas>
        </div>
      )}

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

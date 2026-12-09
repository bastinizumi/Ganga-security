import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer, MeshReflectorMaterial } from '@react-three/drei';

interface WorldEnvironmentProps {
  tier: 'desktop' | 'tablet' | 'mobile';
  reducedMotion: boolean;
}

/**
 * Generates a subtle white marble & Chettinad Athangudi inlaid tile CanvasTexture
 * so architectural walkways exhibit subtle Tamil Nadu heritage stone geometry.
 */
function createAthangudiMarbleTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F7FAFE';
  ctx.fillRect(0, 0, size, size);

  // Delicate architectural square marble framing
  ctx.strokeStyle = 'rgba(0, 88, 163, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, size - 8, size - 8);

  // Subtle Athangudi diamond lattice inlay
  const step = 128;
  ctx.strokeStyle = 'rgba(0, 149, 218, 0.14)';
  ctx.lineWidth = 1.5;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const cx = x + step / 2;
      const cy = y + step / 2;
      ctx.beginPath();
      ctx.moveTo(cx, y + 10);
      ctx.lineTo(x + step - 10, cy);
      ctx.lineTo(cx, y + step - 10);
      ctx.lineTo(x + 10, cy);
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = 'rgba(0, 88, 163, 0.05)';
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(20, 42);
  tex.needsUpdate = true;
  return tex;
}

export const WorldEnvironment: React.FC<WorldEnvironmentProps> = ({ tier, reducedMotion }) => {
  const particleRef = useRef<THREE.Points>(null);

  const floorTexture = useMemo(() => createAthangudiMarbleTexture(), []);

  const particlePositions = useMemo(() => {
    const count = tier === 'mobile' ? 75 : tier === 'tablet' ? 140 : 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 32;
      arr[i * 3 + 1] = Math.random() * 11 + 0.3;
      arr[i * 3 + 2] = 16 - Math.random() * 98;
    }
    return arr;
  }, [tier]);

  useEffect(() => {
    return () => {
      floorTexture.dispose();
    };
  }, [floorTexture]);

  useFrame((_, delta) => {
    if (particleRef.current && !reducedMotion) {
      particleRef.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <>
      <color attach="background" args={['#F3F8FD']} />
      <fog attach="fog" args={['#F3F8FD', 32, 96]} />

      {/* Daylight Architectural Lighting + Royal/Sky Blue Accents */}
      <ambientLight intensity={0.82} color="#E9F3FC" />
      <hemisphereLight args={['#FFFFFF', '#DCEBFA', 0.65]} />

      <directionalLight
        position={[14, 24, 16]}
        intensity={1.35}
        color="#FFFFFF"
        castShadow={tier !== 'mobile'}
        shadow-mapSize-width={tier === 'desktop' ? 2048 : 1024}
        shadow-mapSize-height={tier === 'desktop' ? 2048 : 1024}
        shadow-camera-near={2}
        shadow-camera-far={90}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-60}
      />

      <directionalLight position={[-12, 8, -18]} intensity={0.75} color="#0095DA" />
      <pointLight position={[0, 6, -9.5]} intensity={1.8} distance={26} color="#0095DA" />
      <pointLight position={[0, 8, -55]} intensity={1.5} distance={24} color="#0058A3" />

      {/* Procedural HDR Studio Environment Reflections */}
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1.4} position={[0, 10, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[30, 60, 1]} color="#FFFFFF" />
        <Lightformer form="rect" intensity={1.2} position={[-14, 5, -20]} rotation={[0, Math.PI / 2, 0]} scale={[30, 8, 1]} color="#E9F3FC" />
        <Lightformer form="rect" intensity={0.9} position={[14, 5, -20]} rotation={[0, -Math.PI / 2, 0]} scale={[30, 8, 1]} color="#7DD3FC" />
      </Environment>

      {/* Reflective White Marble + Athangudi Corridor Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -28]} receiveShadow>
        <planeGeometry args={[72, 130]} />
        {tier === 'mobile' ? (
          <meshStandardMaterial map={floorTexture} color="#FFFFFF" roughness={0.28} metalness={0.1} />
        ) : (
          <MeshReflectorMaterial
            blur={[280, 90]}
            resolution={tier === 'desktop' ? 512 : 256}
            mixBlur={0.9}
            mixStrength={0.32}
            roughness={0.32}
            depthScale={0.5}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.2}
            color="#F5FAFF"
            metalness={0.14}
            map={floorTexture}
            mirror={0.25}
          />
        )}
      </mesh>

      {/* Subtle Luminous Ambient Particles */}
      <points ref={particleRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#0095DA" size={0.075} transparent opacity={0.45} sizeAttenuation />
      </points>
    </>
  );
};

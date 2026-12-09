import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export type GuardAnimState = 'walk' | 'idle' | 'stop';

interface SecurityGuardCharacterProps {
  position?: [number, number, number];
  state?: GuardAnimState;
  scale?: number;
  glbUrl?: string;
  reducedMotion?: boolean;
}

/**
 * Phase 05 + Phase 14 Male Indian Security Officer Component:
 * Attempts to load official rigged `guard-male.glb` with THREE.AnimationMixer (`Walk`/`Idle`/`Stop` crossfade).
 * When no .glb asset exists on disk, mounts a procedural articulated skeletal joint hierarchy
 * performing authentic sinusoidal limb/pelvis/knee gait kinematics (never CSS position sliding).
 */
export const SecurityGuardCharacter: React.FC<SecurityGuardCharacterProps> = ({
  position = [1.85, 0.36, 4.8],
  state = 'walk',
  scale = 1,
  glbUrl,
  reducedMotion = false
}) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const walkAdvance = useRef(0);
  const [gltfScene, setGltfScene] = useState<THREE.Group | null>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const walkCycleRef = useRef(0);

  // Articulated procedural skeletal joint refs
  const pelvisRef = useRef<THREE.Group>(null);
  const chestRef = useRef<THREE.Group>(null);
  const lHipRef = useRef<THREE.Group>(null);
  const lKneeRef = useRef<THREE.Group>(null);
  const rHipRef = useRef<THREE.Group>(null);
  const rKneeRef = useRef<THREE.Group>(null);
  const lArmRef = useRef<THREE.Group>(null);
  const lForearmRef = useRef<THREE.Group>(null);
  const rArmRef = useRef<THREE.Group>(null);
  const rForearmRef = useRef<THREE.Group>(null);
  const walkAmp = useRef(state === 'walk' && !reducedMotion ? 1 : 0);

  useEffect(() => {
    if (!glbUrl) return;
    let active = true;
    const loader = new GLTFLoader();
    loader.load(
      glbUrl,
      (gltf) => {
        if (!active) return;
        gltf.scene.traverse((n) => {
          if ((n as THREE.Mesh).isMesh) {
            n.castShadow = true;
            n.receiveShadow = true;
          }
        });
        const mixer = new THREE.AnimationMixer(gltf.scene);
        const clip =
          gltf.animations.find((c) => new RegExp(state, 'i').test(c.name)) ||
          gltf.animations[0];
        if (clip) mixer.clipAction(clip).play();
        mixerRef.current = mixer;
        setGltfScene(gltf.scene);
      },
      undefined,
      () => {
        // Fallback smoothly to procedural skeletal stand-in
      }
    );
    return () => {
      active = false;
      mixerRef.current?.stopAllAction();
    };
  }, [glbUrl, state]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (mixerRef.current) {
      mixerRef.current.update(dt);
      return;
    }

    const arrived = walkAdvance.current >= 2.15;
    const isActivelyWalking = state === 'walk' && !reducedMotion && !arrived;
    const targetAmp = isActivelyWalking ? 1 : 0;
    walkAmp.current = THREE.MathUtils.lerp(walkAmp.current, targetAmp, dt * 4);
    walkCycleRef.current += dt * (isActivelyWalking ? 5.2 : 1.4);

    if (isActivelyWalking) {
      walkAdvance.current = Math.min(2.15, walkAdvance.current + dt * 0.62);
    }
    if (rootGroupRef.current) {
      rootGroupRef.current.position.z = position[2] + walkAdvance.current;
    }

    const ph = walkCycleRef.current;
    const a = walkAmp.current;
    const stride = Math.sin(ph) * 0.48 * a;
    const oppositeStride = -stride;

    if (pelvisRef.current) {
      pelvisRef.current.position.y = 0.94 + Math.abs(Math.sin(ph)) * 0.032 * a;
      pelvisRef.current.rotation.y = Math.cos(ph) * 0.05 * a;
    }
    if (chestRef.current) {
      chestRef.current.rotation.y = -Math.cos(ph) * 0.08 * a;
      chestRef.current.position.y = 0.25 + (1 - a) * Math.sin(ph) * 0.008;
    }
    if (lHipRef.current) lHipRef.current.rotation.x = stride;
    if (rHipRef.current) rHipRef.current.rotation.x = oppositeStride;

    if (lKneeRef.current) lKneeRef.current.rotation.x = Math.max(0, -Math.cos(ph)) * 0.55 * a;
    if (rKneeRef.current) rKneeRef.current.rotation.x = Math.max(0, Math.cos(ph)) * 0.55 * a;

    if (lArmRef.current) lArmRef.current.rotation.x = oppositeStride * 0.72;
    if (rArmRef.current) rArmRef.current.rotation.x = stride * 0.72;
    if (lForearmRef.current) lForearmRef.current.rotation.x = -0.22 * a - 0.08;
    if (rForearmRef.current) rForearmRef.current.rotation.x = -0.22 * a - 0.08;
  });

  if (gltfScene) {
    return <primitive object={gltfScene} position={position} scale={scale} />;
  }

  return (
    <group ref={rootGroupRef} position={position} scale={scale}>
      {/* Articulated Pelvis Root */}
      <group ref={pelvisRef} position={[0, 0.94, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.32, 0.16, 0.21]} />
          <meshStandardMaterial color="#122640" roughness={0.65} />
        </mesh>

        {/* Torso + Security Duty Uniform + Epaulettes + Head */}
        <group ref={chestRef} position={[0, 0.25, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.38, 0.44, 0.23]} />
            <meshStandardMaterial color="#1E4B7A" roughness={0.55} />
          </mesh>
          {/* Sky-Blue Ganga Badge Pocket Accent */}
          <mesh position={[0.1, 0.08, 0.12]}>
            <boxGeometry args={[0.09, 0.09, 0.02]} />
            <meshStandardMaterial color="#0095DA" metalness={0.4} roughness={0.3} />
          </mesh>
          {/* Shoulder Epaulettes */}
          {[-0.17, 0.17].map((sx) => (
            <mesh key={`ep-${sx}`} position={[sx, 0.22, 0]} castShadow>
              <boxGeometry args={[0.1, 0.03, 0.12]} />
              <meshStandardMaterial color="#0058A3" metalness={0.5} roughness={0.35} />
            </mesh>
          ))}

          {/* Neck + Sculpted Head + Visor Guard Cap */}
          <group position={[0, 0.34, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.055, 0.065, 0.12, 12]} />
              <meshStandardMaterial color="#9E6E4F" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.14, 0.01]} castShadow>
              <sphereGeometry args={[0.115, 20, 20]} />
              <meshStandardMaterial color="#9E6E4F" roughness={0.62} />
            </mesh>
            {/* Officer Peaked Cap Crown + Gloss Visor */}
            <mesh position={[0, 0.23, 0]} castShadow>
              <cylinderGeometry args={[0.14, 0.118, 0.09, 20]} />
              <meshStandardMaterial color="#122640" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.19, 0.11]} rotation={[0.18, 0, 0]} castShadow>
              <boxGeometry args={[0.19, 0.022, 0.1]} />
              <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.2} />
            </mesh>
          </group>

          {/* Articulated Left Arm */}
          <group ref={lArmRef} position={[-0.24, 0.16, 0]}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <cylinderGeometry args={[0.055, 0.048, 0.28, 12]} />
              <meshStandardMaterial color="#1E4B7A" roughness={0.55} />
            </mesh>
            <group ref={lForearmRef} position={[0, -0.28, 0]}>
              <mesh position={[0, -0.13, 0]} castShadow>
                <cylinderGeometry args={[0.045, 0.04, 0.26, 12]} />
                <meshStandardMaterial color="#9E6E4F" roughness={0.68} />
              </mesh>
            </group>
          </group>

          {/* Articulated Right Arm */}
          <group ref={rArmRef} position={[0.24, 0.16, 0]}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <cylinderGeometry args={[0.055, 0.048, 0.28, 12]} />
              <meshStandardMaterial color="#1E4B7A" roughness={0.55} />
            </mesh>
            <group ref={rForearmRef} position={[0, -0.28, 0]}>
              <mesh position={[0, -0.13, 0]} castShadow>
                <cylinderGeometry args={[0.045, 0.04, 0.26, 12]} />
                <meshStandardMaterial color="#9E6E4F" roughness={0.68} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Articulated Left Leg + Knee */}
        <group ref={lHipRef} position={[-0.1, -0.08, 0]}>
          <mesh position={[0, -0.21, 0]} castShadow>
            <cylinderGeometry args={[0.072, 0.06, 0.42, 12]} />
            <meshStandardMaterial color="#122640" roughness={0.65} />
          </mesh>
          <group ref={lKneeRef} position={[0, -0.43, 0]}>
            <mesh position={[0, -0.21, 0]} castShadow>
              <cylinderGeometry args={[0.058, 0.048, 0.42, 12]} />
              <meshStandardMaterial color="#122640" roughness={0.65} />
            </mesh>
            <mesh position={[0, -0.43, 0.04]} castShadow>
              <boxGeometry args={[0.1, 0.06, 0.18]} />
              <meshStandardMaterial color="#111827" roughness={0.45} />
            </mesh>
          </group>
        </group>

        {/* Articulated Right Leg + Knee */}
        <group ref={rHipRef} position={[0.1, -0.08, 0]}>
          <mesh position={[0, -0.21, 0]} castShadow>
            <cylinderGeometry args={[0.072, 0.06, 0.42, 12]} />
            <meshStandardMaterial color="#122640" roughness={0.65} />
          </mesh>
          <group ref={rKneeRef} position={[0, -0.43, 0]}>
            <mesh position={[0, -0.21, 0]} castShadow>
              <cylinderGeometry args={[0.058, 0.048, 0.42, 12]} />
              <meshStandardMaterial color="#122640" roughness={0.65} />
            </mesh>
            <mesh position={[0, -0.43, 0.04]} castShadow>
              <boxGeometry args={[0.1, 0.06, 0.18]} />
              <meshStandardMaterial color="#111827" roughness={0.45} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};

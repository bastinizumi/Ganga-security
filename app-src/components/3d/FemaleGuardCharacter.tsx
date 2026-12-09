import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface FemaleGuardCharacterProps {
  position?: [number, number, number];
  scale?: number;
  glbUrl?: string;
  reducedMotion?: boolean;
}

/**
 * Phase 05 + Phase 14 Female Security Officer Component:
 * Ready for official `guard-female.glb` via THREE.AnimationMixer (`Idle` state);
 * falls back cleanly to a poised articulated stand-in with calm breathing posture idle animation.
 */
export const FemaleGuardCharacter: React.FC<FemaleGuardCharacterProps> = ({
  position = [3.65, 0.36, 5.4],
  scale = 1,
  glbUrl,
  reducedMotion = false
}) => {
  const [gltfScene, setGltfScene] = useState<THREE.Group | null>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const chestRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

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
        const idleClip =
          gltf.animations.find((c) => /idle/i.test(c.name)) ||
          gltf.animations[0];
        if (idleClip) mixer.clipAction(idleClip).play();
        mixerRef.current = mixer;
        setGltfScene(gltf.scene);
      },
      undefined,
      () => {
        // Fallback seamlessly to procedural articulated idle guard
      }
    );
    return () => {
      active = false;
      mixerRef.current?.stopAllAction();
    };
  }, [glbUrl]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    if (mixerRef.current) {
      mixerRef.current.update(dt);
      return;
    }
    if (reducedMotion) return;
    const t = clock.elapsedTime;
    if (chestRef.current) {
      chestRef.current.position.y = 0.24 + Math.sin(t * 1.8) * 0.012;
      chestRef.current.rotation.z = Math.sin(t * 0.7) * 0.015;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.55) * 0.09 - 0.1;
    }
  });

  if (gltfScene) {
    return <primitive object={gltfScene} position={position} scale={scale} />;
  }

  return (
    <group position={position} scale={scale} rotation={[0, -0.25, 0]}>
      <group position={[0, 0.9, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.29, 0.15, 0.19]} />
          <meshStandardMaterial color="#122640" roughness={0.62} />
        </mesh>

        <group ref={chestRef} position={[0, 0.24, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.33, 0.42, 0.2]} />
            <meshStandardMaterial color="#0058A3" roughness={0.48} />
          </mesh>
          <mesh position={[0.09, 0.08, 0.11]}>
            <boxGeometry args={[0.08, 0.08, 0.02]} />
            <meshStandardMaterial color="#0095DA" metalness={0.4} roughness={0.3} />
          </mesh>

          <group ref={headRef} position={[0, 0.32, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.048, 0.056, 0.11, 12]} />
              <meshStandardMaterial color="#A97455" roughness={0.65} />
            </mesh>
            <mesh position={[0, 0.13, 0.01]} castShadow>
              <sphereGeometry args={[0.105, 20, 20]} />
              <meshStandardMaterial color="#A97455" roughness={0.6} />
            </mesh>
            {/* Dark Hair Bun + Guard Beret/Cap */}
            <mesh position={[0, 0.16, -0.09]} castShadow>
              <sphereGeometry args={[0.068, 14, 14]} />
              <meshStandardMaterial color="#1E293B" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.21, 0]} castShadow>
              <cylinderGeometry args={[0.125, 0.108, 0.07, 20]} />
              <meshStandardMaterial color="#122640" roughness={0.45} />
            </mesh>
          </group>

          {[-0.2, 0.2].map((ax, i) => (
            <group key={`f-arm-${i}`} position={[ax, 0.15, 0]} rotation={[0.12, 0, i === 0 ? 0.08 : -0.08]}>
              <mesh position={[0, -0.22, 0]} castShadow>
                <cylinderGeometry args={[0.046, 0.038, 0.44, 12]} />
                <meshStandardMaterial color="#0058A3" roughness={0.5} />
              </mesh>
            </group>
          ))}
        </group>

        {[-0.085, 0.085].map((lx, i) => (
          <group key={`f-leg-${i}`} position={[lx, -0.08, 0]}>
            <mesh position={[0, -0.4, 0]} castShadow>
              <cylinderGeometry args={[0.062, 0.045, 0.8, 12]} />
              <meshStandardMaterial color="#122640" roughness={0.62} />
            </mesh>
            <mesh position={[0, -0.81, 0.03]} castShadow>
              <boxGeometry args={[0.09, 0.05, 0.16]} />
              <meshStandardMaterial color="#111827" roughness={0.45} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

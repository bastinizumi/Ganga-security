import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface SecurityHeadquartersProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

/**
 * Scene 01 — Monumental White Marble Security Headquarters & Grand Colonade Entrance
 * Features royal-blue metallic framing, low-iron clear glass, scroll-reactive LED strips,
 * and Ganga diagonal architectural monument accents.
 */
export const SecurityHeadquarters: React.FC<SecurityHeadquartersProps> = ({
  scrollProgress,
  reducedMotion
}) => {
  const ledRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const floatPlatformRef = useRef<THREE.Group>(null);

  const materials = useMemo(() => {
    return {
      marble: new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.22, metalness: 0.06 }),
      iceStone: new THREE.MeshStandardMaterial({ color: '#E9F3FC', roughness: 0.35, metalness: 0.08 }),
      royalMetal: new THREE.MeshStandardMaterial({ color: '#0058A3', roughness: 0.26, metalness: 0.78 }),
      charcoalFrame: new THREE.MeshStandardMaterial({ color: '#191D24', roughness: 0.35, metalness: 0.65 }),
      clearGlass: new THREE.MeshPhysicalMaterial({
        color: '#E9F3FC',
        transparent: true,
        opacity: 0.42,
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1.0
      })
    };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const pulse = 0.65 + Math.sin(t * 2.2) * 0.2 + scrollProgress * 0.6;
    ledRefs.current.forEach((m, i) => {
      if (m) m.emissiveIntensity = Math.min(2.2, pulse + i * 0.08);
    });
    if (floatPlatformRef.current && !reducedMotion) {
      floatPlatformRef.current.position.y = 4.6 + Math.sin(t * 1.1) * 0.14;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Stepped Marble Entry Podium */}
      <mesh position={[0, 0.18, 2.2]} receiveShadow castShadow material={materials.marble}>
        <boxGeometry args={[18, 0.36, 12]} />
      </mesh>
      <mesh position={[0, 0.46, 0.8]} receiveShadow castShadow material={materials.iceStone}>
        <boxGeometry args={[14.5, 0.24, 9.2]} />
      </mesh>

      {/* Left & Right Grand Entrance Columns + Royal-Blue Metallic Trim + Animated LEDs */}
      {[-5.2, -2.6, 2.6, 5.2].map((xPos, idx) => (
        <group key={xPos} position={[xPos, 3.6, 1.5]}>
          <mesh castShadow receiveShadow material={materials.marble}>
            <boxGeometry args={[0.92, 6.4, 0.92]} />
          </mesh>
          <mesh position={[0, 0, 0.48]} material={materials.royalMetal}>
            <boxGeometry args={[0.18, 6.1, 0.06]} />
          </mesh>
          <mesh position={[0, 0, 0.52]}>
            <boxGeometry args={[0.07, 5.8, 0.05]} />
            <meshStandardMaterial
              ref={(el) => { ledRefs.current[idx] = el; }}
              color="#0095DA"
              emissive="#0095DA"
              emissiveIntensity={0.85}
            />
          </mesh>
        </group>
      ))}

      {/* Monumental Glass Canopy & Roof Crown */}
      <mesh position={[0, 6.9, 1.2]} castShadow material={materials.marble}>
        <boxGeometry args={[15.6, 0.65, 5.6]} />
      </mesh>
      <mesh position={[0, 7.28, 1.2]} material={materials.royalMetal}>
        <boxGeometry args={[15.8, 0.16, 5.8]} />
      </mesh>
      <mesh position={[0, 6.55, 3.92]}>
        <boxGeometry args={[14.8, 0.09, 0.08]} />
        <meshStandardMaterial
          ref={(el) => { ledRefs.current[4] = el; }}
          color="#0095DA"
          emissive="#0095DA"
          emissiveIntensity={1.1}
        />
      </mesh>

      {/* Left & Right Framing Low-Iron Glass Curtain Facades */}
      {[-7.2, 7.2].map((xPos) => (
        <group key={`wing-${xPos}`} position={[xPos, 4.2, -1.5]}>
          <mesh receiveShadow material={materials.clearGlass}>
            <boxGeometry args={[4.4, 7.8, 5.2]} />
          </mesh>
          <mesh position={[0, 3.95, 0]} material={materials.charcoalFrame}>
            <boxGeometry args={[4.55, 0.22, 5.35]} />
          </mesh>
          <mesh position={[0, -3.9, 2.62]}>
            <boxGeometry args={[4.2, 0.08, 0.08]} />
            <meshStandardMaterial color="#0095DA" emissive="#0095DA" emissiveIntensity={0.8} />
          </mesh>
        </group>
      ))}

      {/* Twin Ganga Diagonal Architectural Slash Monuments Left & Right */}
      <group position={[-9.8, 3.8, 2.8]} rotation={[0, 0.25, -0.32]}>
        <mesh castShadow material={materials.royalMetal}>
          <boxGeometry args={[0.52, 6.4, 0.65]} />
        </mesh>
        <mesh position={[0.92, -0.25, 0]} castShadow>
          <boxGeometry args={[0.85, 5.9, 0.65]} />
          <meshStandardMaterial color="#0095DA" roughness={0.22} metalness={0.6} />
        </mesh>
      </group>

      {/* Floating Upper Architectural Observation Platform */}
      <group ref={floatPlatformRef} position={[4.5, 4.6, -3.5]}>
        <mesh castShadow material={materials.marble}>
          <boxGeometry args={[4.6, 0.26, 2.6]} />
        </mesh>
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[4.2, 0.06, 2.2]} />
          <meshStandardMaterial color="#0095DA" emissive="#0095DA" emissiveIntensity={0.75} />
        </mesh>
      </group>

      {/* Approach Walkway Royal-Blue LED Light Strips Leading Camera Into Atrium */}
      {[-2.25, 2.25].map((xLine) => (
        <mesh key={`walk-led-${xLine}`} position={[xLine, 0.03, -24]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.1, 78]} />
          <meshStandardMaterial color="#0095DA" emissive="#0095DA" emissiveIntensity={0.7} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
};

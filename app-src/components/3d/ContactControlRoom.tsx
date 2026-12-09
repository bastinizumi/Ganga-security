import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface ContactControlRoomProps {
  reducedMotion?: boolean;
}

/**
 * Scene 07 — Contact Control Room Architectural Reception Desk (z = -72)
 * Semicircular marble and low-iron glass desk with royal-blue LED underglow.
 */
export const ContactControlRoom: React.FC<ContactControlRoomProps> = ({ reducedMotion = false }) => {
  const holoBarRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (holoBarRef.current && !reducedMotion) {
      holoBarRef.current.position.y = 2.65 + Math.sin(clock.elapsedTime * 1.4) * 0.08;
    }
  });

  return (
    <group position={[0, 0, -72]}>
      {/* Circular Command Floor Stage */}
      <mesh position={[0, 0.14, 0]} receiveShadow>
        <cylinderGeometry args={[6.4, 6.8, 0.28, 48]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.22} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.29, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.8, 6.0, 48]} />
        <meshBasicMaterial color="#0095DA" transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>

      {/* Curved Sculpted Reception Control Desk */}
      <mesh position={[0, 0.72, 0.6]} castShadow receiveShadow>
        <cylinderGeometry args={[3.2, 3.35, 0.9, 32, 1, false, -Math.PI * 0.42, Math.PI * 0.84]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.1} />
      </mesh>
      <mesh position={[0, 1.2, 0.6]}>
        <cylinderGeometry args={[3.28, 3.28, 0.08, 32, 1, false, -Math.PI * 0.42, Math.PI * 0.84]} />
        <meshStandardMaterial color="#0058A3" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Floating Curved Glass Header Arch Behind Control Desk */}
      <mesh ref={holoBarRef} position={[0, 2.65, -2.1]} castShadow>
        <boxGeometry args={[7.4, 2.3, 0.14]} />
        <meshPhysicalMaterial color="#E9F3FC" transparent opacity={0.55} roughness={0.1} clearcoat={1} />
      </mesh>
      <mesh position={[0, 3.82, -2.02]}>
        <boxGeometry args={[7.5, 0.09, 0.08]} />
        <meshStandardMaterial color="#0095DA" emissive="#0095DA" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
};

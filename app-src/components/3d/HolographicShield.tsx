import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface HolographicShieldProps {
  position?: [number, number, number];
  scale?: number;
  reducedMotion?: boolean;
}

/**
 * Scene 03 Central Holographic Command Shield:
 * Metallic Royal-Blue frame, translucent glass core, counter-rotating orbital rings,
 * animated radar sweep ring, and particle field.
 */
export const HolographicShield: React.FC<HolographicShieldProps> = ({
  position = [0, 2.6, -9.5],
  scale = 1.45,
  reducedMotion = false
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const radarRef = useRef<THREE.Mesh>(null);

  const { shieldGeo, outerGeo } = useMemo(() => {
    const innerShape = new THREE.Shape();
    innerShape.moveTo(0, 1.32);
    innerShape.lineTo(0.98, 0.94);
    innerShape.quadraticCurveTo(1.02, -0.22, 0, -1.36);
    innerShape.quadraticCurveTo(-1.02, -0.22, -0.98, 0.94);
    innerShape.closePath();

    const sGeo = new THREE.ExtrudeGeometry(innerShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3
    });
    sGeo.center();

    const frameShape = new THREE.Shape();
    frameShape.moveTo(0, 1.48);
    frameShape.lineTo(1.12, 1.06);
    frameShape.quadraticCurveTo(1.18, -0.26, 0, -1.52);
    frameShape.quadraticCurveTo(-1.18, -0.26, -1.12, 1.06);
    frameShape.closePath();

    const holePath = new THREE.Path();
    holePath.moveTo(0, 1.32);
    holePath.lineTo(-0.98, 0.94);
    holePath.quadraticCurveTo(-1.02, -0.22, 0, -1.36);
    holePath.quadraticCurveTo(1.02, -0.22, 0.98, 0.94);
    holePath.closePath();
    frameShape.holes.push(holePath);

    const oGeo = new THREE.ExtrudeGeometry(frameShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2
    });
    oGeo.center();

    return { shieldGeo: sGeo, outerGeo: oGeo };
  }, []);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime;
    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(t * 0.45) * 0.38;
      rootRef.current.position.y = position[1] + Math.sin(t * 1.4) * 0.12;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.6;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.45;
    if (radarRef.current) {
      radarRef.current.rotation.z -= delta * 1.25;
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Command Center Marble Pedestal */}
      <mesh position={[0, -position[1] / scale + 0.16, 0]} receiveShadow>
        <cylinderGeometry args={[2.1, 2.4, 0.32, 36]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.25} metalness={0.1} />
      </mesh>
      <mesh position={[0, -position[1] / scale + 0.33, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.65, 2.05, 48]} />
        <meshBasicMaterial color="#0095DA" transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>

      <group ref={rootRef}>
        {/* Translucent Blue Glass Core */}
        <mesh geometry={shieldGeo} castShadow>
          <meshPhysicalMaterial
            color="#0095DA"
            emissive="#0058A3"
            emissiveIntensity={0.35}
            transparent
            opacity={0.72}
            roughness={0.12}
            metalness={0.1}
            clearcoat={1}
          />
        </mesh>

        {/* Metallic Royal-Blue Frame */}
        <mesh geometry={outerGeo} castShadow>
          <meshStandardMaterial color="#0058A3" metalness={0.82} roughness={0.22} />
        </mesh>

        {/* Orbiting Metallic Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI * 0.38, 0.25, 0]}>
          <torusGeometry args={[2.0, 0.036, 14, 72]} />
          <meshStandardMaterial color="#0058A3" metalness={0.85} roughness={0.2} emissive="#003E78" emissiveIntensity={0.3} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI * 0.34, -0.35, 0]}>
          <torusGeometry args={[2.32, 0.025, 14, 72]} />
          <meshStandardMaterial color="#0095DA" metalness={0.7} roughness={0.22} emissive="#0095DA" emissiveIntensity={0.55} />
        </mesh>

        {/* Radar Sweep Disc Behind Shield */}
        <mesh ref={radarRef} position={[0, 0, -0.25]}>
          <ringGeometry args={[1.6, 1.75, 48, 1, 0, Math.PI * 0.65]} />
          <meshBasicMaterial color="#7DD3FC" transparent opacity={0.65} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
};

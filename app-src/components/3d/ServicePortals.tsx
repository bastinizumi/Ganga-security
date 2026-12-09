import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { SERVICES_DATA } from '../../data/siteData';
import type { RouteId, ServiceItem } from '../../state/worldTypes';

interface ServicePortalsProps {
  onOpenRoute: (route: RouteId) => void;
  reducedMotion: boolean;
}

interface PortalUnitProps {
  service: ServiceItem;
  index: number;
  onSelect: (route: RouteId) => void;
  reducedMotion: boolean;
}

const PortalUnit: React.FC<PortalUnitProps> = ({ service, index, onSelect, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!groupRef.current) return;
    const t = clock.elapsedTime + index * 1.3;
    const targetY = service.portalPos[1] + (reducedMotion ? 0 : Math.sin(t * 1.4) * 0.14) + (hovered ? 0.25 : 0);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, dt * 6);
    const targetScale = hovered ? 1.07 : 1;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), dt * 8);
  });

  return (
    <group
      ref={groupRef}
      position={service.portalPos}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onSelect(service.route);
      }}
    >
      {/* Marble Floor Plinth */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.28, 1.3]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.22} metalness={0.08} />
      </mesh>

      {/* Portal Arch Pillars & Crown */}
      {[-1.32, 1.32].map((px) => (
        <mesh key={`pp-${px}`} position={[px, 2.05, 0]} castShadow>
          <boxGeometry args={[0.26, 3.6, 0.42]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} metalness={0.1} />
        </mesh>
      ))}
      <mesh position={[0, 3.92, 0]} castShadow>
        <boxGeometry args={[3.0, 0.34, 0.48]} />
        <meshStandardMaterial color="#0058A3" metalness={0.78} roughness={0.22} />
      </mesh>

      {/* Translucent Portal Core Screen */}
      <mesh position={[0, 2.05, 0]}>
        <boxGeometry args={[2.32, 3.35, 0.08]} />
        <meshPhysicalMaterial
          color={hovered ? '#E9F3FC' : '#F3F8FD'}
          transparent
          opacity={0.78}
          roughness={0.12}
          clearcoat={0.95}
        />
      </mesh>

      {/* LED Outline Strips (Highlight Bright Cyan on Hover) */}
      <mesh position={[0, 3.74, 0.25]}>
        <boxGeometry args={[2.5, 0.06, 0.05]} />
        <meshStandardMaterial
          color="#0095DA"
          emissive="#0095DA"
          emissiveIntensity={hovered ? 2.2 : 0.85}
        />
      </mesh>
      {[-1.2, 1.2].map((lx) => (
        <mesh key={`led-${lx}`} position={[lx, 2.05, 0.25]}>
          <boxGeometry args={[0.05, 3.4, 0.05]} />
          <meshStandardMaterial
            color="#0095DA"
            emissive="#0095DA"
            emissiveIntensity={hovered ? 2.2 : 0.75}
          />
        </mesh>
      ))}

      {/* Architectural Glowing Inner Monolith & Hover Ring (Zero HTML Overlay Bleed) */}
      <mesh position={[0, 2.05, 0.08]}>
        <boxGeometry args={[0.92, 1.55, 0.14]} />
        <meshStandardMaterial
          color={hovered ? '#0095DA' : '#0058A3'}
          emissive="#0095DA"
          emissiveIntensity={hovered ? 1.5 : 0.45}
          metalness={0.6}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[0, 2.05, 0.18]}>
        <torusGeometry args={[0.68, 0.032, 12, 48]} />
        <meshStandardMaterial
          color="#7DD3FC"
          emissive="#0095DA"
          emissiveIntensity={hovered ? 1.8 : 0.75}
        />
      </mesh>
    </group>
  );
};

/**
 * Scene 04 — Four Monumental Service Portals arranged along the Atrium Corridor.
 */
export const ServicePortals: React.FC<ServicePortalsProps> = ({ onOpenRoute, reducedMotion }) => {
  return (
    <group>
      {SERVICES_DATA.map((service, idx) => (
        <PortalUnit
          key={service.id}
          service={service}
          index={idx}
          onSelect={onOpenRoute}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
};

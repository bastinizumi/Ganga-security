import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { ZONES_DATA } from '../../data/siteData';

interface ChennaiCityProps {
  activeZoneId: string;
  onSelectZone: (zoneId: string) => void;
  reducedMotion: boolean;
  showPins?: boolean;
}

/**
 * Scene 06 — Stylized 3D Chennai City Service Coverage Map
 * Positioned along the corridor at z = -55.
 * Displays 8 interactive coverage zone markers + glowing holographic conduits from Adyar HQ.
 */
export const ChennaiCity: React.FC<ChennaiCityProps> = ({
  activeZoneId,
  onSelectZone,
  reducedMotion,
  showPins = true
}) => {
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const hq = ZONES_DATA.find((z) => z.isHQ) || ZONES_DATA[0];

  const routes = useMemo(() => {
    const start = new THREE.Vector3(hq.mapPos[0], 0.55, hq.mapPos[1]);
    return ZONES_DATA.filter((z) => !z.isHQ).map((z) => {
      const end = new THREE.Vector3(z.mapPos[0], 0.45, z.mapPos[1]);
      const mid = new THREE.Vector3(
        (start.x + end.x) / 2,
        1.15 + start.distanceTo(end) * 0.26,
        (start.z + end.z) / 2
      );
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return { id: z.id, geometry: new THREE.TubeGeometry(curve, 24, 0.025, 6, false) };
    });
  }, [hq]);

  useFrame(({ clock }) => {
    if (pulseRingRef.current && !reducedMotion) {
      const s = 1 + Math.sin(clock.elapsedTime * 3.8) * 0.22;
      pulseRingRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group position={[0, 0, -55]}>
      {/* Sculpted White Marble Chennai Terrain Deck */}
      <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
        <boxGeometry args={[10.8, 0.3, 8.6]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.08} />
      </mesh>

      {/* Eastern Bay of Bengal Coastal Water Strip */}
      <mesh position={[4.1, 0.16, 0]}>
        <boxGeometry args={[2.5, 0.31, 8.6]} />
        <meshPhysicalMaterial color="#0095DA" transparent opacity={0.28} roughness={0.14} />
      </mesh>

      {/* Subtle City Coordinate Grid */}
      <gridHelper args={[10.2, 20, '#0095DA', '#D8E7F5']} position={[0, 0.31, 0]} />

      {/* Animated Luminous Conduits Connecting Adyar HQ Across Service Coverage Zones */}
      {routes.map((r) => (
        <mesh key={r.id} geometry={r.geometry}>
          <meshStandardMaterial
            color="#0095DA"
            emissive="#0095DA"
            emissiveIntensity={activeZoneId === r.id ? 1.6 : 0.7}
            transparent
            opacity={activeZoneId === r.id ? 0.95 : 0.48}
          />
        </mesh>
      ))}

      {/* Eight Rising Zone Pillars + Holographic Beams + Interactive Html Tags */}
      {ZONES_DATA.map((zone) => {
        const isActive = zone.id === activeZoneId;
        const height = zone.isHQ ? 1.15 : isActive ? 0.95 : 0.62;
        return (
          <group
            key={zone.id}
            position={[zone.mapPos[0], 0.31, zone.mapPos[1]]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectZone(zone.id);
            }}
          >
            {/* Glowing Marker Pillar */}
            <mesh position={[0, height / 2, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.15, height, 16]} />
              <meshStandardMaterial
                color={zone.isHQ ? '#0058A3' : '#0095DA'}
                emissive={zone.isHQ ? '#0058A3' : '#0095DA'}
                emissiveIntensity={isActive ? 1.25 : 0.45}
                metalness={0.45}
                roughness={0.2}
              />
            </mesh>

            {/* Holographic Vertical Light Beam */}
            <mesh position={[0, height + 0.75, 0]}>
              <cylinderGeometry args={[0.02, 0.08, 1.5, 12]} />
              <meshBasicMaterial color="#7DD3FC" transparent opacity={isActive ? 0.68 : 0.25} />
            </mesh>

            {/* Pulse Ring on Active Marker */}
            {isActive && (
              <mesh ref={pulseRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
                <ringGeometry args={[0.26, 0.4, 32]} />
                <meshBasicMaterial color="#0095DA" side={THREE.DoubleSide} />
              </mesh>
            )}

            {showPins && (
              <Html position={[0, height + 0.4, 0]} center occlude={false}>
                <button
                  type="button"
                  className={`city-map-pin ${isActive ? 'is-active' : ''} ${zone.isHQ ? 'is-hq' : ''}`}
                  onClick={() => onSelectZone(zone.id)}
                >
                  {zone.name}
                </button>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
};

import React, { useState } from 'react';
import * as THREE from 'three';
import { CLIENTS_DATA } from '../../data/siteData';
import type { ClientItem } from '../../state/worldTypes';

interface ClientLandmarksProps {
  onSelectClient: (client: ClientItem) => void;
}

const LandmarkSculpture: React.FC<{
  client: ClientItem;
  onSelect: (c: ClientItem) => void;
}> = ({ client, onSelect }) => {
  const [hovered, setHovered] = useState(false);

  const renderArchitecture = () => {
    switch (client.archetype) {
      case 'temple':
        return (
          <group position={[0, 0.35, 0]}>
            <mesh position={[0, 0.45, 0]} castShadow>
              <boxGeometry args={[1.6, 0.9, 1.3]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
            </mesh>
            <mesh position={[0, 1.15, 0]} castShadow>
              <coneGeometry args={[0.62, 0.72, 16]} />
              <meshStandardMaterial color="#0058A3" metalness={0.5} roughness={0.28} />
            </mesh>
          </group>
        );
      case 'residential':
        return (
          <group position={[0, 0.35, 0]}>
            <mesh position={[-0.25, 0.75, 0]} castShadow>
              <boxGeometry args={[0.85, 1.5, 0.9]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
            </mesh>
            <mesh position={[0.35, 0.52, 0.1]} castShadow>
              <boxGeometry args={[0.7, 1.04, 0.8]} />
              <meshStandardMaterial color="#E9F3FC" roughness={0.3} />
            </mesh>
          </group>
        );
      case 'commercial':
        return (
          <group position={[0, 0.35, 0]}>
            <mesh position={[0, 0.85, 0]} castShadow>
              <boxGeometry args={[1.2, 1.7, 1.1]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.22} />
            </mesh>
            <mesh position={[0, 1.74, 0]}>
              <boxGeometry args={[1.25, 0.08, 1.15]} />
              <meshStandardMaterial color="#0095DA" emissive="#0095DA" emissiveIntensity={0.65} />
            </mesh>
          </group>
        );
      case 'tech':
        return (
          <group position={[0, 0.35, 0]}>
            <mesh position={[0, 0.9, 0]} castShadow>
              <cylinderGeometry args={[0.62, 0.78, 1.8, 8]} />
              <meshPhysicalMaterial color="#0095DA" transparent opacity={0.62} roughness={0.1} clearcoat={1} />
            </mesh>
            <mesh position={[0, 1.85, 0]}>
              <torusGeometry args={[0.58, 0.04, 10, 32]} />
              <meshStandardMaterial color="#0058A3" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        );
      case 'banquet':
        return (
          <group position={[0, 0.35, 0]}>
            <mesh position={[0, 0.65, 0]} castShadow>
              <boxGeometry args={[1.7, 1.3, 1.15]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.55, 0.64]}>
              <boxGeometry args={[1.05, 0.12, 0.45]} />
              <meshStandardMaterial color="#0095DA" emissive="#0095DA" emissiveIntensity={0.7} />
            </mesh>
          </group>
        );
      case 'hospital':
      default:
        return (
          <group position={[0, 0.35, 0]}>
            <mesh position={[0, 0.65, 0]} castShadow>
              <boxGeometry args={[1.65, 1.3, 1.05]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.22} />
            </mesh>
            {/* Subtle Medical Plus Relief */}
            <mesh position={[0, 0.9, 0.56]}>
              <boxGeometry args={[0.36, 0.1, 0.05]} />
              <meshStandardMaterial color="#0095DA" emissive="#0095DA" emissiveIntensity={0.9} />
            </mesh>
            <mesh position={[0, 0.9, 0.56]}>
              <boxGeometry args={[0.1, 0.36, 0.05]} />
              <meshStandardMaterial color="#0095DA" emissive="#0095DA" emissiveIntensity={0.9} />
            </mesh>
          </group>
        );
    }
  };

  return (
    <group
      position={client.pos3d}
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
        onSelect(client);
      }}
    >
      {/* Pedestal Plinth */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.32, 1.9]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.33, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.92, 1.02, 32]} />
        <meshBasicMaterial color="#0095DA" transparent opacity={hovered ? 0.95 : 0.4} side={THREE.DoubleSide} />
      </mesh>

      {renderArchitecture()}
    </group>
  );
};

/**
 * Scene 05 — Six Miniature Architectural Representations in a Curved Gallery.
 */
export const ClientLandmarks: React.FC<ClientLandmarksProps> = ({ onSelectClient }) => {
  return (
    <group>
      {CLIENTS_DATA.map((c) => (
        <LandmarkSculpture key={c.id} client={c} onSelect={onSelectClient} />
      ))}
    </group>
  );
};

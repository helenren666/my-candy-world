import React, { useMemo } from 'react';
import { MeshReflectorMaterial, Float } from '@react-three/drei';
import { JellyCharacter } from './JellyCharacter';
import { Lollipop, Gumdrop, CandyCane } from './CandyObjects';
import { COLORS, WORLD_SIZE } from '../constants';

interface CandyWorldProps {
  onJellyClick: () => void;
}

export const CandyWorld: React.FC<CandyWorldProps> = ({ onJellyClick }) => {
  // Procedurally generate decorations
  const decorations = useMemo(() => {
    const items = [];
    const count = 30;
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 4 + Math.random() * (WORLD_SIZE / 2 - 4); // Keep center clear for Jelly
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const type = Math.random();

      if (type < 0.4) {
        items.push(<Lollipop key={i} position={[x, 0, z]} scale={0.5 + Math.random() * 0.5} />);
      } else if (type < 0.7) {
        items.push(<Gumdrop key={i} position={[x, 0, z]} scale={0.8 + Math.random() * 0.4} />);
      } else {
        items.push(<CandyCane key={i} position={[x, 0, z]} rotation={[0, Math.random() * Math.PI, 0]} />);
      }
    }
    return items;
  }, []);

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[WORLD_SIZE, WORLD_SIZE]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color={COLORS.ground}
          metalness={0.1} mirror={0}        
        />
      </mesh>

      {/* The Hero Character */}
      <JellyCharacter onClick={onJellyClick} />

      {/* Environment Objects */}
      {decorations}

      {/* Floating Clouds/Marshmallows */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-5, 8, -10]}>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshStandardMaterial color="white" roughness={0.9} />
        </mesh>
        <mesh position={[8, 6, -5]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="white" roughness={0.9} />
        </mesh>
      </Float>
    </group>
  );
};
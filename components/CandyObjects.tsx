import React from 'react';
import { Float } from '@react-three/drei';
import { COLORS } from '../constants';

// --- Lollipop ---
interface LollipopProps {
  position: [number, number, number];
  scale?: number;
}

export const Lollipop: React.FC<LollipopProps> = ({ position, scale = 1 }) => {
  return (
    <group position={position} scale={scale}>
      {/* Stick */}
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 2, 8]} />
        <meshStandardMaterial color={COLORS.lollipopStick} />
      </mesh>
      {/* Candy Head */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.1}>
        <mesh position={[0, 2.2, 0]} castShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.3, 32]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color={COLORS.lollipopSwirl} roughness={0.2} metalness={0.1} />
        </mesh>
        {/* Swirl detail (simple ring) */}
        <mesh position={[0, 2.2, 0.16]}>
           <ringGeometry args={[0.2, 0.4, 32]} />
           <meshBasicMaterial color="white" />
        </mesh>
        <mesh position={[0, 2.2, -0.16]} rotation={[0, Math.PI, 0]}>
           <ringGeometry args={[0.2, 0.4, 32]} />
           <meshBasicMaterial color="white" />
        </mesh>
      </Float>
    </group>
  );
};

// --- Gumdrop ---
interface GumdropProps {
  position: [number, number, number];
  scale?: number;
}

export const Gumdrop: React.FC<GumdropProps> = ({ position, scale = 1 }) => {
  const color = COLORS.gumdrop[Math.floor(Math.random() * COLORS.gumdrop.length)];
  return (
    <mesh position={[position[0], 0.4 * scale, position[2]]} scale={scale} castShadow receiveShadow>
      {/* A cone with a rounded top approximated by more segments and reduced top radius */}
      <cylinderGeometry args={[0.2, 0.6, 0.8, 16]} />
      <meshPhysicalMaterial 
        color={color} 
        transmission={0.6} // Glass-like
        thickness={1}
        roughness={0.3} 
        ior={1.5}
      />
      {/* Sugar coating effect (sparkles) - Simple approximation using a wireframe overlay or noise */}
    </mesh>
  );
};

// --- Candy Cane ---
interface CandyCaneProps {
  position: [number, number, number];
  rotation: [number, number, number];
}

export const CandyCane: React.FC<CandyCaneProps> = ({ position, rotation }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Main stick */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 3, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>
      {/* Red Stripes - Rendered as torus rings for simplicity or multiple cylinders */}
      {[0.5, 1, 1.5, 2, 2.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} rotation={[0.2, 0, 0]}>
           <cylinderGeometry args={[0.16, 0.16, 0.2, 16]} />
           <meshStandardMaterial color="red" />
        </mesh>
      ))}
      
      {/* Hook */}
      <mesh position={[-0.4, 3.1, 0]} rotation={[0, 0, Math.PI / 1.5]}>
         <torusGeometry args={[0.4, 0.15, 16, 32, Math.PI]} />
         <meshStandardMaterial color="white" />
      </mesh>
    </group>
  );
};
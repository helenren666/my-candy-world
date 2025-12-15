import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, useTexture, Text } from '@react-three/drei';
import * as THREE from 'three';
import { JELLY_IMAGE_URL } from '../constants';

interface JellyCharacterProps {
  onClick: () => void;
}

export const JellyCharacter: React.FC<JellyCharacterProps> = ({ onClick }) => {
  const ref = useRef<THREE.Group>(null);
  const texture = useTexture(JELLY_IMAGE_URL);
  const [hovered, setHovered] = useState(false);

  // Constants for jump physics
  const jumpHeight = 2.5;
  const jumpSpeed = 3;
  const squashAmount = 0.3; // How much it squashes at the bottom
  const stretchAmount = 0.3; // How much it stretches at the top

  useFrame((state) => {
    if (!ref.current) return;

    const time = state.clock.getElapsedTime();
    
    // Bouncing Motion (Absolute Sine Wave)
    // Using Math.sin gives -1 to 1. Abs gives 0 to 1 (bouncing effect).
    const rawSin = Math.sin(time * jumpSpeed);
    const yPos = Math.abs(rawSin) * jumpHeight;
    
    ref.current.position.y = yPos + 0.5; // Offset so it doesn't clip through floor too much
    
    // Squash & Stretch Logic
    // Velocity approximation: derivative of position (cosine)
    // When cos is 0 (peak), velocity is 0. When cos is 1 or -1 (floor), velocity is max.
    
    // If yPos is high -> Stretch (Scale Y > 1, Scale X < 1)
    // If yPos is low -> Squash (Scale Y < 1, Scale X > 1)
    
    // Normalize height factor (0 to 1)
    const heightFactor = yPos / jumpHeight;
    
    // Calculate scale factors
    // We want max stretch at peak, max squash at bottom.
    // However, physics-wise, max stretch usually happens right after launch (high velocity).
    // Let's do a cartoonish approximation based on height.
    
    // Base scale
    let sy = 1;
    let sx = 1;
    
    // At bottom (heightFactor near 0), we want squash (wide X, short Y)
    // At top (heightFactor near 1), we want normalize or slight stretch?
    // Let's use cosine for velocity-based squash.
    // cos(time * jumpSpeed) is 1 or -1 at ground impact (max velocity) -> Squash
    // cos is 0 at peak -> Normal/Stretch?
    
    const velocityFactor = Math.cos(time * jumpSpeed); 
    
    // Create a smooth transition
    // When velocity is high (near ground), scaleY shrinks, scaleX grows
    const deformation = velocityFactor * 0.2; // -0.2 to 0.2
    
    // However, abs(sin) creates a cusp at the bottom.
    // Let's simplify: 
    // High Y = Stretch (long thin)
    // Low Y = Squash (short fat)
    
    const stretch = heightFactor * stretchAmount; // 0 to 0.3
    const squash = (1 - heightFactor) * squashAmount; // 0.3 to 0
    
    // Combine logic: 
    // If high, Scale Y = 1 + stretch
    // If low, Scale Y = 1 - squash
    
    const currentScaleY = 1 + stretch - squash;
    const currentScaleX = 1 - (stretch * 0.5) + (squash * 0.5); // Inverse to maintain volume feel
    
    ref.current.scale.set(currentScaleX, currentScaleY, 1);
  });

  return (
    <group 
      ref={ref} 
      position={[0, 0, 0]} 
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
        setHovered(true);
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        setHovered(false);
      }}
    >
      <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
        <mesh>
          <planeGeometry args={[2, 2]} />
          <meshBasicMaterial 
            map={texture} 
            transparent 
            opacity={1} 
            side={THREE.DoubleSide}
            color={hovered ? '#ffeeee' : 'white'} // Slight tint on hover
          />
        </mesh>
      </Billboard>
      
      {/* Shadow Blob */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.6, 32]} />
        <meshBasicMaterial color="black" transparent opacity={0.2} />
      </mesh>
      
      {hovered && (
        <Text position={[0, 1.5, 0]} fontSize={0.5} color="#d90429" outlineWidth={0.05} outlineColor="white">
          Click Me!
        </Text>
      )}
    </group>
  );
};
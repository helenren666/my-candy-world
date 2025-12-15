import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Lightformer } from '@react-three/drei';
import { CandyWorld } from './components/CandyWorld';
import { ContentPage } from './components/ContentPage';
import { COLORS } from './constants';

export default function App() {
  const [view, setView] = useState<'world' | 'content'>('world');

  return (
    <div className="relative w-full h-full font-sans select-none">
      {/* 3D Scene Layer */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${view === 'world' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
        <Canvas shadows camera={{ position: [0, 5, 12], fov: 50 }}>
          <color attach="background" args={[COLORS.sky]} />
          
          {/* Lighting */}
          <ambientLight intensity={0.7} />
          <directionalLight 
            position={[10, 10, 5]} 
            intensity={1.2} 
            castShadow 
            shadow-mapSize={[1024, 1024]} 
          />
          
          {/* 
             Replacing external 'preset' which causes fetch errors with a procedural environment.
             This ensures the candy materials (especially Gumdrops) have something to reflect 
             without relying on external network resources.
          */}
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              {/* Overhead light for shine */}
              <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={[10, 10, 1]} />
              {/* Side lights for rim reflections */}
              <Lightformer intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={[10, 2, 1]} />
              <Lightformer intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[20, 2, 1]} />
              <Lightformer intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[20, 10, 1]} />
            </group>
          </Environment>
          
          {/* Fog for depth */}
          <fog attach="fog" args={[COLORS.sky, 10, 35]} />

          {/* Scene Content */}
          <CandyWorld onJellyClick={() => setView('content')} />

          <OrbitControls 
            enablePan={false} 
            maxPolarAngle={Math.PI / 2 - 0.1} 
            minDistance={5} 
            maxDistance={20} 
          />
        </Canvas>

        {/* Overlay UI */}
        <div className="absolute bottom-10 left-0 right-0 text-center pointer-events-none">
          <p className="text-white text-xl font-bold drop-shadow-md animate-bounce bg-pink-500/50 backdrop-blur-sm inline-block px-6 py-2 rounded-full">
            Catch the Jelly! Click him!
          </p>
        </div>
      </div>

      {/* Content Page Layer */}
      {view === 'content' && (
        <div className="absolute inset-0 z-20 overflow-auto bg-white">
          <ContentPage onBack={() => setView('world')} />
        </div>
      )}
    </div>
  );
}
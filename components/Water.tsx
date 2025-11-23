import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Water: React.FC = () => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
       // Simple bobbing effect for tide
       ref.current.position.y = -2.5 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    // Water level is set lower (-2.5) than the land (0) to simulate the ship being in water
    // Positioned to cover the sea area (Z < -85)
    <mesh 
      ref={ref} 
      rotation={[-Math.PI / 2, 0, 0]} 
      position={[0, -2.5, -200]} 
      receiveShadow
    >
      <planeGeometry args={[800, 400]} />
      <meshStandardMaterial 
        color="#005f8a" 
        roughness={0.05} 
        metalness={0.4} 
        transparent 
        opacity={0.85} 
      />
    </mesh>
  );
};

export default Water;
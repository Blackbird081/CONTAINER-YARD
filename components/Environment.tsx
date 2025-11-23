import React from 'react';
import { OrbitControls, Sky } from '@react-three/drei';

const Environment: React.FC = () => {
  return (
    <>
      <OrbitControls 
        minPolarAngle={0} 
        maxPolarAngle={Math.PI / 2.1} 
        enableDamping={true}
        dampingFactor={0.05}
        maxDistance={500}
        minDistance={20}
        target={[0, 0, 0]}
      />
      <Sky sunPosition={[100, 20, 100]} turbidity={0.5} rayleigh={0.5} />
      <ambientLight intensity={0.7} />
      <directionalLight 
        position={[50, 100, 50]} 
        intensity={1.5} 
        castShadow 
        shadow-mapSize={[2048, 2048]}
      />
      
      {/* 
        LAND BASE 
        Width: 1400 (Covers 3 ships wide)
        Depth: 400
        Wharf Edge: Z = -105
      */}
      <mesh position={[0, -2.05, 100]} receiveShadow>
        <boxGeometry args={[1400, 4, 450]} />
        <meshStandardMaterial color="#e0e0e0" roughness={0.9} />
      </mesh>

      {/* QUAY WALL FACE */}
      <mesh position={[0, -2.05, -105.1]} rotation={[0, 0, 0]}>
         <planeGeometry args={[1400, 4]} />
         <meshStandardMaterial color="#777" />
      </mesh>
      
      {/* Subtle Grid for scale reference */}
      <gridHelper args={[1400, 140, "#ccc", "#eee"]} position={[0, 0.01, 100]} />
    </>
  );
};

export default Environment;
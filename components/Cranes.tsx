import React, { useRef } from 'react';
import { Box, Cylinder, Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// QC Crane (Ship-to-Shore Gantry)
export const QCCrane: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const trolleyRef = useRef<THREE.Group>(null);
  
  // Animate ONLY the trolley and container
  useFrame((state) => {
    if (trolleyRef.current) {
      // Time factor
      const t = state.clock.elapsedTime * 0.8; 
      
      // Cycle: Move from Ship (Seaside) to Wharf Truck Lane (Landside)
      // Crane Center Z = -85.
      // Ship Center Z = -125. (Diff: -40 relative to crane)
      // Truck Lane Z = -85 (Directly under crane center). (Diff: 0 relative to crane)
      // Range needed: -40 to 0.
      
      // Oscillation: Center -20, Amplitude 20.
      // Max = -20 + 20 = 0 (Truck).
      // Min = -20 - 20 = -40 (Ship).
      
      const zPos = -20 + Math.sin(t) * 20; 
      
      trolleyRef.current.position.z = zPos;
    }
  });

  const mainColor = "#dc2626"; // Vibrant Red
  const darkColor = "#7f1d1d"; // Dark Red
  const cabColor = "#f3f4f6";  // White

  return (
    <group position={position}>
      {/* --- BASE & BOGIES --- */}
      {/* Legs span 24m (from -12 to 12). 
          Position on map: Crane center Z=-85.
          Seaside legs at -85 - 12 = -97. (Wharf edge -100). SAFE.
          Landside legs at -85 + 12 = -73. (Yard Block G ends at -70). SAFE gap of 3m.
      */}
      
      {/* Landside Bogies */}
      <Box args={[6, 1.5, 2]} position={[-8, 0.75, 12]}><meshStandardMaterial color="#333" /></Box>
      <Box args={[6, 1.5, 2]} position={[8, 0.75, 12]}><meshStandardMaterial color="#333" /></Box>
      {/* Seaside Bogies */}
      <Box args={[6, 1.5, 2]} position={[-8, 0.75, -12]}><meshStandardMaterial color="#333" /></Box>
      <Box args={[6, 1.5, 2]} position={[8, 0.75, -12]}><meshStandardMaterial color="#333" /></Box>

      {/* --- PORTAL FRAME --- */}
      {/* Legs */}
      <group position={[0, 0, 12]}> {/* Landside */}
         <Box args={[1.5, 32, 1.5]} position={[-8, 16, 0]} rotation={[0, 0, -0.08]}><meshStandardMaterial color={mainColor} /></Box>
         <Box args={[1.5, 32, 1.5]} position={[8, 16, 0]} rotation={[0, 0, 0.08]}><meshStandardMaterial color={mainColor} /></Box>
         <Box args={[14, 0.8, 0.8]} position={[0, 12, 0]}><meshStandardMaterial color={darkColor} /></Box>
      </group>

      <group position={[0, 0, -12]}> {/* Seaside */}
         <Box args={[1.5, 32, 1.5]} position={[-8, 16, 0]} rotation={[0, 0, -0.08]}><meshStandardMaterial color={mainColor} /></Box>
         <Box args={[1.5, 32, 1.5]} position={[8, 16, 0]} rotation={[0, 0, 0.08]}><meshStandardMaterial color={mainColor} /></Box>
         <Box args={[14, 0.8, 0.8]} position={[0, 15, 0]}><meshStandardMaterial color={darkColor} /></Box>
      </group>

      {/* Top Beams */}
      <Box args={[2, 2, 24]} position={[-6.5, 31, 0]}><meshStandardMaterial color={mainColor} /></Box>
      <Box args={[2, 2, 24]} position={[6.5, 31, 0]}><meshStandardMaterial color={mainColor} /></Box>

      {/* --- TOWER & BOOM --- */}
      <group position={[0, 32, 0]}>
         {/* A-Frame Tower */}
         <Box args={[1.2, 25, 1.2]} position={[-6.5, 12.5, 0]}><meshStandardMaterial color={mainColor} /></Box>
         <Box args={[1.2, 25, 1.2]} position={[6.5, 12.5, 0]}><meshStandardMaterial color={mainColor} /></Box>
         <Box args={[14, 1.5, 1.5]} position={[0, 25, 0]}><meshStandardMaterial color={mainColor} /></Box>
         
         {/* Tension Rods */}
         <Cylinder args={[0.1, 0.1, 60]} position={[0, 20, -25]} rotation={[1.1, 0, 0]}><meshStandardMaterial color="#222" /></Cylinder>
         <Cylinder args={[0.1, 0.1, 30]} position={[0, 18, 10]} rotation={[-0.8, 0, 0]}><meshStandardMaterial color="#222" /></Cylinder>
      </group>

      {/* --- BOOM STRUCTURE --- */}
      {/* Height 34. Extends from Backreach (+20) to Seaside (-60) to reach the ship */}
      <group position={[0, 34, 0]}>
         {/* Backreach */}
         <Box args={[4, 2, 25]} position={[0, 0, 15]}><meshStandardMaterial color={mainColor} /></Box>
         
         {/* Main Seaside Boom */}
         <group position={[0, 0, -42]}>
             <Box args={[1, 3, 90]} position={[-2, 0, 0]}><meshStandardMaterial color={mainColor} /></Box>
             <Box args={[1, 3, 90]} position={[2, 0, 0]}><meshStandardMaterial color={mainColor} /></Box>
             {/* Walkways/Details */}
             <Box args={[5, 0.2, 90]} position={[0, -1.5, 0]}><meshStandardMaterial color="#111" transparent opacity={0.3} /></Box>
         </group>
      </group>

      {/* --- MACHINERY HOUSE --- */}
      <group position={[8, 37, 5]}>
         <Box args={[6, 5, 8]} position={[0, 0, 0]}><meshStandardMaterial color={cabColor} /></Box>
         <Text position={[3.1, 0, 0]} rotation={[0, Math.PI/2, 0]} fontSize={1} color="#003366">TAN THUAN</Text>
      </group>

      {/* --- ANIMATED TROLLEY --- */}
      <group ref={trolleyRef} position={[0, 32.5, -30]}> 
         <Box args={[3.5, 1, 3]} position={[0, 0, 0]}><meshStandardMaterial color="#fbbf24" /></Box> 
         
         {/* Operator Cab under trolley */}
         <Box args={[1.5, 1.5, 1.5]} position={[0, -1.2, 1.5]}><meshStandardMaterial color="white" /></Box>

         {/* Wire Ropes */}
         <Cylinder args={[0.03, 0.03, 18]} position={[-1.2, -9, 0]}><meshStandardMaterial color="#111" /></Cylinder>
         <Cylinder args={[0.03, 0.03, 18]} position={[1.2, -9, 0]}><meshStandardMaterial color="#111" /></Cylinder>

         {/* Spreader & Load */}
         <group position={[0, -18, 0]}>
             {/* Spreader Bar */}
             <Box args={[3, 0.5, 8]} rotation={[0, Math.PI/2, 0]}><meshStandardMaterial color="#fbbf24" /></Box>
             {/* Container - Rotated 90deg (Length along X). 
                 Previously rotated 90deg (Math.PI/2) to align with ship (which was X).
                 Now we want Length along X. 
                 Container box geom is [2.4, 2.6, 6] (Z is length).
                 To align length to X, rotate Math.PI/2.
             */}
             <Box args={[2.4, 2.6, 6]} position={[0, -1.6, 0]} rotation={[0, Math.PI/2, 0]}><meshStandardMaterial color="#ef4444" /></Box>
         </group>
      </group>

    </group>
  );
};


export const RTGCrane: React.FC<{ position: [number, number, number], width?: number }> = ({ position, width = 22 }) => {
    const groupRef = useRef<THREE.Group>(null);
    const color = "#1d4ed8"; // Strong Blue
    
    useFrame((state) => {
        if(groupRef.current) {
            groupRef.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * 0.4) * 15;
        }
    });

    return (
    <group ref={groupRef} position={position}>
      <group position={[0, 0, -width/2 + 1]}>
          <Box args={[8, 1, 1]} position={[0, 0.5, 0]}><meshStandardMaterial color="#333" /></Box> 
          <Box args={[1, 14, 1]} position={[-3, 7.5, 0]}><meshStandardMaterial color={color} /></Box>
          <Box args={[1, 14, 1]} position={[3, 7.5, 0]}><meshStandardMaterial color={color} /></Box>
          <Box args={[6, 1, 1]} position={[0, 13, 0]}><meshStandardMaterial color={color} /></Box>
      </group>

      <group position={[0, 0, width/2 - 1]}>
          <Box args={[8, 1, 1]} position={[0, 0.5, 0]}><meshStandardMaterial color="#333" /></Box>
          <Box args={[1, 14, 1]} position={[-3, 7.5, 0]}><meshStandardMaterial color={color} /></Box>
          <Box args={[1, 14, 1]} position={[3, 7.5, 0]}><meshStandardMaterial color={color} /></Box>
          <Box args={[6, 1, 1]} position={[0, 13, 0]}><meshStandardMaterial color={color} /></Box>
      </group>

      <Box args={[1.5, 1.5, width]} position={[-3, 14.5, 0]}><meshStandardMaterial color={color} /></Box>
      <Box args={[1.5, 1.5, width]} position={[3, 14.5, 0]}><meshStandardMaterial color={color} /></Box>
      
      <Box args={[3, 3, 4]} position={[3, 16, -width/2 + 3]}><meshStandardMaterial color="white" /></Box>

      <group position={[0, 14, 0]}>
        <Box args={[6, 1, 3]} position={[0, 0, 0]}><meshStandardMaterial color="#fbbf24" /></Box>
        <Cylinder args={[0.05, 0.05, 8]} position={[0, -4, -1]}><meshStandardMaterial color="#111" /></Cylinder>
        <Cylinder args={[0.05, 0.05, 8]} position={[0, -4, 1]}><meshStandardMaterial color="#111" /></Cylinder>
        
        <Box args={[6, 0.5, 2.5]} position={[0, -8, 0]} rotation={[0, Math.PI/2, 0]}><meshStandardMaterial color="#333" /></Box>
        {/* ROTATED CONTAINER 90 DEG TO SHOW LENGTH FROM Z VIEW */}
        <Box args={[2.4, 2.6, 6]} position={[0, -10, 0]} rotation={[0, Math.PI/2, 0]}><meshStandardMaterial color="#10b981" /></Box>
      </group>
    </group>
  );
};
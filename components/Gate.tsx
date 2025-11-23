import React from 'react';
import { Box, Text, Cylinder } from '@react-three/drei';

interface GateProps {
  position: [number, number, number];
  type: 'IN' | 'OUT';
  width?: number;
}

const Gate: React.FC<GateProps> = ({ position, type, width = 40 }) => {
  const laneCount = 4;
  const laneWidth = width / laneCount;
  const roofColor = "#0ea5e9"; // Sky blue/Teal like the reference image
  const pillarColor = "#cbd5e1"; // Concrete gray
  const barrierColor = "#ef4444"; // Red
  const boothColor = "#f1f5f9"; // White/Light Gray

  return (
    <group position={position}>
      {/* --- ROOF CANOPY --- */}
      <group position={[0, 6, 0]}>
        {/* Main Fascia */}
        <Box args={[width + 2, 2.5, 12]} position={[0, 0, 0]}>
          <meshStandardMaterial color={roofColor} roughness={0.3} />
        </Box>
        {/* Roof Top */}
        <Box args={[width + 4, 0.5, 14]} position={[0, 1.3, 0]}>
          <meshStandardMaterial color="#ffffff" />
        </Box>
        
        {/* Signage */}
        <Text 
          position={[0, 0, 6.1]} 
          fontSize={1.5} 
          color="white" 
          anchorX="center" 
          anchorY="middle"
          fontWeight="bold"
        >
          {type === 'IN' ? 'CỔNG VÀO - GATE IN' : 'CỔNG RA - GATE OUT'}
        </Text>
        
        {/* Back Signage */}
        <Text 
          position={[0, 0, -6.1]} 
          rotation={[0, Math.PI, 0]}
          fontSize={1.5} 
          color="white" 
          anchorX="center" 
          anchorY="middle"
          fontWeight="bold"
        >
          {type === 'IN' ? 'WELCOME TO TAN THUAN' : 'HAVE A SAFE TRIP'}
        </Text>
      </group>

      {/* --- LANES & INFRASTRUCTURE --- */}
      {Array.from({ length: laneCount + 1 }).map((_, i) => {
        const xPos = -width / 2 + i * laneWidth;
        const isCenter = i > 0 && i < laneCount + 1;

        return (
          <group key={i} position={[xPos, 0, 0]}>
            {/* Structural Pillar */}
            <Box args={[1, 6, 1]} position={[0, 3, 0]}>
              <meshStandardMaterial color={pillarColor} />
            </Box>
            
            {/* Concrete Island Base */}
            <Box args={[1.5, 0.4, 8]} position={[0, 0.2, 0]}>
               <meshStandardMaterial color="#333" />
               {/* Yellow Hazard Stripes (Simplified as yellow blocks at ends) */}
               <Box args={[1.6, 0.45, 0.5]} position={[0, 0, 3.8]}><meshStandardMaterial color="#fbbf24" /></Box>
               <Box args={[1.6, 0.45, 0.5]} position={[0, 0, -3.8]}><meshStandardMaterial color="#fbbf24" /></Box>
            </Box>

            {/* Security Booth (Only between lanes, not on outer edges if desired, but we put on all for uniform look) */}
            <Box args={[1.2, 2.5, 2]} position={[0, 1.45, 1.5]}>
              <meshStandardMaterial color={boothColor} />
            </Box>
            {/* Booth Window */}
            <Box args={[1.25, 1, 1.5]} position={[0, 2, 1.5]}>
              <meshStandardMaterial color="#94a3b8" transparent opacity={0.6} />
            </Box>

            {/* Boom Barrier */}
            {/* Positioned to block the lane to the RIGHT of this pillar */}
            {i < laneCount && (
              <group position={[0.5, 1.2, -2]}>
                 {/* Barrier Motor Box */}
                 <Box args={[0.5, 1.2, 0.5]} position={[0, 0, 0]}>
                   <meshStandardMaterial color="#fbbf24" />
                 </Box>
                 {/* The Arm (Open angle) */}
                 <group position={[0, 0.4, 0]} rotation={[0, 0, Math.PI / 6]}> 
                    <Cylinder args={[0.08, 0.08, laneWidth - 1]} position={[(laneWidth - 1)/2, 0, 0]} rotation={[0, 0, Math.PI/2]}>
                        <meshStandardMaterial color={barrierColor} />
                    </Cylinder>
                 </group>
              </group>
            )}
          </group>
        );
      })}

      {/* Lane Numbers overhead */}
      {Array.from({ length: laneCount }).map((_, i) => (
         <group key={`num-${i}`} position={[-width / 2 + laneWidth * i + laneWidth/2, 4.5, 6.1]}>
             <Box args={[1, 1, 0.1]} >
                <meshStandardMaterial color="white" />
             </Box>
             <Text position={[0, 0, 0.1]} fontSize={0.6} color="black" fontWeight="bold">
                {i + 1}
             </Text>
         </group>
      ))}

    </group>
  );
};

export default Gate;
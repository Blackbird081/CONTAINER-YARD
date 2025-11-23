import React, { useMemo, useState } from 'react';
import { Box, Html } from '@react-three/drei';
import { ZoneData } from '../types';
import Container from './Container';
import * as THREE from 'three';

interface Props {
  data: ZoneData;
  onSelect: (data: ZoneData) => void;
}

const YardBlock: React.FC<Props> = ({ data, onSelect }) => {
  const [hovered, setHovered] = useState(false);

  // Procedurally generate container stacks if this is a container zone
  const containers = useMemo(() => {
    if (!data.type.includes('container')) return [];

    const stacks = [];
    const width = data.size[0];
    const depth = data.size[2];
    
    // ROTATED LOGIC: 
    // Container Length (6m) aligns with X-axis. Width (2.4m) aligns with Z-axis.
    // So Col Spacing (X) is larger, Row Spacing (Z) is smaller.
    const colSpacing = 7; // Length of container (6) + gap
    const rowSpacing = 3; // Width of container (2.4) + gap
    
    const startX = -width / 2 + 3.5;
    const startZ = -depth / 2 + 1.5;
    
    const cols = Math.floor((width - 2) / colSpacing);
    const rows = Math.floor((depth - 2) / rowSpacing);

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        // Randomly decide if a stack exists here (density)
        if (Math.random() > 0.3) {
          const stackHeight = Math.floor(Math.random() * 4) + 1; // 1 to 4 high
          
          for (let h = 0; h < stackHeight; h++) {
            // Determine color based on type or random
            let c = '#3b82f6'; // Default blue
            if (data.type === 'container_export') c = Math.random() > 0.5 ? '#ef4444' : '#f97316'; // Red/Orange
            if (data.type === 'container_import') c = Math.random() > 0.5 ? '#3b82f6' : '#0ea5e9'; // Blues
            if (data.type === 'container_empty') c = '#9ca3af'; // Gray
            
            stacks.push({
              position: [
                startX + i * colSpacing,
                0.5 + h * 2.6, // Stack vertically
                startZ + j * rowSpacing
              ] as [number, number, number],
              color: c
            });
          }
        }
      }
    }
    return stacks;
  }, [data]);

  const isRoad = data.type === 'road';
  const isBuilding = data.type === 'building' || data.type === 'warehouse';

  return (
    <group 
      position={data.position} 
      rotation={[0, data.rotation || 0, 0]}
      onClick={(e) => { e.stopPropagation(); onSelect(data); }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      {/* The Base/Ground of the Block */}
      <Box args={[data.size[0], data.size[1], data.size[2]]} receiveShadow>
        <meshStandardMaterial 
          color={hovered ? '#ffffff' : data.color} 
          emissive={hovered ? '#444' : '#000'}
          transparent
          opacity={isRoad ? 0.9 : 1}
        />
      </Box>
      
      {/* Border Outline for selection */}
      {hovered && (
        <lineSegments position={[0, data.size[1]/2 + 0.1, 0]}>
          <edgesGeometry args={[new THREE.BoxGeometry(data.size[0], 0.1, data.size[2])]} />
          <lineBasicMaterial color="white" linewidth={2} />
        </lineSegments>
      )}

      {/* Hover Label (HTML Tooltip) - Cleaner than 3D Text */}
      {hovered && (
        <Html position={[0, data.size[1] + 5, 0]} center distanceFactor={150} zIndexRange={[100, 0]}>
          <div className="bg-black/80 text-white px-3 py-1 rounded text-sm whitespace-nowrap border border-white/20 shadow-xl backdrop-blur-sm">
            {data.label.split('\n').map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        </Html>
      )}

      {/* Render generated containers if any */}
      {containers.map((c, idx) => (
        <group key={idx} position={[c.position[0], c.position[1] - data.size[1]/2, c.position[2]]}>
             {/* Rotation 90 degrees to show length from gate view (Z view) */}
             <Container position={[0, 0, 0]} color={c.color} rotation={Math.PI / 2} />
        </group>
      ))}

      {/* Simple windows/doors for buildings */}
      {isBuilding && (
         <group>
             {/* Roof */}
             <Box args={[data.size[0] + 1, 0.5, data.size[2] + 1]} position={[0, data.size[1]/2 + 0.25, 0]}>
                <meshStandardMaterial color="#555" />
             </Box>
         </group>
      )}
    </group>
  );
};

export default YardBlock;
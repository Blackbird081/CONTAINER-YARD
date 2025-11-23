import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box } from '@react-three/drei';
import * as THREE from 'three';

interface VehicleProps {
  path: [number, number, number][]; // Array of [x, y, z] coordinates
  speed: number;
  delay?: number;
}

const Vehicle: React.FC<VehicleProps> = ({ path, speed, delay = 0 }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [active, setActive] = useState(false);
  const [currentPointIndex, setCurrentPointIndex] = useState(0);
  
  // Random container color
  const containerColor = React.useMemo(() => {
    const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#6366f1'];
    return colors[Math.floor(Math.random() * colors.length)];
  }, []);

  // Initialize position
  useEffect(() => {
    if (groupRef.current && path.length > 0) {
      groupRef.current.position.set(...path[0]);
    }
  }, [path]);

  useFrame((state, delta) => {
    if (!groupRef.current || path.length < 2) return;

    // Handle initial delay
    if (!active) {
      if (state.clock.elapsedTime > delay) {
        setActive(true);
      }
      return;
    }

    const currentPos = groupRef.current.position;
    const targetPoint = new THREE.Vector3(...path[currentPointIndex]);
    
    // Calculate distance to target
    const distanceToTarget = currentPos.distanceTo(targetPoint);
    
    // Move towards target
    if (distanceToTarget > 0.5) {
      const direction = targetPoint.clone().sub(currentPos).normalize();
      
      // Calculate rotation to face movement direction smoothly
      const targetRotation = Math.atan2(direction.x, direction.z);
      // Smooth rotation lerp
      const currentRotation = groupRef.current.rotation.y;
      let diff = targetRotation - currentRotation;
      // Normalize angle to -PI to PI
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      
      groupRef.current.rotation.y += diff * 10 * delta; 
      
      // Move
      const moveStep = direction.multiplyScalar(speed * delta);
      groupRef.current.position.add(moveStep);
    } else {
      // Reached waypoint, move to next
      const nextIndex = (currentPointIndex + 1) % path.length;
      
      // If we looped back to start (index 0), optionally snap position to prevent drift
      if (nextIndex === 0) {
         groupRef.current.position.set(...path[0]);
      }
      
      setCurrentPointIndex(nextIndex);
    }
  });

  return (
    <group ref={groupRef} visible={active}>
      {/* Truck Cab */}
      <Box args={[2.5, 2.5, 2]} position={[0, 1.25, 3]}>
        <meshStandardMaterial color="#fca5a5" />
      </Box>
      <Box args={[2.3, 1.2, 1]} position={[0, 2, 3.2]}>
         <meshStandardMaterial color="#333" /> {/* Windshieldish */}
      </Box>

      {/* Chassis/Trailer */}
      <Box args={[2.5, 0.5, 8]} position={[0, 0.5, -1]}>
        <meshStandardMaterial color="#333" />
      </Box>

      {/* Wheels */}
      <Box args={[2.7, 0.8, 0.8]} position={[0, 0.4, 3]}>
         <meshStandardMaterial color="black" />
      </Box>
      <Box args={[2.7, 0.8, 0.8]} position={[0, 0.4, -3]}>
         <meshStandardMaterial color="black" />
      </Box>
       <Box args={[2.7, 0.8, 0.8]} position={[0, 0.4, -4.5]}>
         <meshStandardMaterial color="black" />
      </Box>

      {/* Container Payload */}
      <Box args={[2.4, 2.6, 6]} position={[0, 2, -1]}>
        <meshStandardMaterial color={containerColor} roughness={0.5} />
      </Box>
    </group>
  );
};

export default Vehicle;
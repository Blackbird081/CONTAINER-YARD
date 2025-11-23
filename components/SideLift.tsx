import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

interface SideLiftProps {
  path: [number, number, number][];
  speed?: number;
  delay?: number;
}

const SideLift: React.FC<SideLiftProps> = ({ path, speed = 4, delay = 0 }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [active, setActive] = useState(false);
  const [currentPointIndex, setCurrentPointIndex] = useState(0);

  const mainColor = "#f59e0b"; // Amber/Yellowish construction color
  const craneColor = "#333";

  // Initialize position
  useEffect(() => {
    if (groupRef.current && path.length > 0) {
      groupRef.current.position.set(...path[0]);
    }
  }, [path]);

  useFrame((state, delta) => {
    if (!groupRef.current || path.length < 2) return;

    if (!active) {
      if (state.clock.elapsedTime > delay) {
        setActive(true);
      }
      return;
    }

    const currentPos = groupRef.current.position;
    const targetPoint = new THREE.Vector3(...path[currentPointIndex]);
    
    const distanceToTarget = currentPos.distanceTo(targetPoint);
    
    if (distanceToTarget > 0.5) {
      const direction = targetPoint.clone().sub(currentPos).normalize();
      
      const targetRotation = Math.atan2(direction.x, direction.z);
      const currentRotation = groupRef.current.rotation.y;
      let diff = targetRotation - currentRotation;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      groupRef.current.rotation.y += diff * 5 * delta; 
      
      const moveStep = direction.multiplyScalar(speed * delta);
      groupRef.current.position.add(moveStep);
    } else {
      const nextIndex = (currentPointIndex + 1) % path.length;
      if (nextIndex === 0) {
         groupRef.current.position.set(...path[0]);
      }
      setCurrentPointIndex(nextIndex);
    }
  });

  return (
    <group ref={groupRef} visible={active}>
      {/* Truck Cab */}
      <Box args={[2.5, 2.5, 2]} position={[0, 1.25, 3.5]}>
        <meshStandardMaterial color={mainColor} />
      </Box>
      <Box args={[2.3, 1.2, 1]} position={[0, 2, 3.7]}>
         <meshStandardMaterial color="#222" /> 
      </Box>

      {/* Chassis */}
      <Box args={[2.5, 0.5, 9]} position={[0, 0.5, -1]}>
        <meshStandardMaterial color="#333" />
      </Box>

      {/* Side Lift Cranes (Front and Rear of Trailer) */}
      <group position={[1.3, 0, 2]}> {/* Front Crane */}
        <Box args={[0.5, 4, 0.5]} position={[0, 2, 0]}><meshStandardMaterial color={craneColor} /></Box>
        <Box args={[1.5, 0.4, 0.4]} position={[-0.5, 3.8, 0]}><meshStandardMaterial color={craneColor} /></Box>
      </group>
      
      <group position={[1.3, 0, -4]}> {/* Rear Crane */}
        <Box args={[0.5, 4, 0.5]} position={[0, 2, 0]}><meshStandardMaterial color={craneColor} /></Box>
        <Box args={[1.5, 0.4, 0.4]} position={[-0.5, 3.8, 0]}><meshStandardMaterial color={craneColor} /></Box>
      </group>

      {/* Wheels */}
      <Cylinder args={[0.4, 0.4, 2.7]} position={[0, 0.4, 3.5]} rotation={[0, 0, Math.PI/2]}><meshStandardMaterial color="black" /></Cylinder>
      <Cylinder args={[0.4, 0.4, 2.7]} position={[0, 0.4, -3]} rotation={[0, 0, Math.PI/2]}><meshStandardMaterial color="black" /></Cylinder>
      <Cylinder args={[0.4, 0.4, 2.7]} position={[0, 0.4, -4.5]} rotation={[0, 0, Math.PI/2]}><meshStandardMaterial color="black" /></Cylinder>

      {/* Container Payload (Empty or Full) */}
      <Box args={[2.4, 2.6, 6]} position={[0, 2, -1]} rotation={[0, Math.PI/2, 0]}>
        <meshStandardMaterial color="#94a3b8" />
      </Box>
    </group>
  );
};

export default SideLift;
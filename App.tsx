import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import Environment from './components/Environment';
import YardBlock from './components/YardBlock';
import UIOverlay from './components/UIOverlay';
import TrafficSystem from './components/TrafficSystem';
import Water from './components/Water';
import Ship from './components/Ship';
import Gate from './components/Gate';
import { QCCrane, RTGCrane } from './components/Cranes';
import { ZONES } from './constants';
import { ZoneData } from './types';

const App: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<ZoneData | null>(null);

  // Layout Constants derived from constants.ts logic
  // Blocks at +/- 35. 
  const BLOCK_CENTER_LEFT = -35;
  const BLOCK_CENTER_RIGHT = 35;
  const WHARF_Z = -90;

  return (
    <div className="relative w-full h-screen bg-gray-900">
      <Canvas 
        shadows 
        camera={{ position: [0, 120, 250], fov: 45 }} 
        dpr={[1, 2]} 
      >
        <Suspense fallback={null}>
          <Environment />
          <Water />
          
          {/* --- SHIPS (3 Ships as requested) --- */}
          {/* 1. Center Ship */}
          <Ship position={[0, -2.5, -130]} name="EVER GIANT" hullColor="#7f1d1d" />
          
          {/* 2. Left Ship - MOVED CLOSER (Was -240) */}
          <Ship position={[-180, -2.5, -130]} name="MSC ARIANE" hullColor="#1a202c" />
          
          {/* 3. Right Ship - MOVED CLOSER (Was 240) */}
          <Ship position={[180, -2.5, -130]} name="MAERSK HANOI" hullColor="#336699" />


          {/* --- QC CRANES (Ship-to-Shore) --- */}
          {/* Center */}
          <QCCrane position={[-25, 0, WHARF_Z]} /> 
          <QCCrane position={[20, 0, WHARF_Z]} /> 

          {/* Left - Adjusted to match new Ship pos (-180) */}
          <QCCrane position={[-200, 0, WHARF_Z]} />
          <QCCrane position={[-160, 0, WHARF_Z]} />

          {/* Right - Adjusted to match new Ship pos (180) */}
          <QCCrane position={[160, 0, WHARF_Z]} />
          <QCCrane position={[200, 0, WHARF_Z]} />


          {/* --- RTG CRANES (Yard Operations) --- */}
          {/* Updated Request: Add RTG to D, Remove from B */}
          
          {/* Left Column (X = -35) */}
          <RTGCrane position={[BLOCK_CENTER_LEFT, 0, -30]} width={22} /> {/* Block C */}
          {/* Block B RTG Removed as requested */}
          
          {/* Right Column (X = 35) */}
          <RTGCrane position={[BLOCK_CENTER_RIGHT, 0, -30]} width={22} /> {/* Block F */}
          <RTGCrane position={[BLOCK_CENTER_RIGHT, 0, 0]} width={22} />   {/* Block E */}
          <RTGCrane position={[BLOCK_CENTER_RIGHT, 0, 30]} width={22} />  {/* Block D (NEW) */}

          {/* --- NEW 3D GATES --- */}
          {/* IN Gate moved to -105 to match Shift Left */}
          <Gate position={[-105, 0, 95]} type="IN" />
          <Gate position={[115, 0, 95]} type="OUT" />

          <TrafficSystem />
          
          <group>
            {ZONES.map((zone) => (
              <YardBlock 
                key={zone.id} 
                data={zone} 
                onSelect={setSelectedZone} 
              />
            ))}
          </group>
        </Suspense>
      </Canvas>
      
      <Loader />
      <UIOverlay 
        selectedZone={selectedZone} 
        onClose={() => setSelectedZone(null)} 
      />
    </div>
  );
};

export default App;
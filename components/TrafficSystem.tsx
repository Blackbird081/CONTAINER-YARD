import React from 'react';
import Vehicle from './Vehicle';
import ReachStacker from './ReachStacker';
import SideLift from './SideLift';

const TrafficSystem: React.FC = () => {
  // CONFIGURATION:
  // Wharf Road: Z = -90 
  // Main Road Width: 8m (Edge at 4m). Lane Center ~ 2.5m.
  // Blocks Start at X = 15.
  // Service Lane (Loading) at X = 9. (Safe buffer between 4 and 15).
  
  const MAIN_LANE_X = 2.5;
  const SERVICE_LANE_X = 9.0;
  // const BOTTOM_ROAD_Z = 55;
  
  // NEW GATE OUT POSITION
  const GATE_OUT_X = 115;
  const GATE_IN_X = -105;

  // NEW VERTICAL ROADS
  const RIGHT_ROAD_X = 75;
  const LEFT_ROAD_X = -60; // Shifted Left Road

  return (
    <group>
      {/* --- SIDE LIFTS (SPECIAL AREAS) --- */}
      
      {/* 1. Washing Area (Far Left Bottom) - Shifted to -150 */}
      <SideLift 
        speed={4}
        delay={0}
        path={[
          [-135, 0, 35], // Start in washing area
          [-155, 0, 35], // Move deeper
          [-155, 0, 25], // Turn
          [-135, 0, 25],
          [-135, 0, 35]
        ]}
      />

      {/* 2. RF1 Area (Left Bottom) - Shifted to -110 */}
      <SideLift 
        speed={4}
        delay={2}
        path={[
           [-105, 0, 30],
           [-105, 0, 40],
           [-115, 0, 40],
           [-115, 0, 30],
           [-105, 0, 30]
        ]}
      />


      {/* --- REACH STACKERS (BLOCK A & B) --- */}
      {/* Block B (Exports) - Center X: -35, Z: 0 */}
      <ReachStacker 
        speed={6}
        delay={0}
        path={[
           [-25, 0, 0],   // Front of block
           [-25, 0, 8],   // Move along
           [-45, 0, 8],   // Behind block
           [-45, 0, -8],  // Other end
           [-25, 0, -8],  // Front
           [-25, 0, 0]
        ]}
      />
      
      {/* Block A (Empty) - Center X: -35, Z: 30 */}
      <ReachStacker 
        speed={5}
        delay={2}
        path={[
           [-45, 0, 35],   // Behind block
           [-25, 0, 35],   // Front
           [-25, 0, 25],   // Move along
           [-45, 0, 25],   // Back
           [-45, 0, 35]
        ]}
      />

      {/* --- CENTER SHIP OPERATIONS --- */}
      
      {/* 1. Import Flow: Ship -> Block F (Right Side) */}
      <Vehicle 
        speed={12} 
        delay={0}
        path={[
          [20, 0, -90],  // Under Crane Center
          [MAIN_LANE_X, 0, -90], // Main Road Right Lane
          [MAIN_LANE_X, 0, -30], // Drive down to Block F level
          [SERVICE_LANE_X, 0, -30],  // Turn into Service Lane
          [SERVICE_LANE_X, 0, -20],  // Move along loading bay
          [MAIN_LANE_X, 0, -15], // Rejoin Main Road at Cross Road 2
          [MAIN_LANE_X, 0, -90], // Return to Wharf
          [20, 0, -90]
        ]}
      />

      {/* 2. Export Flow: Block B (Left Side) -> Ship */}
      <Vehicle 
        speed={14} 
        delay={3}
        path={[
          [-SERVICE_LANE_X, 0, 0],   // Block B Loading Bay
          [-MAIN_LANE_X, 0, 0],  // Enter Main Road Left Lane
          [-MAIN_LANE_X, 0, -90], // Drive to Wharf
          [-25, 0, -90], // Under Crane
          [-25, 0, -88], // Wait/Maneuver
          [-MAIN_LANE_X, 0, -90], // Return
          [-MAIN_LANE_X, 0, 0],
          [-SERVICE_LANE_X, 0, 0]
        ]}
      />

      {/* --- ADDITIONAL TRAFFIC FOR REALISM --- */}

      {/* 3. New: Import to Block D (Newly RTG equipped) */}
      <Vehicle 
        speed={13} 
        delay={1.5}
        path={[
          [100, 0, -90], // Wharf Right
          [MAIN_LANE_X, 0, -90],
          [MAIN_LANE_X, 0, 30], // Drive to bottom
          [SERVICE_LANE_X, 0, 30], // Into Block D lane
          [SERVICE_LANE_X, 0, 40], // Pick up
          [MAIN_LANE_X, 0, 45],
          [MAIN_LANE_X, 0, -90],
          [100, 0, -90]
        ]}
      />

      {/* 4. New: Gate to CFS (Left Top) */}
      {/* Uses new Connector Road Left (X=-105) */}
      <Vehicle 
        speed={15} 
        delay={7}
        path={[
          [GATE_IN_X, 0, 110], // Outside Gate In
          [GATE_IN_X, 0, 90], // Through Gate
          [GATE_IN_X, 0, 55], // Connector to Bottom Road
          [-60, 0, 55], // Bottom Road Left
          [-MAIN_LANE_X, 0, 55], // Main Road Intersection
          [-MAIN_LANE_X, 0, -60], // Drive North to Block G/CFS
          [-50, 0, -60], // Turn left towards CFS
          [-80, 0, -60], // Arrive CFS
          [-80, 0, -65], 
          [-50, 0, -65], // Return
          [-MAIN_LANE_X, 0, -65],
          [-MAIN_LANE_X, 0, 55],
          [GATE_OUT_X, 0, 55], // Bottom Road Right to New Gate Out
          [GATE_OUT_X, 0, 90], // Connector to Gate Out
          [GATE_OUT_X, 0, 110] // Exit
        ]}
      />

      {/* 5. Traffic Jam/Busy Main Road - Truck 1 */}
      <Vehicle 
        speed={10} 
        delay={5}
        path={[
          [MAIN_LANE_X, 0, -90],
          [MAIN_LANE_X, 0, 55], // Full length run
          [20, 0, 55],
          [MAIN_LANE_X, 0, 55], // U-Turnish
          [MAIN_LANE_X, 0, -90]
        ]}
      />

      {/* 6. Traffic Jam/Busy Main Road - Truck 2 (Opposite) */}
      <Vehicle 
        speed={11} 
        delay={9}
        path={[
          [-MAIN_LANE_X, 0, 55],
          [-MAIN_LANE_X, 0, -90],
          [-20, 0, -90],
          [-MAIN_LANE_X, 0, -90],
          [-MAIN_LANE_X, 0, 55]
        ]}
      />

      {/* --- LEFT SHIP OPERATIONS (MSC ARIANE) --- */}
      {/* Long haul from far left wharf to Center */}
      <Vehicle 
        speed={18} 
        delay={1}
        path={[
          [-180, 0, -90], // Left Ship (Updated position)
          [-MAIN_LANE_X, 0, -90], // Drive along wharf to Center Road
          [-MAIN_LANE_X, 0, 30],  // Drive down to Block A (Bottom)
          [-SERVICE_LANE_X, 0, 30],   // Turn into Block A Bay
          [-SERVICE_LANE_X, 0, 40],
          [-MAIN_LANE_X, 0, 40],
          [-MAIN_LANE_X, 0, -90], // Return
          [-180, 0, -90]
        ]}
      />

      {/* --- RIGHT SHIP OPERATIONS (MAERSK HANOI) --- */}
      {/* From Right Ship to Block E */}
      <Vehicle 
        speed={18} 
        delay={5}
        path={[
          [180, 0, -90], // Right Ship (Updated position)
          [MAIN_LANE_X, 0, -90], // Along Wharf
          [MAIN_LANE_X, 0, 0],   // To Block E level
          [SERVICE_LANE_X, 0, 0],    // Loading Bay
          [MAIN_LANE_X, 0, 10],
          [MAIN_LANE_X, 0, -90],
          [180, 0, -90]
        ]}
      />

      {/* --- GATE TRAFFIC --- */}
      {/* Entering Gate -> Picking up at Block D -> Exit */}
      <Vehicle 
        speed={10} 
        delay={8}
        path={[
          [GATE_IN_X, 0, 110], // Outside Gate IN
          [GATE_IN_X, 0, 80],  // Through Gate
          [GATE_IN_X, 0, 55],  // Connector
          [0, 0, 55],    // Bottom Road
          [MAIN_LANE_X, 0, 55], 
          [MAIN_LANE_X, 0, 30],  // Block D Level
          [SERVICE_LANE_X, 0, 30],   // Pickup
          [MAIN_LANE_X, 0, 40],  // Exit block area
          [0, 0, 55],
          [GATE_OUT_X, 0, 55], // Connector Out
          [GATE_OUT_X, 0, 110]  // Leave Gate Out
        ]}
      />
      
       {/* Internal Transfer: Wharf Left to Wharf Right */}
       <Vehicle 
        speed={20} 
        delay={12}
        path={[
          [-120, 0, -92],
          [120, 0, -92],
          [120, 0, -94], // U-turn lane
          [-120, 0, -94]
        ]}
      />

       {/* --- TRAFFIC ON THE NEW VERTICAL ROADS --- */}
       
       {/* Right Road (X=75) */}
       <Vehicle 
        speed={16} 
        delay={2}
        path={[
          [RIGHT_ROAD_X, 0, -90], // Start at top of new road
          [RIGHT_ROAD_X, 0, 55],  // Drive full length down to RF3/Gate road
          [GATE_OUT_X, 0, 55],    // Turn towards Gate Out
          [GATE_OUT_X, 0, 90],
          [GATE_OUT_X, 0, 110]    // Exit
        ]}
      />

      {/* NEW: Left Inner Road (X=-60) */}
      <Vehicle 
        speed={15} 
        delay={4}
        path={[
          [LEFT_ROAD_X, 0, -90], // Start at Wharf
          [LEFT_ROAD_X, 0, 0],   // Pass Block B
          [LEFT_ROAD_X, 0, 55],  // Reach bottom road
          [0, 0, 55],            // Head to Center
          [MAIN_LANE_X, 0, 55],
          [MAIN_LANE_X, 0, -90], // Loop back via center
          [LEFT_ROAD_X, 0, -90]
        ]}
      />

    </group>
  );
};

export default TrafficSystem;
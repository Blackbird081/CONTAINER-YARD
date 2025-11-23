import React from 'react';
import { ZoneData, TrafficStatus } from '../types';
import { ZONES, COLORS } from '../constants';
import { Info, Box as BoxIcon, Truck, Anchor, X } from 'lucide-react';

interface Props {
  selectedZone: ZoneData | null;
  onClose: () => void;
}

// --- SUB-COMPONENTS to keep render clean ---

const TrafficStatusIndicator: React.FC<{ status: TrafficStatus }> = ({ status }) => {
  const statusConfig = {
    Normal: { text: 'Normal Flow', color: 'text-green-600', pulseColor: 'bg-green-500' },
    Light: { text: 'Light Traffic', color: 'text-sky-600', pulseColor: 'bg-sky-500' },
    Heavy: { text: 'Heavy Traffic', color: 'text-red-600', pulseColor: 'bg-red-500' },
  };
  const config = statusConfig[status];

  return (
    <p className={`font-medium text-sm flex items-center gap-2 ${config.color}`}>
      <span className={`w-2 h-2 rounded-full ${config.pulseColor} animate-pulse`}></span>
      {config.text}
    </p>
  );
};

// --- MAIN COMPONENT ---

const UIOverlay: React.FC<Props> = ({ selectedZone, onClose }) => {
  // Create a dynamic, unique legend from the ZONES constant
  const legendItems = React.useMemo(() => {
    const items = new Map<string, { label: string; color: string }>();
    items.set(COLORS.blockGreen, { label: 'Export/Import Blocks', color: COLORS.blockGreen });
    items.set(COLORS.blockCyan, { label: 'Special Export Block', color: COLORS.blockCyan });
    items.set(COLORS.blockOrange, { label: 'Import Blocks', color: COLORS.blockOrange });
    items.set(COLORS.warehouseGray, { label: 'Warehouses', color: COLORS.warehouseGray });
    items.set(COLORS.road, { label: 'Main Roads', color: COLORS.road });
    items.set(COLORS.rfBlue, { label: 'Reefer/Special Zone', color: COLORS.rfBlue });
    return Array.from(items.values());
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6">
      {/* Header */}
      <div className="pointer-events-auto bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-200 max-w-md">
        <h1 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
          <Anchor className="w-6 h-6" />
          Tân Thuận Container Yard
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Interactive 3D Layout Simulation. Use mouse to rotate, pan, and zoom. Click on blocks for details.
        </p>
      </div>

      {/* Legend */}
      <div className="pointer-events-auto bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-200 self-start mt-4 max-w-xs">
         <h3 className="font-semibold text-gray-800 mb-2">Legend</h3>
         <div className="space-y-2 text-xs">
            {legendItems.map(item => (
              <div key={item.color} className="flex items-center gap-2">
                <span className="w-4 h-4 rounded" style={{ backgroundColor: item.color }}></span>
                <span>{item.label}</span>
              </div>
            ))}
         </div>
      </div>

      {/* Detail Panel */}
      {selectedZone && (
        <div className="absolute right-6 top-6 bottom-6 w-80 pointer-events-auto flex flex-col">
          <div className="bg-white shadow-2xl rounded-xl overflow-hidden border border-gray-200 flex flex-col h-auto max-h-full">
            <div className="bg-blue-600 p-4 text-white flex justify-between items-start">
               <div>
                  <h2 className="text-xl font-bold">{selectedZone.label.replace('\n', ' ')}</h2>
                  <span className="text-xs opacity-80 uppercase tracking-wider">{selectedZone.type.replace('_', ' ')}</span>
               </div>
               <button 
                  onClick={onClose} 
                  className="hover:bg-blue-700 p-1 rounded transition"
                  aria-label="Close"
               >
                  <X size={20} />
               </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <div className="space-y-4">
                 <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <h4 className="text-sm font-semibold text-gray-500 mb-1">Dimensions</h4>
                    <p className="text-gray-800 font-mono text-sm">
                       {selectedZone.size[0]}m x {selectedZone.size[2]}m
                    </p>
                 </div>

                 {selectedZone.details && (
                   <div>
                     <h4 className="text-sm font-semibold text-gray-500 mb-2 flex items-center gap-1">
                        <Info size={14} /> Details
                     </h4>
                     <ul className="space-y-2">
                        {selectedZone.details.map((detail, idx) => (
                           <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5"></span>
                              {detail}
                           </li>
                        ))}
                     </ul>
                   </div>
                 )}

                 {selectedZone.capacity !== undefined && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <h4 className="text-sm font-semibold text-gray-500 mb-2 flex items-center gap-1">
                            <BoxIcon size={14} /> Capacity Status
                        </h4>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${selectedZone.capacity}%` }}></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>Occupied</span>
                            <span>{selectedZone.capacity}%</span>
                        </div>
                    </div>
                 )}
                 
                 {selectedZone.traffic && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                         <h4 className="text-sm font-semibold text-gray-500 mb-2 flex items-center gap-1">
                            <Truck size={14} /> Traffic Status
                        </h4>
                        <TrafficStatusIndicator status={selectedZone.traffic} />
                    </div>
                 )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UIOverlay;

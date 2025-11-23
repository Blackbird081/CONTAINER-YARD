export type ZoneType = 'container_export' | 'container_import' | 'container_empty' | 'warehouse' | 'building' | 'road' | 'gate' | 'special';
export type TrafficStatus = 'Normal' | 'Light' | 'Heavy';

export interface ZoneData {
  id: string;
  label: string;
  description?: string;
  type: ZoneType;
  position: [number, number, number]; // x, y, z
  size: [number, number, number]; // width, height, depth
  color: string;
  rotation?: number; // rotation around Y axis in radians
  details?: string[];
  capacity?: number; // Percentage, e.g., 75 for 75%
  traffic?: TrafficStatus;
}

export interface ContainerProps {
  position: [number, number, number];
  color: string;
}

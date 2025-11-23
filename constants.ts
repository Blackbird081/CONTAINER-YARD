import { ZoneData } from './types';

// Colors based on the provided map image
export const COLORS = {
  road: '#00BFFF', // Cyan blue for roads
  roadDark: '#2d3748', // Asphalt Gray/Dark Blue for main roads realism
  wharf: '#E6B8B7', // Pinkish top area
  blockGreen: '#92D050', // Block A, C, G
  blockCyan: '#00FFFF', // Block B
  blockOrange: '#FFC000', // Block D, E, F, K
  warehouseGray: '#D9D9D9', // Warehouses
  buildingOrange: '#F4B084', // MR, Offices
  grass: '#70AD47', // Green areas (Factory)
  gate: '#FFFF00', // Yellow gates
  rfBlue: '#002060', // Deep blue for RF areas
  text: '#000000',
};

export const ZONES: ZoneData[] = [
  // --- ROADS ---
  // Main Vertical Road (The spine)
  {
    id: 'road-main-vertical',
    label: 'ĐƯỜNG CHUYỂN LINE',
    type: 'road',
    position: [0, 0.05, 0],
    size: [8, 0.1, 160], 
    color: COLORS.roadDark,
    traffic: 'Heavy',
  },
  // NEW: Vertical Road Right (Replaces old Tank position)
  {
    id: 'road-vertical-right',
    label: 'ĐƯỜNG DẪN RF3',
    type: 'road',
    position: [75, 0.05, -17.5], // Runs from Z=-90 to Z=55. Center is -17.5
    size: [8, 0.1, 145], 
    color: COLORS.roadDark,
    traffic: 'Normal',
  },
  // NEW: Vertical Road Left (Connector from Wharf to Internal)
  // Shifted to X = -60 to avoid overlapping with Blocks (Block edge is -55)
  {
    id: 'road-vertical-inner-left',
    label: 'ĐƯỜNG DẪN CÂN 1',
    type: 'road',
    position: [-60, 0.05, -17.5], 
    size: [6, 0.1, 145], 
    color: COLORS.roadDark,
    traffic: 'Normal',
  },

  // Wharf Apron Road (Horizontal Top)
  {
    id: 'road-wharf',
    label: 'ĐƯỜNG CẦU TÀU',
    type: 'road',
    position: [0, 0.05, -90],
    size: [800, 0.1, 15], 
    color: COLORS.roadDark,
    traffic: 'Heavy',
  },
  // Cross Roads (Separating Blocks)
  {
    id: 'road-cross-1',
    label: 'Đường D1',
    type: 'road',
    position: [0, 0.05, -45], // Between G/H and C/F
    size: [100, 0.1, 6],
    color: COLORS.road,
    traffic: 'Light',
  },
  {
    id: 'road-cross-2',
    label: 'Đường D2',
    type: 'road',
    position: [0, 0.05, -15], // Between C/F and B/E
    size: [100, 0.1, 6],
    color: COLORS.road,
    traffic: 'Normal',
  },
  {
    id: 'road-cross-3',
    label: 'Đường D3',
    type: 'road',
    position: [0, 0.05, 15], // Between B/E and A/D
    size: [100, 0.1, 6],
    color: COLORS.road,
    traffic: 'Normal',
  },
  // Bottom Road (Gate access)
  {
    id: 'road-bottom',
    label: 'ĐƯỜNG CỔNG',
    type: 'road',
    position: [0, 0.05, 55], 
    size: [350, 0.1, 8], // Widened to accommodate shifted gates
    color: COLORS.road,
    traffic: 'Heavy',
  },
  
  // --- CONNECTOR ROADS TO GATES ---
  {
    id: 'road-connector-in',
    label: 'ĐƯỜNG VÀO',
    type: 'road',
    position: [-105, 0.05, 75], // Shifted Left to X=-105
    size: [20, 0.1, 45],
    color: COLORS.road,
    traffic: 'Heavy',
  },
  {
    id: 'road-connector-out',
    label: 'ĐƯỜNG RA',
    type: 'road',
    position: [115, 0.05, 75], // Moved to X=115
    size: [20, 0.1, 45],
    color: COLORS.road,
    traffic: 'Normal',
  },

  // --- TOP AREA (WHARF) ---
  {
    id: 'wharf-area',
    label: 'KHU VỰC CẦU TÀU',
    type: 'special',
    position: [0, 0.02, -100], 
    size: [800, 0.1, 30],
    color: COLORS.wharf,
    details: ['3 Tàu hoạt động', 'Khu vực xếp dỡ'],
  },

  // --- LEFT SIDE BLOCKS (Inner Layer) --- 
  // Center at X = -35. Width 40. Left Edge = -55.
  
  // Row 1 (Top)
  {
    id: 'block-g',
    label: 'BLOCK G\nSHIFTING TÀU',
    type: 'container_export',
    position: [-35, 0.5, -65],
    size: [40, 1, 25],
    color: COLORS.blockGreen,
    details: ['Hàng shifting tàu'],
    capacity: 85,
  },
  // Row 2
  {
    id: 'block-c',
    label: 'BLOCK C\nHÀNG XUẤT/NHẬP',
    type: 'container_export',
    position: [-35, 0.5, -30],
    size: [40, 1, 20],
    color: COLORS.blockGreen,
    details: ['Rows: 1-6'],
    capacity: 60,
  },
  // Row 3
  {
    id: 'block-b',
    label: 'BLOCK B\nHÀNG XUẤT',
    type: 'container_export',
    position: [-35, 0.5, 0],
    size: [40, 1, 20],
    color: COLORS.blockCyan,
    details: ['Chuyên hàng xuất'],
    capacity: 75,
  },
  // Row 4 (Bottom)
  {
    id: 'block-a',
    label: 'BLOCK A\nKHU VỰC RỖNG',
    type: 'container_empty',
    position: [-35, 0.5, 30],
    size: [40, 1, 20],
    color: COLORS.blockGreen,
    details: ['Container rỗng'],
    capacity: 20,
  },

  // --- RIGHT SIDE BLOCKS ---
  // Center at X = 35. 

  // Row 1 (Top) - BLOCK H SPLIT
  {
    id: 'block-h-cont',
    label: 'BLOCK H\nCONT',
    type: 'container_import', 
    position: [25, 0.5, -65],
    size: [20, 1, 25], 
    color: COLORS.blockOrange,
    capacity: 90,
  },
  {
    id: 'block-h-warehouse',
    label: 'BLOCK H\nCFS Ô TÔ',
    type: 'warehouse', 
    position: [45, 0.5, -65],
    size: [20, 1, 25], 
    color: COLORS.blockGreen,
  },
  
  // Row 2
  {
    id: 'block-f',
    label: 'BLOCK F\nHÀNG NHẬP',
    type: 'container_import',
    position: [35, 0.5, -30],
    size: [40, 1, 20],
    color: COLORS.blockOrange,
    capacity: 65,
  },
  // Row 3
  {
    id: 'block-e',
    label: 'BLOCK E\nHÀNG NHẬP',
    type: 'container_import',
    position: [35, 0.5, 0],
    size: [40, 1, 20],
    color: COLORS.blockOrange,
    capacity: 70,
  },
  // Row 4 (Bottom)
  {
    id: 'block-d',
    label: 'BLOCK D\nHÀNG NHẬP',
    type: 'container_import',
    position: [35, 0.5, 30],
    size: [40, 1, 20],
    color: COLORS.blockOrange,
    capacity: 80,
  },


  // --- PERIMETER BUILDINGS (LEFT SIDE - SHIFTED) ---
  // Middle Layer: Road at -60. Buildings at -80.
  // Outer Layer: Block K, RF1, Wash at < -100.

  {
    id: 'tram-y-te',
    label: 'TRẠM Y TẾ',
    type: 'building',
    position: [-80, 1, 15], // Shifted from -72
    size: [10, 3, 15],
    color: '#D2B48C',
  },
  {
    id: 'tram-dien-1',
    label: 'TRẠM\nĐIỆN',
    type: 'building',
    position: [-80, 2, 40], // Shifted from -72
    size: [8, 3, 8],
    color: '#ea580c',
  },
  {
    id: 'tram-can-1',
    label: 'CẦN CÂN 01',
    type: 'building',
    position: [-80, 1, -20], // Shifted from -72. Clear of road at -60.
    size: [8, 1, 20],
    color: '#ecfccb',
  },

  // Outer Layer
  {
    id: 'block-k',
    label: 'BLOCK K\nCONT RỖNG',
    type: 'container_empty',
    position: [-105, 0.5, -30], // Shifted from -85
    size: [25, 1, 70],
    color: '#CDC6A5',
    capacity: 30,
  },
  {
    id: 'rf1',
    label: 'KHU VỰC\nRF1',
    type: 'container_empty', 
    position: [-110, 0.2, 35], // Shifted from -90
    size: [30, 0.5, 20],
    color: COLORS.rfBlue,
    details: ['Khu vực cont lạnh/sửa chữa'],
    capacity: 50,
  },
  {
    id: 'rua-cont',
    label: 'KHU VỰC\nRỬA CONT',
    type: 'container_empty', 
    position: [-150, 0.2, 35], // Shifted from -125
    size: [30, 0.5, 20],
    color: '#e2e8f0',
    details: ['Bãi rửa container'],
    capacity: 5,
  },

  // FAR LEFT
  {
    id: 'cfs-area-barge',
    label: 'KHU VỰC CFS\nĐÓNG/RÚT GHE/SALAN',
    type: 'warehouse', 
    position: [-350, -1, -130], // Moved significantly further left (Was -260)
    size: [60, 2, 25],
    color: '#FF4500', 
    rotation: 0,
    details: ['Tiếp nhận Ghe/Salan', 'Khu vực đường thủy'],
  },


  // --- PERIMETER BUILDINGS (BOTTOM CENTER) ---
  {
    id: 'kho-04',
    label: 'KHO 04',
    type: 'warehouse',
    position: [-35, 2, 75], // Below Block A
    size: [45, 6, 25],
    color: '#A8DADC',
  },
  {
    id: 'office-mr',
    label: 'KHU VỰC\nSỬA CHỮA',
    type: 'building',
    position: [0, 2, 75], // Center Bottom
    size: [20, 5, 25],
    color: COLORS.buildingOrange,
  },


  // --- PERIMETER BUILDINGS (RIGHT) ---
  {
    id: 'block-rf2',
    label: 'RF2',
    type: 'special',
    position: [40, 0.2, 50], // Below Block D/E
    size: [50, 0.5, 15],
    color: COLORS.rfBlue,
  },
  {
    id: 'factory',
    label: 'XÍ NGHIỆP MAY\nNHÀ BÈ',
    type: 'building',
    position: [40, 2, 75], // Bottom Right Large
    size: [50, 5, 30],
    color: COLORS.grass,
  },
  {
    id: 'rf3-cfs',
    label: 'KHU VỰC\nRF3/CFS',
    type: 'special',
    position: [80, 1, 75], // Next to Factory
    size: [20, 3, 30],
    color: COLORS.rfBlue,
  },
  
  // Right Axis (X=115)
  {
    id: 'cont-tank',
    label: 'KHU VỰC\nCONT TANK',
    type: 'container_import',
    position: [145, 0.5, -40], 
    size: [20, 1, 30],
    color: COLORS.blockOrange,
    capacity: 45,
  },
  {
    id: 'tram-can-2',
    label: 'CẦN CÂN 02',
    type: 'building',
    position: [115, 1, -40],
    size: [8, 1, 20],
    color: '#ecfccb',
  },
  {
    id: 'vp-hang-nhap',
    label: 'VĂN PHÒNG\nHÀNG NHẬP',
    type: 'building',
    position: [115, 2, -10], 
    size: [12, 4, 20],
    color: COLORS.buildingOrange,
  },
  {
    id: 'tram-dien-2',
    label: 'TRẠM\nĐIỆN',
    type: 'building',
    position: [115, 2, 18], 
    size: [10, 3, 10],
    color: '#ea580c',
  },

  // --- GATES ---
  {
    id: 'gate-in',
    label: 'CỔNG VÀO',
    type: 'road', // Changed to 'gate' for consistency in UI
    position: [-105, 0.05, 95], // Shifted Left to -105
    size: [40, 0.1, 10],
    color: COLORS.road,
    traffic: 'Heavy',
  },
  {
    id: 'gate-out',
    label: 'CỔNG RA',
    type: 'road', // Changed to 'gate'
    position: [115, 0.05, 95], // Right at 115
    size: [40, 0.1, 10],
    color: COLORS.road,
    traffic: 'Normal',
  },
];
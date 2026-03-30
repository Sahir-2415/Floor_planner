/**
 * Preset floor plan layouts
 * Each element uses pixel coordinates based on a 20px grid unit
 * x, y, width, height are all multiples of 20 (snap-to-grid)
 */

const ROOM_COLORS = {
  living: '#1e3a5f',
  bedroom: '#1a3a2e',
  kitchen: '#3a2a1a',
  bathroom: '#1a2a3a',
  dining: '#2a1a3a',
  office: '#1a1a3a',
  store: '#3a1a1a',
  hallway: '#2a2a2a',
  meeting: '#1a3a3a',
  storage: '#2a2a1a',
};

const presets = [
  // ─────────────────────────────────────────────────────────────
  // 1. Studio Apartment
  // ─────────────────────────────────────────────────────────────
  {
    id: 'studio',
    name: 'Studio Apartment',
    description: 'Compact open-plan living with kitchenette and bathroom',
    icon: '🏠',
    area: '400 sq ft',
    rooms: 2,
    layout: {
      gridSize: 20,
      unit: 'ft',
      elements: [
        { id: 'e1', type: 'room', label: 'Living / Bedroom', x: 40, y: 40, width: 300, height: 240, fill: ROOM_COLORS.living, rotation: 0 },
        { id: 'e2', type: 'room', label: 'Kitchenette', x: 340, y: 40, width: 140, height: 120, fill: ROOM_COLORS.kitchen, rotation: 0 },
        { id: 'e3', type: 'room', label: 'Bathroom', x: 340, y: 160, width: 140, height: 120, fill: ROOM_COLORS.bathroom, rotation: 0 },
        { id: 'e4', type: 'furniture', subType: 'bed', label: 'Bed', x: 60, y: 60, width: 100, height: 60, fill: '#2563eb', rotation: 0 },
        { id: 'e5', type: 'furniture', subType: 'sofa', label: 'Sofa', x: 60, y: 180, width: 120, height: 40, fill: '#7c3aed', rotation: 0 },
        { id: 'e6', type: 'furniture', subType: 'table', label: 'Table', x: 220, y: 160, width: 80, height: 60, fill: '#b45309', rotation: 0 },
        { id: 'e7', type: 'door', label: 'Door', x: 180, y: 280, width: 40, height: 10, fill: '#f59e0b', rotation: 0 },
        { id: 'e8', type: 'window', label: 'Window', x: 100, y: 40, width: 60, height: 8, fill: '#06b6d4', rotation: 0 },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 2. 1BHK Apartment
  // ─────────────────────────────────────────────────────────────
  {
    id: '1bhk',
    name: '1 BHK Apartment',
    description: 'One bedroom, living room, kitchen and bathroom',
    icon: '🏡',
    area: '650 sq ft',
    rooms: 4,
    layout: {
      gridSize: 20,
      unit: 'ft',
      elements: [
        { id: 'e1', type: 'room', label: 'Living Room', x: 40, y: 40, width: 220, height: 200, fill: ROOM_COLORS.living, rotation: 0 },
        { id: 'e2', type: 'room', label: 'Bedroom', x: 260, y: 40, width: 200, height: 200, fill: ROOM_COLORS.bedroom, rotation: 0 },
        { id: 'e3', type: 'room', label: 'Kitchen', x: 40, y: 240, width: 160, height: 120, fill: ROOM_COLORS.kitchen, rotation: 0 },
        { id: 'e4', type: 'room', label: 'Bathroom', x: 200, y: 240, width: 120, height: 120, fill: ROOM_COLORS.bathroom, rotation: 0 },
        { id: 'e5', type: 'room', label: 'Hallway', x: 320, y: 240, width: 140, height: 120, fill: ROOM_COLORS.hallway, rotation: 0 },
        { id: 'e6', type: 'furniture', subType: 'sofa', label: 'Sofa', x: 60, y: 180, width: 120, height: 40, fill: '#7c3aed', rotation: 0 },
        { id: 'e7', type: 'furniture', subType: 'bed', label: 'Bed', x: 280, y: 60, width: 100, height: 60, fill: '#2563eb', rotation: 0 },
        { id: 'e8', type: 'furniture', subType: 'table', label: 'Dining Table', x: 80, y: 80, width: 80, height: 60, fill: '#b45309', rotation: 0 },
        { id: 'e9', type: 'door', label: 'Main Door', x: 130, y: 360, width: 40, height: 10, fill: '#f59e0b', rotation: 0 },
        { id: 'e10', type: 'window', label: 'Window', x: 60, y: 40, width: 80, height: 8, fill: '#06b6d4', rotation: 0 },
        { id: 'e11', type: 'window', label: 'Bedroom Window', x: 280, y: 40, width: 80, height: 8, fill: '#06b6d4', rotation: 0 },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 3. 2BHK Apartment
  // ─────────────────────────────────────────────────────────────
  {
    id: '2bhk',
    name: '2 BHK Apartment',
    description: 'Two bedrooms, living, dining, kitchen and two bathrooms',
    icon: '🏘️',
    area: '1000 sq ft',
    rooms: 6,
    layout: {
      gridSize: 20,
      unit: 'ft',
      elements: [
        { id: 'e1', type: 'room', label: 'Living Room', x: 40, y: 40, width: 200, height: 180, fill: ROOM_COLORS.living, rotation: 0 },
        { id: 'e2', type: 'room', label: 'Dining Room', x: 240, y: 40, width: 140, height: 180, fill: ROOM_COLORS.dining, rotation: 0 },
        { id: 'e3', type: 'room', label: 'Kitchen', x: 380, y: 40, width: 160, height: 180, fill: ROOM_COLORS.kitchen, rotation: 0 },
        { id: 'e4', type: 'room', label: 'Master Bedroom', x: 40, y: 220, width: 200, height: 200, fill: ROOM_COLORS.bedroom, rotation: 0 },
        { id: 'e5', type: 'room', label: 'Bedroom 2', x: 240, y: 220, width: 180, height: 200, fill: '#1a3a2e', rotation: 0 },
        { id: 'e6', type: 'room', label: 'Bathroom 1', x: 420, y: 220, width: 120, height: 100, fill: ROOM_COLORS.bathroom, rotation: 0 },
        { id: 'e7', type: 'room', label: 'Bathroom 2', x: 420, y: 320, width: 120, height: 100, fill: ROOM_COLORS.bathroom, rotation: 0 },
        { id: 'e8', type: 'furniture', subType: 'sofa', label: 'Sofa', x: 60, y: 160, width: 140, height: 40, fill: '#7c3aed', rotation: 0 },
        { id: 'e9', type: 'furniture', subType: 'bed', label: 'Master Bed', x: 60, y: 240, width: 120, height: 80, fill: '#2563eb', rotation: 0 },
        { id: 'e10', type: 'furniture', subType: 'bed', label: 'Bed 2', x: 260, y: 240, width: 100, height: 60, fill: '#059669', rotation: 0 },
        { id: 'e11', type: 'furniture', subType: 'table', label: 'Dining Table', x: 260, y: 80, width: 100, height: 60, fill: '#b45309', rotation: 0 },
        { id: 'e12', type: 'door', label: 'Main Door', x: 120, y: 40, width: 40, height: 10, fill: '#f59e0b', rotation: 0 },
        { id: 'e13', type: 'window', label: 'Living Window', x: 60, y: 40, width: 60, height: 8, fill: '#06b6d4', rotation: 0 },
        { id: 'e14', type: 'window', label: 'Master Window', x: 60, y: 220, width: 60, height: 8, fill: '#06b6d4', rotation: 0 },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 4. 3BHK Villa
  // ─────────────────────────────────────────────────────────────
  {
    id: '3bhk',
    name: '3 BHK Villa',
    description: 'Three bedrooms, spacious living, dining, kitchen and utility',
    icon: '🏰',
    area: '1500 sq ft',
    rooms: 8,
    layout: {
      gridSize: 20,
      unit: 'ft',
      elements: [
        { id: 'e1', type: 'room', label: 'Living Room', x: 40, y: 40, width: 240, height: 200, fill: ROOM_COLORS.living, rotation: 0 },
        { id: 'e2', type: 'room', label: 'Dining Room', x: 280, y: 40, width: 160, height: 140, fill: ROOM_COLORS.dining, rotation: 0 },
        { id: 'e3', type: 'room', label: 'Kitchen', x: 440, y: 40, width: 160, height: 200, fill: ROOM_COLORS.kitchen, rotation: 0 },
        { id: 'e4', type: 'room', label: 'Master Bedroom', x: 40, y: 240, width: 220, height: 220, fill: ROOM_COLORS.bedroom, rotation: 0 },
        { id: 'e5', type: 'room', label: 'Bedroom 2', x: 260, y: 240, width: 180, height: 220, fill: '#1a3a2e', rotation: 0 },
        { id: 'e6', type: 'room', label: 'Bedroom 3', x: 440, y: 240, width: 160, height: 220, fill: '#243a2e', rotation: 0 },
        { id: 'e7', type: 'room', label: 'Master Bath', x: 40, y: 460, width: 120, height: 100, fill: ROOM_COLORS.bathroom, rotation: 0 },
        { id: 'e8', type: 'room', label: 'Common Bath', x: 160, y: 460, width: 120, height: 100, fill: ROOM_COLORS.bathroom, rotation: 0 },
        { id: 'e9', type: 'room', label: 'Utility', x: 280, y: 460, width: 100, height: 100, fill: ROOM_COLORS.storage, rotation: 0 },
        { id: 'e10', type: 'furniture', subType: 'sofa', label: 'Sofa', x: 60, y: 180, width: 160, height: 40, fill: '#7c3aed', rotation: 0 },
        { id: 'e11', type: 'furniture', subType: 'bed', label: 'Master Bed', x: 60, y: 260, width: 140, height: 100, fill: '#2563eb', rotation: 0 },
        { id: 'e12', type: 'furniture', subType: 'bed', label: 'Bed 2', x: 280, y: 260, width: 120, height: 80, fill: '#059669', rotation: 0 },
        { id: 'e13', type: 'furniture', subType: 'bed', label: 'Bed 3', x: 460, y: 260, width: 100, height: 80, fill: '#d97706', rotation: 0 },
        { id: 'e14', type: 'furniture', subType: 'table', label: 'Dining Table', x: 300, y: 60, width: 120, height: 80, fill: '#b45309', rotation: 0 },
        { id: 'e15', type: 'door', label: 'Main Door', x: 200, y: 40, width: 60, height: 10, fill: '#f59e0b', rotation: 0 },
        { id: 'e16', type: 'window', label: 'Living Window', x: 80, y: 40, width: 80, height: 8, fill: '#06b6d4', rotation: 0 },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 5. Open Office
  // ─────────────────────────────────────────────────────────────
  {
    id: 'office',
    name: 'Open Office',
    description: 'Modern open workspace with meeting rooms and reception',
    icon: '🏢',
    area: '2000 sq ft',
    rooms: 5,
    layout: {
      gridSize: 20,
      unit: 'ft',
      elements: [
        { id: 'e1', type: 'room', label: 'Open Workspace', x: 40, y: 40, width: 380, height: 280, fill: ROOM_COLORS.office, rotation: 0 },
        { id: 'e2', type: 'room', label: 'Meeting Room 1', x: 420, y: 40, width: 160, height: 140, fill: ROOM_COLORS.meeting, rotation: 0 },
        { id: 'e3', type: 'room', label: 'Meeting Room 2', x: 420, y: 180, width: 160, height: 140, fill: ROOM_COLORS.meeting, rotation: 0 },
        { id: 'e4', type: 'room', label: 'Reception', x: 40, y: 320, width: 200, height: 100, fill: '#2a1a3a', rotation: 0 },
        { id: 'e5', type: 'room', label: 'Break Room', x: 240, y: 320, width: 180, height: 100, fill: ROOM_COLORS.kitchen, rotation: 0 },
        { id: 'e6', type: 'room', label: 'Restroom', x: 420, y: 320, width: 160, height: 100, fill: ROOM_COLORS.bathroom, rotation: 0 },
        { id: 'e7', type: 'furniture', subType: 'table', label: 'Desk 1', x: 80, y: 80, width: 80, height: 40, fill: '#374151', rotation: 0 },
        { id: 'e8', type: 'furniture', subType: 'table', label: 'Desk 2', x: 200, y: 80, width: 80, height: 40, fill: '#374151', rotation: 0 },
        { id: 'e9', type: 'furniture', subType: 'table', label: 'Desk 3', x: 80, y: 160, width: 80, height: 40, fill: '#374151', rotation: 0 },
        { id: 'e10', type: 'furniture', subType: 'table', label: 'Desk 4', x: 200, y: 160, width: 80, height: 40, fill: '#374151', rotation: 0 },
        { id: 'e11', type: 'furniture', subType: 'table', label: 'Conf Table', x: 440, y: 60, width: 120, height: 80, fill: '#b45309', rotation: 0 },
        { id: 'e12', type: 'door', label: 'Main Entrance', x: 120, y: 320, width: 60, height: 10, fill: '#f59e0b', rotation: 0 },
        { id: 'e13', type: 'window', label: 'Front Window', x: 80, y: 40, width: 200, height: 8, fill: '#06b6d4', rotation: 0 },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 6. Retail Store
  // ─────────────────────────────────────────────────────────────
  {
    id: 'retail',
    name: 'Retail Store',
    description: 'Modern retail floor with checkout, backstore and fitting rooms',
    icon: '🛍️',
    area: '1200 sq ft',
    rooms: 4,
    layout: {
      gridSize: 20,
      unit: 'ft',
      elements: [
        { id: 'e1', type: 'room', label: 'Sales Floor', x: 40, y: 40, width: 360, height: 280, fill: ROOM_COLORS.store, rotation: 0 },
        { id: 'e2', type: 'room', label: 'Back Storage', x: 400, y: 40, width: 180, height: 200, fill: ROOM_COLORS.storage, rotation: 0 },
        { id: 'e3', type: 'room', label: 'Fitting Room 1', x: 400, y: 240, width: 90, height: 80, fill: '#2a1a3a', rotation: 0 },
        { id: 'e4', type: 'room', label: 'Fitting Room 2', x: 490, y: 240, width: 90, height: 80, fill: '#2a1a3a', rotation: 0 },
        { id: 'e5', type: 'room', label: 'Checkout Area', x: 40, y: 320, width: 360, height: 80, fill: '#1a2a1a', rotation: 0 },
        { id: 'e6', type: 'furniture', subType: 'table', label: 'Display 1', x: 80, y: 80, width: 100, height: 60, fill: '#374151', rotation: 0 },
        { id: 'e7', type: 'furniture', subType: 'table', label: 'Display 2', x: 220, y: 80, width: 100, height: 60, fill: '#374151', rotation: 0 },
        { id: 'e8', type: 'furniture', subType: 'table', label: 'Display 3', x: 80, y: 200, width: 100, height: 60, fill: '#374151', rotation: 0 },
        { id: 'e9', type: 'furniture', subType: 'table', label: 'Checkout Counter', x: 60, y: 340, width: 180, height: 40, fill: '#b45309', rotation: 0 },
        { id: 'e10', type: 'door', label: 'Main Entrance', x: 200, y: 40, width: 80, height: 10, fill: '#f59e0b', rotation: 0 },
        { id: 'e11', type: 'door', label: 'Staff Door', x: 400, y: 120, width: 40, height: 10, fill: '#f59e0b', rotation: 0 },
        { id: 'e12', type: 'window', label: 'Store Front', x: 80, y: 40, width: 100, height: 8, fill: '#06b6d4', rotation: 0 },
        { id: 'e13', type: 'window', label: 'Store Front 2', x: 240, y: 40, width: 100, height: 8, fill: '#06b6d4', rotation: 0 },
      ],
    },
  },
];

export default presets;

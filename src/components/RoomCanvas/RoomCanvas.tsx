import { useState, type RefObject } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { useRoomStore } from '../../store/useRoomStore';
import FurnitureItem from '../FurnitureItem/FurnitureItem';
import Sidebar from '../Sidebar/Sidebar';
import { Sofa } from 'lucide-react';
import type { FurnitureType } from '../../types/furniture';

interface RoomCanvasProps {
  canvasRef: RefObject<HTMLDivElement>;
}

const ROOM_LABELS: Record<string, string> = {
  bedroom: 'Bedroom',
  'living-room': 'Living Room',
  office: 'Office',
};

const ROOM_BG: Record<string, string> = {
  bedroom: '#fdf6ee',
  'living-room': '#f5f0e8',
  office: '#f0f4f8',
};

export default function RoomCanvas({ canvasRef }: RoomCanvasProps) {
  const activeDesign = useRoomStore((s) => s.designs.find((d) => d.id === s.activeDesignId));
  const selectFurniture = useRoomStore((s) => s.selectFurniture);
  const addFurniture = useRoomStore((s) => s.addFurniture);
  const { setNodeRef, isOver } = useDroppable({ id: 'room-canvas' });

  const [sheetOpen, setSheetOpen] = useState(false);

  const setRefs = (node: HTMLDivElement | null) => {
    setNodeRef(node);
    canvasRef.current = node;
  };

  const handleMobilePick = (type: string) => {
    if (!activeDesign) return;
    addFurniture(type as FurnitureType, activeDesign.width / 2, activeDesign.height / 2);
  };

  if (!activeDesign) return null;

  const roomBg = ROOM_BG[activeDesign.roomType] ?? '#fdf6ee';

  return (
    <div className="canvas-wrapper">
      <p className="room-dimensions-label">
        {activeDesign.width} × {activeDesign.height} px
      </p>
      <p className="room-scale-label">1 grid square = 10 cm</p>

      <div
        ref={setRefs}
        onClick={() => selectFurniture(null)}
        style={{ width: activeDesign.width, height: activeDesign.height, backgroundColor: roomBg }}
        className={`room-box ${isOver ? 'room-box-over' : ''}`}
      >
        <div className="room-type-badge">
          {ROOM_LABELS[activeDesign.roomType] ?? activeDesign.roomType}
        </div>

        <svg className="compass" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <circle cx="18" cy="18" r="16" stroke="#3d3530" strokeWidth="1.5"/>
          <polygon points="18,5 20.5,18 18,16.5 15.5,18" fill="#3d3530"/>
          <polygon points="18,31 20.5,18 18,19.5 15.5,18" fill="#c8b8a2"/>
          <polygon points="5,18 18,15.5 16.5,18 18,20.5" fill="#c8b8a2"/>
          <polygon points="31,18 18,15.5 19.5,18 18,20.5" fill="#c8b8a2"/>
          <text x="15.5" y="11" fontSize="5" fill="#3d3530" fontWeight="700">N</text>
        </svg>

        {activeDesign.furniture.length === 0 && (
          <div className="room-empty-hint">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect x="4" y="4" width="24" height="24" rx="4" stroke="#c8b8a2" strokeWidth="1.5" strokeDasharray="4 3"/>
              <path d="M16 10v12M10 16h12" stroke="#c8b8a2" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>Drag furniture here</span>
            <span style={{ fontSize: 10, color: '#d4c4b0' }}>or tap + Add Furniture below</span>
          </div>
        )}

        {activeDesign.furniture.map((item) => (
          <FurnitureItem key={item.id} item={item} />
        ))}
      </div>

      {/* Mobile-only floating action button — shown/hidden purely via CSS media query */}
      <button className="mobile-fab" onClick={() => setSheetOpen(true)}>
        <Sofa size={16} /> Add Furniture
      </button>

      {/* Mobile-only bottom sheet */}
      <Sidebar
        isMobile={true}
        mobileOpen={sheetOpen}
        onMobileClose={() => setSheetOpen(false)}
        onMobilePick={handleMobilePick}
      />
    </div>
  );
}

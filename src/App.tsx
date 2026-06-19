import { useRef } from 'react';
import { DndContext, PointerSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import Toolbar from './components/Toolbar/Toolbar';
import Sidebar from './components/Sidebar/Sidebar';
import RoomCanvas from './components/RoomCanvas/RoomCanvas';
import { useRoomStore } from './store/useRoomStore';
import type { FurnitureType } from './types/furniture';

export default function App() {
  const canvasRef = useRef<HTMLDivElement>(null);

  const designs = useRoomStore((s) => s.designs);
  const activeDesignId = useRoomStore((s) => s.activeDesignId);
  const addFurniture = useRoomStore((s) => s.addFurniture);
  const moveFurniture = useRoomStore((s) => s.moveFurniture);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 6 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over, delta } = event;
    if (!over || over.id !== 'room-canvas' || !canvasRef.current) return;

    const canvasRect = canvasRef.current.getBoundingClientRect();

    if (active.data.current?.fromCatalog) {
      const activatorEvent = event.activatorEvent as MouseEvent | TouchEvent;
      const startX = 'touches' in activatorEvent
        ? activatorEvent.touches[0]?.clientX ?? (activatorEvent as TouchEvent).changedTouches[0].clientX
        : (activatorEvent as MouseEvent).clientX;
      const startY = 'touches' in activatorEvent
        ? activatorEvent.touches[0]?.clientY ?? (activatorEvent as TouchEvent).changedTouches[0].clientY
        : (activatorEvent as MouseEvent).clientY;

      const dropX = startX + delta.x - canvasRect.left;
      const dropY = startY + delta.y - canvasRect.top;

      addFurniture(active.data.current.furnitureType as FurnitureType, dropX, dropY);
    } else {
      const activeDesign = designs.find((d) => d.id === activeDesignId);
      const current = activeDesign?.furniture.find((f) => f.id === active.id);
      if (!current) return;
      moveFurniture(active.id as string, current.x + delta.x, current.y + delta.y);
    }
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh', overflow: 'hidden' }}>
        <Toolbar />
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' }}>
          <Sidebar />
          <RoomCanvas canvasRef={canvasRef} />
        </div>
      </div>
    </DndContext>
  );
}
import type { CSSProperties } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { furnitureCatalog } from '../../data/furnitureData';
import { CSS } from '@dnd-kit/utilities';
import { Minus, Plus, RotateCcw, RotateCw, Trash2 } from 'lucide-react';
import type { FurnitureInstance } from '../../types/furniture';
import { useRoomStore } from '../../store/useRoomStore';

interface FurnitureItemProps {
  item: FurnitureInstance;
}

// A single piece of furniture placed inside the room canvas.
// It is draggable (to move it around) and, when selected, shows a small
// floating toolbar with resize / rotate / delete controls.
export default function FurnitureItem({ item }: FurnitureItemProps) {
  const selectedId = useRoomStore((s) => s.selectedFurnitureId);
  const selectFurniture = useRoomStore((s) => s.selectFurniture);
  const resizeFurniture = useRoomStore((s) => s.resizeFurniture);
  const rotateFurniture = useRoomStore((s) => s.rotateFurniture);
  const removeFurniture = useRoomStore((s) => s.removeFurniture);

  const isSelected = selectedId === item.id;
  const catalogItem = furnitureCatalog.find((f) => f.type === item.type);
const Icon = catalogItem?.icon;

  // `id` must match what we read in App.tsx's onDragEnd handler.
  // data.fromCatalog = false tells us this is an existing item being moved,
  // not a brand-new one coming from the sidebar.
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id,
    data: { fromCatalog: false },
  });

  const wrapperStyle: CSSProperties = {
    position: 'absolute',
    left: item.x,
    top: item.y,
    width: item.width,
    height: item.height,
    transform: CSS.Translate.toString(transform), // live drag preview offset
    zIndex: isDragging || isSelected ? 20 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={wrapperStyle}
      onClick={(e) => {
        e.stopPropagation(); // don't let the canvas's onClick deselect immediately
        selectFurniture(item.id);
      }}
      {...listeners}
      {...attributes}
      className="cursor-grab touch-none select-none"
    >
      {/* The visual box. Rotation is applied only here (not on the wrapper)
          so the floating toolbar below always stays upright. */}
      <div
  className={`flex h-full w-full flex-col items-center justify-center rounded-lg border-2 text-xs font-medium text-gray-700 shadow-sm transition-shadow ${
    isSelected ? 'border-indigo-500 shadow-md' : 'border-white/70'
  }`}
  style={{ backgroundColor: item.color, transform: `rotate(${item.rotation}deg)` }}
>
  {Icon && <Icon size={22} className="mb-1 text-gray-600" />}
  {item.label}
</div>

      {/* Floating control panel — only shown for the selected item */}
      {isSelected && (
        <div
          className="absolute -top-12 left-0 flex w-max items-center gap-0.5 rounded-lg bg-white p-1 shadow-lg ring-1 ring-gray-200"
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()} // prevent triggering a drag from these buttons
        >
          <button
            title="Decrease width"
            onClick={() => resizeFurniture(item.id, -10, 0)}
            className="rounded p-1 hover:bg-gray-100"
          >
            <Minus size={14} />
          </button>
          <span className="px-0.5 text-[10px] text-gray-400">W</span>
          <button
            title="Increase width"
            onClick={() => resizeFurniture(item.id, 10, 0)}
            className="rounded p-1 hover:bg-gray-100"
          >
            <Plus size={14} />
          </button>

          <div className="mx-1 h-4 w-px bg-gray-200" />

          <button
            title="Decrease height"
            onClick={() => resizeFurniture(item.id, 0, -10)}
            className="rounded p-1 hover:bg-gray-100"
          >
            <Minus size={14} />
          </button>
          <span className="px-0.5 text-[10px] text-gray-400">H</span>
          <button
            title="Increase height"
            onClick={() => resizeFurniture(item.id, 0, 10)}
            className="rounded p-1 hover:bg-gray-100"
          >
            <Plus size={14} />
          </button>

          <div className="mx-1 h-4 w-px bg-gray-200" />

          <button
            title="Rotate left 90°"
            onClick={() => rotateFurniture(item.id, 'left')}
            className="rounded p-1 hover:bg-gray-100"
          >
            <RotateCcw size={14} />
          </button>
          <button
            title="Rotate right 90°"
            onClick={() => rotateFurniture(item.id, 'right')}
            className="rounded p-1 hover:bg-gray-100"
          >
            <RotateCw size={14} />
          </button>

          <div className="mx-1 h-4 w-px bg-gray-200" />

          <button
            title="Delete"
            onClick={() => removeFurniture(item.id)}
            className="rounded p-1 text-red-500 hover:bg-red-50"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

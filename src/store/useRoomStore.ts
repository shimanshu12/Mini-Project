import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { RoomDesign, RoomType } from '../types/room';
import type { FurnitureInstance, FurnitureType } from '../types/furniture';
import { furnitureCatalog } from '../data/furnitureData';

// Small helper to generate unique-enough ids without extra dependencies
const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

// Every fresh app load (or "New Layout" click) starts from this shape
const createBlankDesign = (name: string, roomType: RoomType): RoomDesign => ({
  id: createId(),
  name,
  roomType,
  width: 800,
  height: 500,
  furniture: [],
});

const defaultDesign = createBlankDesign('My Bedroom', 'bedroom');

interface RoomState {
  designs: RoomDesign[];
  activeDesignId: string;
  selectedFurnitureId: string | null;

  // ---- Layout (design) management ----
  addDesign: (name: string, roomType: RoomType) => void;
  switchDesign: (id: string) => void;
  deleteDesign: (id: string) => void;

  // ---- Room customization ----
  setRoomType: (roomType: RoomType) => void;
  setRoomSize: (width: number, height: number) => void;

  // ---- Furniture management ----
  addFurniture: (type: FurnitureType, dropX: number, dropY: number) => void;
  moveFurniture: (id: string, x: number, y: number) => void;
  resizeFurniture: (id: string, deltaWidth: number, deltaHeight: number) => void;
  rotateFurniture: (id: string, direction: 'left' | 'right') => void;
  removeFurniture: (id: string) => void;
  resetLayout: () => void;
  selectFurniture: (id: string | null) => void;
}

export const useRoomStore = create<RoomState>()(
  persist(
    (set, get) => ({
      designs: [defaultDesign],
      activeDesignId: defaultDesign.id,
      selectedFurnitureId: null,

      addDesign: (name, roomType) => {
        const newDesign = createBlankDesign(name, roomType);
        set((state) => ({
          designs: [...state.designs, newDesign],
          activeDesignId: newDesign.id,
          selectedFurnitureId: null,
        }));
      },

      switchDesign: (id) => set({ activeDesignId: id, selectedFurnitureId: null }),

      deleteDesign: (id) => {
        const { designs, activeDesignId } = get();
        if (designs.length <= 1) return; // always keep at least one layout around
        const remaining = designs.filter((d) => d.id !== id);
        const nextActive = activeDesignId === id ? remaining[0].id : activeDesignId;
        set({ designs: remaining, activeDesignId: nextActive, selectedFurnitureId: null });
      },

      setRoomType: (roomType) => {
        set((state) => ({
          designs: state.designs.map((d) =>
            d.id === state.activeDesignId ? { ...d, roomType } : d
          ),
        }));
      },

      setRoomSize: (width, height) => {
        set((state) => ({
          designs: state.designs.map((d) =>
            d.id === state.activeDesignId
              ? { ...d, width: Math.max(200, width), height: Math.max(200, height) }
              : d
          ),
        }));
      },

      addFurniture: (type, dropX, dropY) => {
        const template = furnitureCatalog.find((f) => f.type === type);
        if (!template) return;

        const newItem: FurnitureInstance = {
          id: createId(),
          type,
          label: template.label,
          color: template.color,
          // Center the new piece of furniture on the drop point
          x: Math.max(0, Math.round(dropX - template.defaultWidth / 2)),
          y: Math.max(0, Math.round(dropY - template.defaultHeight / 2)),
          width: template.defaultWidth,
          height: template.defaultHeight,
          rotation: 0,
        };

        set((state) => ({
          designs: state.designs.map((d) =>
            d.id === state.activeDesignId ? { ...d, furniture: [...d.furniture, newItem] } : d
          ),
          selectedFurnitureId: newItem.id,
        }));
      },

      moveFurniture: (id, x, y) => {
        set((state) => ({
          designs: state.designs.map((d) =>
            d.id === state.activeDesignId
              ? {
                  ...d,
                  furniture: d.furniture.map((f) =>
                    f.id === id
                      ? { ...f, x: Math.max(0, Math.round(x)), y: Math.max(0, Math.round(y)) }
                      : f
                  ),
                }
              : d
          ),
        }));
      },

      resizeFurniture: (id, deltaWidth, deltaHeight) => {
        set((state) => ({
          designs: state.designs.map((d) =>
            d.id === state.activeDesignId
              ? {
                  ...d,
                  furniture: d.furniture.map((f) =>
                    f.id === id
                      ? {
                          ...f,
                          width: Math.min(400, Math.max(30, f.width + deltaWidth)),
                          height: Math.min(400, Math.max(30, f.height + deltaHeight)),
                        }
                      : f
                  ),
                }
              : d
          ),
        }));
      },

      rotateFurniture: (id, direction) => {
        set((state) => ({
          designs: state.designs.map((d) =>
            d.id === state.activeDesignId
              ? {
                  ...d,
                  furniture: d.furniture.map((f) =>
                    f.id === id
                      ? {
                          ...f,
                          rotation:
                            direction === 'left' ? (f.rotation + 270) % 360 : (f.rotation + 90) % 360,
                        }
                      : f
                  ),
                }
              : d
          ),
        }));
      },

      removeFurniture: (id) => {
        set((state) => ({
          designs: state.designs.map((d) =>
            d.id === state.activeDesignId
              ? { ...d, furniture: d.furniture.filter((f) => f.id !== id) }
              : d
          ),
          selectedFurnitureId: state.selectedFurnitureId === id ? null : state.selectedFurnitureId,
        }));
      },

      resetLayout: () => {
        set((state) => ({
          designs: state.designs.map((d) =>
            d.id === state.activeDesignId ? { ...d, furniture: [] } : d
          ),
          selectedFurnitureId: null,
        }));
      },

      selectFurniture: (id) => set({ selectedFurnitureId: id }),
    }),
    {
      name: 'home-interior-planner-storage', // Local Storage key
    }
  )
);

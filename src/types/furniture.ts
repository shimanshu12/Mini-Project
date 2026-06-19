import type { LucideIcon } from 'lucide-react';

// The five furniture kinds supported by the catalog
export type FurnitureType = 'bed' | 'sofa' | 'chair' | 'table' | 'desk' | 'wardrobe' | 'tv' | 'plant';

/**
 * A catalog entry shown in the Sidebar.
 * This is just a "template" — dragging it onto the room creates a FurnitureInstance.
 */
export interface FurnitureCatalogItem {
  type: FurnitureType;
  label: string;
  icon: LucideIcon;
  defaultWidth: number;
  defaultHeight: number;
  color: string;
}

/**
 * An actual piece of furniture placed inside a room.
 * x/y/width/height are all measured in pixels on the room canvas.
 */
export interface FurnitureInstance {
  id: string;
  type: FurnitureType;
  label: string;
  color: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number; // one of 0, 90, 180, 270 degrees
}

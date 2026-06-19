import { Bed, Sofa, Armchair, Table2, Laptop, Square, Tv, Leaf } from 'lucide-react';
import type { FurnitureCatalogItem } from '../types/furniture';

/**
 * The static list of furniture "templates" shown in the Sidebar.
 * Dragging one of these onto the room canvas creates a new
 * FurnitureInstance based on these defaults.
 */
export const furnitureCatalog: FurnitureCatalogItem[] = [
  {
    type: 'bed',
    label: 'Bed',
    icon: Bed,
    defaultWidth: 120,
    defaultHeight: 180,
    color: '#c7d2fe', // light indigo
  },
  {
    type: 'sofa',
    label: 'Sofa',
    icon: Sofa,
    defaultWidth: 160,
    defaultHeight: 70,
    color: '#bbf7d0', // light green
  },
  {
    type: 'chair',
    label: 'Chair',
    icon: Armchair,
    defaultWidth: 50,
    defaultHeight: 50,
    color: '#fde68a', // light amber
  },
  {
    type: 'table',
    label: 'Table',
    icon: Table2,
    defaultWidth: 90,
    defaultHeight: 90,
    color: '#fbcfe8', // light pink
  },
  {
    type: 'desk',
    label: 'Desk',
    icon: Laptop,
    defaultWidth: 120,
    defaultHeight: 60,
    color: '#a5f3fc',
  },
  {
    type: 'wardrobe',
    label: 'Wardrobe',
    icon: Square,
    defaultWidth: 100,
    defaultHeight: 50,
    color: '#e9d5ff',
  },
  {
    type: 'tv',
    label: 'TV',
    icon: Tv,
    defaultWidth: 100,
    defaultHeight: 30,
    color: '#cbd5e1',
  },
  {
    type: 'plant',
    label: 'Plant',
    icon: Leaf,
    defaultWidth: 40,
    defaultHeight: 40,
    color: '#bbf7d0',
  },
];
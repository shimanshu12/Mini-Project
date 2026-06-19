import type { FurnitureInstance } from './furniture';

// The three room types the user can choose from
export type RoomType = 'bedroom' | 'living-room' | 'office';

/**
 * A single saved layout/design. Multiple designs can exist at once,
 * and the user can switch between them (all persisted to Local Storage).
 */
export interface RoomDesign {
  id: string;
  name: string;
  roomType: RoomType;
  width: number; // room width in pixels
  height: number; // room height in pixels
  furniture: FurnitureInstance[];
}

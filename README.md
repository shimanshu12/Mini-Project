# Home Interior Layout Planner

A simple, clean room-layout planner built with React, TypeScript, Tailwind CSS, DnD Kit, and Zustand.

## Features

- Create Bedroom / Living Room / Office layouts
- Drag furniture (Bed, Sofa, Chair, Table, Desk) from the sidebar onto the room
- Move furniture around inside the room
- Resize furniture width/height with +/- buttons
- Rotate furniture 90° left/right
- Set custom room width & height, shown on the canvas
- Search the furniture catalog by name
- Save multiple layouts and switch between them (persisted to Local Storage)
- Reset a layout to clear all furniture

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    Sidebar/        -> Furniture catalog with search
    RoomCanvas/      -> The droppable room area
    FurnitureItem/   -> A single draggable/resizable/rotatable furniture piece
    Toolbar/         -> Header: layout switcher, room settings, reset
  store/
    useRoomStore.ts  -> Zustand store (all app state + Local Storage persistence)
  data/
    furnitureData.ts -> Static furniture catalog (icons, default sizes, colors)
  types/
    furniture.ts     -> FurnitureType, FurnitureCatalogItem, FurnitureInstance
    room.ts           -> RoomType, RoomDesign
  App.tsx            -> DndContext + app layout
  main.tsx           -> React entry point
```

## How it works

- **Dragging from the sidebar**: each catalog card is a DnD Kit draggable
  with `data: { fromCatalog: true, furnitureType }`. The room canvas is a
  DnD Kit droppable with id `"room-canvas"`.
- **Dropping**: `App.tsx`'s `onDragEnd` checks `active.data.current.fromCatalog`.
  If true, it computes the drop position relative to the canvas and calls
  `addFurniture()`. If false, it's an existing item being moved, so it calls
  `moveFurniture()` with the new x/y.
- **Resize/Rotate/Delete**: each placed `FurnitureItem` shows a small floating
  toolbar when selected, calling the matching store actions.
- **Persistence**: the Zustand store uses the `persist` middleware, so every
  design and its furniture is automatically saved to `localStorage` under the
  key `home-interior-planner-storage`.

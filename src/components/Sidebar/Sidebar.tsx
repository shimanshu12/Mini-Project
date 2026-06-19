import { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Search, X } from 'lucide-react';
import { furnitureCatalog } from '../../data/furnitureData';
import type { FurnitureCatalogItem } from '../../types/furniture';

function CatalogDraggable({ item, onPick }: { item: FurnitureCatalogItem; onPick?: () => void }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `catalog-${item.type}`,
    data: { fromCatalog: true, furnitureType: item.type },
  });
  const Icon = item.icon;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="catalog-card"
      style={{ opacity: isDragging ? 0.4 : 1 }}
    >
      <div className="catalog-icon-wrap" style={{ backgroundColor: item.color }}>
        <Icon size={16} color="#3d3530" />
      </div>
      <span style={{ fontSize: 13, fontWeight: 500, color: '#3d3530', flex: 1 }}>{item.label}</span>
      {onPick && (
        <button
          onPointerDown={(e) => { e.stopPropagation(); }}
          onClick={(e) => { e.stopPropagation(); onPick(); }}
          style={{
            background: '#a89070', color: '#fff', border: 'none',
            borderRadius: 6, padding: '4px 8px', fontSize: 11,
            fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
          }}
        >
          + Add
        </button>
      )}
    </div>
  );
}

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  onMobilePick?: (type: string) => void;
  isMobile?: boolean;
}

export default function Sidebar({ mobileOpen, onMobileClose, onMobilePick, isMobile }: SidebarProps) {
  const [query, setQuery] = useState('');

  const filtered = furnitureCatalog.filter((f) =>
    f.label.toLowerCase().includes(query.toLowerCase())
  );

  const content = (
    <>
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <Search size={13} style={{ position: 'absolute', left: 10, top: 9, color: '#b0a090' }} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="search-input"
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <CatalogDraggable
              key={item.type}
              item={item}
              onPick={isMobile && onMobilePick ? () => { onMobilePick(item.type); onMobileClose?.(); } : undefined}
            />
          ))
        ) : (
          <p style={{ fontSize: 12, color: '#b0a090', textAlign: 'center', marginTop: 12 }}>No items found.</p>
        )}
      </div>

      {!isMobile && (
        <div style={{ marginTop: 'auto', background: '#f0e8dc', borderRadius: 10, padding: '10px 12px' }}>
          <p style={{ fontSize: 11, color: '#8a7258', lineHeight: 1.6, margin: 0 }}>
            💡 Drag items onto the room. Tap a placed item to resize, rotate, or remove it.
          </p>
        </div>
      )}
    </>
  );

  // ── Mobile: bottom sheet ──
  if (isMobile) {
    if (!mobileOpen) return null;
    return (
      <>
        <div className="sidebar-overlay" onClick={onMobileClose} />
        <div className="sidebar-sheet">
          <div className="sheet-handle" />
          <div className="sheet-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 3, height: 16, background: '#a89070', borderRadius: 2 }} />
              <span className="sidebar-heading">Add Furniture</span>
            </div>
            <button onClick={onMobileClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#a89070', padding: 4 }}>
              <X size={18} />
            </button>
          </div>
          <div className="sheet-scroll" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {content}
          </div>
        </div>
      </>
    );
  }

  // ── Desktop: left sidebar ──
  return (
    <aside className="sidebar-desktop">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
        <div style={{ width: 3, height: 16, background: '#a89070', borderRadius: 2 }} />
        <span className="sidebar-heading">Furniture</span>
      </div>
      {content}
    </aside>
  );
}

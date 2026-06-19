import { useState } from 'react';
import { Plus, RotateCcw, Trash2, Settings } from 'lucide-react';
import { useRoomStore } from '../../store/useRoomStore';
import type { RoomType } from '../../types/room';

const ROOM_TYPES: { value: RoomType; label: string }[] = [
  { value: 'bedroom', label: 'Bedroom' },
  { value: 'living-room', label: 'Living Room' },
  { value: 'office', label: 'Office' },
];

export default function Toolbar() {
  const designs = useRoomStore((s) => s.designs);
  const activeDesignId = useRoomStore((s) => s.activeDesignId);
  const activeDesign = designs.find((d) => d.id === activeDesignId);

  const switchDesign = useRoomStore((s) => s.switchDesign);
  const addDesign = useRoomStore((s) => s.addDesign);
  const deleteDesign = useRoomStore((s) => s.deleteDesign);
  const setRoomType = useRoomStore((s) => s.setRoomType);
  const setRoomSize = useRoomStore((s) => s.setRoomSize);
  const resetLayout = useRoomStore((s) => s.resetLayout);

  const [showNewForm, setShowNewForm] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState<RoomType>('bedroom');

  if (!activeDesign) return null;

  const handleCreate = () => {
    addDesign(newName.trim() || 'Untitled Layout', newType);
    setNewName('');
    setNewType('bedroom');
    setShowNewForm(false);
  };

  return (
    <header className="toolbar">
      <div className="toolbar-row">
        <span className="brand-title" style={{ fontSize: 15, whiteSpace: 'nowrap' }}>
          🏠 Interior
        </span>

        <select
          value={activeDesignId}
          onChange={(e) => switchDesign(e.target.value)}
          className="toolbar-select"
        >
          {designs.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        <button
          onClick={() => { setShowNewForm((v) => !v); setShowSettings(false); }}
          className="toolbar-btn"
        >
          <Plus size={13} /> New
        </button>

        {designs.length > 1 && (
          <button
            onClick={() => deleteDesign(activeDesignId)}
            className="toolbar-icon-btn"
            style={{ color: '#f87171' }}
          >
            <Trash2 size={14} />
          </button>
        )}

        <div className="toolbar-divider" />

        <select
          value={activeDesign.roomType}
          onChange={(e) => setRoomType(e.target.value as RoomType)}
          className="toolbar-select"
        >
          {ROOM_TYPES.map((rt) => (
            <option key={rt.value} value={rt.value}>{rt.label}</option>
          ))}
        </select>

        <div className="size-controls">
          <span className="toolbar-label">W</span>
          <input
            type="number" min={200} max={1200} step={20}
            value={activeDesign.width}
            onChange={(e) => setRoomSize(Number(e.target.value), activeDesign.height)}
            className="toolbar-input"
          />
          <span className="toolbar-label">H</span>
          <input
            type="number" min={200} max={1200} step={20}
            value={activeDesign.height}
            onChange={(e) => setRoomSize(activeDesign.width, Number(e.target.value))}
            className="toolbar-input"
          />
        </div>

        <button onClick={resetLayout} className="toolbar-reset-btn">
          <RotateCcw size={12} /> Reset
        </button>

        <button
          id="settings-toggle"
          onClick={() => { setShowSettings((v) => !v); setShowNewForm(false); }}
          className="toolbar-icon-btn settings-icon-btn"
        >
          <Settings size={14} />
        </button>
      </div>

      {showSettings && (
        <div className="toolbar-settings-row">
          <span className="toolbar-label">Width</span>
          <input type="number" min={200} max={1200} step={20} value={activeDesign.width}
            onChange={(e) => setRoomSize(Number(e.target.value), activeDesign.height)}
            className="toolbar-input" />
          <span className="toolbar-label">Height</span>
          <input type="number" min={200} max={1200} step={20} value={activeDesign.height}
            onChange={(e) => setRoomSize(activeDesign.width, Number(e.target.value))}
            className="toolbar-input" />
        </div>
      )}

      {showNewForm && (
        <div className="new-layout-popover">
          <input
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Layout name"
          />
          <select value={newType} onChange={(e) => setNewType(e.target.value as RoomType)}>
            {ROOM_TYPES.map((rt) => (
              <option key={rt.value} value={rt.value}>{rt.label}</option>
            ))}
          </select>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button
              onClick={() => setShowNewForm(false)}
              className="toolbar-cancel-btn"
            >
              Cancel
            </button>
            <button onClick={handleCreate} className="toolbar-btn">
              Create
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

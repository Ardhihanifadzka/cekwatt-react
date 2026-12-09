import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import RatioBar from './RatioBar.jsx';
import { usage, rupiah, num } from '../lib/energy.js';

function Hours({ label, value, onChange, accent }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-24 shrink-0">{label}</span>
      <input type="range" min="0" max="24" step="0.5" value={value} aria-label={label} onChange={(e) => onChange(+e.target.value)} className="min-w-0 flex-1" style={{ accentColor: accent }} />
      <input type="number" min="0" max="24" step="0.5" value={value} aria-label={`${label} (angka)`} onChange={(e) => onChange(+e.target.value)} className="field !mt-0 !w-20" />
    </div>
  );
}

const DeviceRow = forwardRef(function DeviceRow({ device, tariff, onChange, onRemove }, ref) {
  const u = usage(device);
  const limit = (v, max) => Math.min(max, Math.max(0, v || 0));
  // Aktif + lupa dimatikan tidak boleh lebih dari 24 jam
  const setHours = (key, other, v) => {
    const hours = limit(v, 24);
    onChange({ [key]: hours, [other]: Math.min(device[other], 24 - hours) });
  };

  return (
    <motion.li ref={ref} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }} className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="break-words text-lg font-semibold">{device.name}</h3>
        <button onClick={onRemove} aria-label={`Hapus ${device.name}`} className="p-1 hover:text-boros"><Trash2 size={18} strokeWidth={1.5} /></button>
      </div>
      <div className="mt-2 grid gap-4 md:grid-cols-[180px_1fr]">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <label>Watt<input type="number" min="0" className="field" value={device.watt || ''} onChange={(e) => onChange({ watt: limit(+e.target.value, 20000) })} /></label>
          <label>Jumlah<input type="number" min="0" className="field" value={device.qty || ''} onChange={(e) => onChange({ qty: limit(Math.floor(+e.target.value), 500) })} /></label>
        </div>
        <div className="space-y-2">
          <Hours label="Jam aktif" accent="#2563EB" value={device.active} onChange={(v) => setHours('active', 'wasted', v)} />
          <Hours label="Lupa dimatikan" accent="#EA580C" value={device.wasted} onChange={(v) => setHours('wasted', 'active', v)} />
        </div>
      </div>
      <div className="mt-3"><RatioBar active={u.active} wasted={u.wasted} scale={u.active + u.wasted} /></div>
      <p className="mt-2 flex flex-wrap justify-between gap-2 font-mono text-xs">
        <span className="text-normal">Aktif {num(u.active)} kWh</span>
        <span className="text-boros">Terbuang {num(u.wasted)} kWh ({rupiah(u.wasted * tariff)})</span>
      </p>
    </motion.li>
  );
});
export default DeviceRow;

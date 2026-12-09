import { AnimatePresence, motion } from 'framer-motion';
import RatioBar from './RatioBar.jsx';
import { totals, rupiah, num } from '../lib/energy.js';

export default function RoomList({ rooms, activeId, tariff, onSelect }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence>
        {rooms.map((room) => {
          const t = totals(room.devices, tariff);
          const on = room.id === activeId;
          return (
            <motion.li key={room.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}>
              <button onClick={() => onSelect(room.id)} aria-pressed={on} className={`h-full w-full border bg-white p-3 text-left ${on ? 'border-ink ring-1 ring-ink' : 'border-line'}`}>
                <span className="block break-words font-semibold">{room.name}</span>
                <span className="block text-xs">{room.devices.length} perangkat</span>
                <span className="my-2 block font-mono text-sm">{num(t.kwh)} kWh / {rupiah(t.cost)}</span>
                <RatioBar active={t.active} wasted={t.wasted} scale={t.kwh} />
                <span className="mt-1 block font-mono text-xs text-boros">Terbuang {rupiah(t.wastedCost)}</span>
              </button>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import AddDevice from './components/AddDevice.jsx';
import AnimatedNumber from './components/AnimatedNumber.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import DeviceRow from './components/DeviceRow.jsx';
import RatioBar from './components/RatioBar.jsx';
import Reminder from './components/Reminder.jsx';
import RoomForm from './components/RoomForm.jsx';
import RoomList from './components/RoomList.jsx';
import { totals, reminder, newId, rupiah, num } from './lib/energy.js';
import { load, save, emptyState } from './lib/storage.js';

const kwh = (n) => `${num(n)} kWh`;
const kg = (n) => `${num(n)} kg`;

export default function App() {
  const [state, setState] = useState(load);
  const [saved, setSaved] = useState(true);
  const [confirm, setConfirm] = useState(null); // 'room' | 'all' | null
  const [scope, setScope] = useState('room');
  const { rooms, tariff } = state;
  const active = rooms.find((r) => r.id === state.activeId) || rooms[0];
  const all = totals(rooms.flatMap((r) => r.devices), tariff);
  const closeDialog = useCallback(() => setConfirm(null), []);

  useEffect(() => setSaved(save(state)), [state]);

  const addRoom = (name) => {
    const id = newId();
    setState((s) => ({ ...s, activeId: id, rooms: [...s.rooms, { id, name, devices: [] }] }));
  };
  const setDevices = (fn) => setState((s) => ({ ...s, rooms: s.rooms.map((r) => (r.id === active.id ? { ...r, devices: fn(r.devices) } : r)) }));

  const confirmed = () => {
    if (confirm === 'all') setState(emptyState());
    else setState((s) => ({ ...s, activeId: null, rooms: s.rooms.filter((r) => r.id !== active.id) }));
    closeDialog();
  };

  const stats = [['Konsumsi sebulan', all.kwh, kwh], ['Biaya sebulan', all.cost, rupiah], ['Emisi CO\u2082', all.co2, kg], ['CO\u2082 dari pemborosan', all.wastedCo2, kg]];

  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto max-w-6xl p-4 sm:p-8">
        <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-4">
          <h1 className="text-4xl font-extrabold tracking-tight">CekWatt</h1>
          <p role="status" className="text-xs">{saved ? 'Perubahan tersimpan otomatis di browser ini' : 'Data tidak bisa disimpan di browser ini'}</p>
        </header>

        {!active ? (
          <section className="mx-auto my-16 max-w-xl border-l-4 border-boros pl-5">
            <h2 className="text-3xl font-extrabold">Belum ada ruangan</h2>
            <p className="my-3">Buat ruangan dulu, lalu masukkan perangkat listrik yang ada di dalamnya. Hasil hitungan langsung muncul.</p>
            <RoomForm onAdd={addRoom} />
          </section>
        ) : (
          <>
            <section className="grid gap-6 border-b border-ink py-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="text-sm">Biaya terbuang per bulan, semua ruangan</h2>
                <AnimatedNumber value={all.wastedCost} format={rupiah} className="block font-mono text-5xl font-bold text-boros sm:text-7xl" />
                <div className="mt-4"><RatioBar active={all.active} wasted={all.wasted} scale={all.kwh} className="h-3" /></div>
                <p className="mt-2 font-mono text-xs">Aktif {kwh(all.active)} / Terbuang {kwh(all.wasted)}</p>
              </div>
              <dl className="grid grid-cols-2 content-end">
                {stats.map(([label, value, format]) => (
                  <div key={label} className="border-t border-line py-3 pr-2">
                    <dt className="text-xs">{label}</dt>
                    <dd><AnimatedNumber value={value} format={format} className="font-mono text-xl font-bold" /></dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="space-y-3 py-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">Ruangan</h2>
                <div className="w-full sm:w-auto"><RoomForm onAdd={addRoom} /></div>
              </div>
              <RoomList rooms={rooms} activeId={active.id} tariff={tariff} onSelect={(id) => setState((s) => ({ ...s, activeId: id }))} />
            </section>

            <div className="grid items-start gap-6 border-t border-ink pt-6 lg:grid-cols-[1fr_320px]">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="break-words text-2xl font-extrabold">{active.name}</h2>
                  <button onClick={() => setConfirm('room')} className="flex shrink-0 items-center gap-1 text-sm hover:text-boros"><Trash2 size={16} strokeWidth={1.5} />Hapus ruangan</button>
                </div>
                <AddDevice key={`form-${active.id}`} onAdd={(d) => setDevices((list) => [d, ...list])} />
                {!active.devices.length && <p className="border border-dashed border-ink/30 p-8 text-center">Ruangan ini belum punya perangkat. Isi nama alat dan watt di atas.</p>}
                <ul key={active.id} className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {active.devices.map((d) => (
                      <DeviceRow key={d.id} device={d} tariff={tariff}
                        onChange={(patch) => setDevices((list) => list.map((x) => (x.id === d.id ? { ...x, ...patch } : x)))}
                        onRemove={() => setDevices((list) => list.filter((x) => x.id !== d.id))} />
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
              <aside className="space-y-4">
                <label className="card block p-4 text-sm font-semibold">Tarif per kWh (Rp)
                  <input type="number" min="0" step="0.1" className="field" value={tariff || ''} onChange={(e) => setState((s) => ({ ...s, tariff: Math.max(0, +e.target.value) }))} />
                </label>
                <label className="block text-sm">Isi pesan untuk
                  <select value={scope} onChange={(e) => setScope(e.target.value)} className="field !font-sans">
                    <option value="room">Ruangan yang dipilih</option>
                    <option value="all">Semua ruangan</option>
                  </select>
                </label>
                <Reminder text={reminder(scope === 'all' ? rooms : [active], tariff)} />
              </aside>
            </div>
          </>
        )}

        {(rooms.length > 0 || tariff !== emptyState().tariff) && (
          <footer className="mt-10 border-t border-line pt-4">
            <button onClick={() => setConfirm('all')} className="text-sm text-boros underline">Hapus Semua Data</button>
          </footer>
        )}
      </main>

      {confirm && (
        <ConfirmDialog
          title={confirm === 'all' ? 'Hapus semua data?' : `Hapus ${active.name}?`}
          message={confirm === 'all' ? 'Semua ruangan, perangkat, dan tarif akan dikembalikan ke awal. Tindakan ini tidak bisa dibatalkan.' : `${active.devices.length} perangkat di ruangan ini ikut terhapus.`}
          action="Ya, hapus" onConfirm={confirmed} onCancel={closeDialog} />
      )}
    </MotionConfig>
  );
}

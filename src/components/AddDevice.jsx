import { Plus } from 'lucide-react';
import { newId } from '../lib/energy.js';

export default function AddDevice({ onAdd }) {
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = f.get('name').trim();
    if (!name) return;
    onAdd({ id: newId(), name, watt: +f.get('watt'), qty: 1, active: 4, wasted: 1 });
    e.currentTarget.reset();
  };
  return (
    <form onSubmit={submit} className="card flex flex-wrap items-end gap-3 p-4 text-xs">
      <label className="min-w-[10rem] flex-1">Nama alat<input name="name" required maxLength="60" className="field" /></label>
      <label className="w-24">Watt<input name="watt" type="number" min="1" max="20000" required className="field" /></label>
      <button className="flex items-center gap-1 bg-ink px-4 py-2 text-sm font-semibold text-white"><Plus size={16} strokeWidth={1.5} />Tambah alat</button>
    </form>
  );
}

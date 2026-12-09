import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function RoomForm({ onAdd }) {
  const [name, setName] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name.trim());
    setName('');
  };
  return (
    <form onSubmit={submit} className="flex gap-2">
      <input value={name} onChange={(e) => setName(e.target.value)} required maxLength="40" aria-label="Nama ruangan baru" placeholder="Misal: Ruang Kelas 7A" className="field !mt-0 min-w-0 flex-1 !font-sans" />
      <button className="flex shrink-0 items-center gap-1 bg-ink px-3 py-2 text-sm font-semibold text-white"><Plus size={16} strokeWidth={1.5} />Tambah ruangan</button>
    </form>
  );
}

import { useEffect, useRef, useState } from 'react';

export default function Reminder({ text }) {
  const [status, setStatus] = useState('Salin pesan');
  const box = useRef(null);
  const timer = useRef();
  useEffect(() => setStatus('Salin pesan'), [text]);

  const copy = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      box.current.select();
      ok = document.execCommand('copy');
    }
    setStatus(ok ? 'Tersalin' : 'Gagal, salin manual');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('Salin pesan'), 2000);
  };

  return (
    <section className="card p-4">
      <h2 className="font-semibold">Pesan untuk grup</h2>
      <textarea ref={box} readOnly value={text} aria-label="Pratinjau pesan" placeholder="Tambahkan alat untuk membuat pesan." className="field h-56 !font-sans" />
      <button onClick={copy} disabled={!text} aria-live="polite" className="mt-2 w-full bg-ink py-2 text-sm font-semibold text-white disabled:opacity-40">{status}</button>
    </section>
  );
}

import { DEFAULT_TARIFF } from './energy.js';

const KEY = 'cekwatt:v3';
export const emptyState = () => ({ rooms: [], activeId: null, tariff: DEFAULT_TARIFF });

export function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved?.rooms)) return { ...emptyState(), ...saved };
  } catch { /* data rusak atau penyimpanan diblokir */ }
  return emptyState();
}

export function save(state) {
  try {
    if (!state.rooms.length && state.tariff === DEFAULT_TARIFF) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

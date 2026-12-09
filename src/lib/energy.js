export const DAYS = 30;
export const CO2_FACTOR = 0.85; // kg CO2 per kWh
export const DEFAULT_TARIFF = 1444.7;

// kWh = watt x jumlah x jam per hari x 30 / 1000
export function usage(d) {
  const perHour = (d.watt * d.qty * DAYS) / 1000;
  return { active: perHour * d.active, wasted: perHour * d.wasted };
}

export function totals(devices, tariff) {
  const sum = devices.reduce((a, d) => {
    const u = usage(d);
    return { active: a.active + u.active, wasted: a.wasted + u.wasted };
  }, { active: 0, wasted: 0 });
  const kwh = sum.active + sum.wasted;
  return { ...sum, kwh, cost: kwh * tariff, wastedCost: sum.wasted * tariff, co2: kwh * CO2_FACTOR, wastedCo2: sum.wasted * CO2_FACTOR };
}

export const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');
export const num = (n) => n.toLocaleString('id-ID', { maximumFractionDigits: 1 });

export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export function reminder(rooms, tariff) {
  const items = rooms.flatMap((r) => r.devices.map((d) => ({ ...d, room: r.name, wastedKwh: usage(d).wasted })));
  if (!items.length) return '';
  const place = rooms.length === 1 ? rooms[0].name : 'semua ruangan';
  const top = items.filter((d) => d.wastedKwh > 0).sort((a, b) => b.wastedKwh - a.wastedKwh).slice(0, 3);
  if (!top.length) return `Info listrik ${place}: tidak ada alat yang tercatat lupa dimatikan. Pertahankan.`;
  const t = totals(items, tariff);
  return [
    `Pengingat hemat listrik: ${place}`,
    '',
    `Perkiraan sebulan, ${num(t.wasted)} kWh (${rupiah(t.wastedCost)}) terbuang karena alat lupa dimatikan.`,
    '',
    'Sebelum keluar ruangan, cek:',
    ...top.map((d, i) => `${i + 1}. ${d.name}${rooms.length > 1 ? ` di ${d.room}` : ''} (${rupiah(d.wastedKwh * tariff)} per bulan)`),
    '',
    'Terima kasih.',
  ].join('\n');
}

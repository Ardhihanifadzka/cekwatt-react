import { motion } from 'framer-motion';

export default function RatioBar({ active, wasted, scale, className = 'h-2' }) {
  const width = (v) => ({ width: `${scale ? (v / scale) * 100 : 0}%` });
  const spring = { type: 'spring', stiffness: 180, damping: 26 };
  return (
    <div className={`flex w-full bg-line ${className}`} role="img" aria-label={`Aktif ${active.toFixed(1)} kWh, terbuang ${wasted.toFixed(1)} kWh`}>
      <motion.div className="bg-normal" initial={{ width: 0 }} animate={width(active)} transition={spring} />
      <motion.div className="bg-boros" initial={{ width: 0 }} animate={width(wasted)} transition={spring} />
    </div>
  );
}

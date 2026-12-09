import { useEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

export default function AnimatedNumber({ value, format, className }) {
  const node = useRef(null);
  const current = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const controls = animate(current.current, value, {
      duration: reduced ? 0 : 0.45,
      ease: 'easeOut',
      onUpdate: (v) => { current.current = v; node.current.textContent = format(v); },
    });
    return () => controls.stop();
  }, [value, format, reduced]);

  return <span ref={node} className={className}>{format(current.current)}</span>;
}

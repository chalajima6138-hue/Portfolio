import React, { useEffect, useRef } from 'react';

export default function CyberBackground() {
  const backgroundRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const handlePointerMove = (event) => {
      if (!backgroundRef.current) return;
      const x = event.clientX / window.innerWidth;
      const y = event.clientY / window.innerHeight;
      backgroundRef.current.style.setProperty('--pointer-x', `${(x - 0.5) * 18}px`);
      backgroundRef.current.style.setProperty('--pointer-y', `${(y - 0.5) * 18}px`);
      backgroundRef.current.style.setProperty('--light-x', `${x * 100}%`);
      backgroundRef.current.style.setProperty('--light-y', `${y * 100}%`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div ref={backgroundRef} className="interactive-background" aria-hidden="true">
      <div className="interactive-background__light" />
      <div className="interactive-background__grid" />
      <div className="interactive-background__halftone" />
    </div>
  );
}

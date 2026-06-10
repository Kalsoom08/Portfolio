'use client';
import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const bigRef = useRef(null);
  const smallRef = useRef(null);

  useEffect(() => {
    let mouse = { x: 0, y: 0 };
    let bigPos = { x: 0, y: 0 };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (smallRef.current) {
        smallRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
        smallRef.current.style.opacity = '1';
      }
    };

    const animate = () => {
      bigPos.x += (mouse.x - bigPos.x) * 0.08;
      bigPos.y += (mouse.y - bigPos.y) * 0.08;
      if (bigRef.current) {
        bigRef.current.style.transform = `translate(${bigPos.x - 200}px, ${bigPos.y - 200}px)`;
      }
      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove);
    animate();
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div
        ref={bigRef}
        className="cursor-glow"
        style={{
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
          opacity: 0.6,
        }}
      />
      <div
        ref={smallRef}
        className="cursor-glow"
        style={{
          width: 8,
          height: 8,
          background: 'var(--accent)',
          boxShadow: '0 0 10px var(--accent)',
          opacity: 0,
        }}
      />
    </>
  );
}

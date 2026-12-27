import { useEffect, useRef } from 'react';
import { GlobalStyles } from '@mui/material';
import FOG from 'vanta/dist/vanta.fog.min';
import * as THREE from 'three';

interface FogBackgroundProps {
  /** Opacity (0-1) of a cream layer over the fog, for pages with more to read. */
  wash?: number;
}

export default function FogBackground({ wash = 0 }: FogBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const vantaRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    if (!vantaRef.current && containerRef.current) {
      vantaRef.current = FOG({
        el: containerRef.current,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        highlightColor: '#e498c9',
        midtoneColor: '#a599b5',
        lowlightColor: '#016c84',
        baseColor: '#efc69b',
        speed: 1.2,
      });
    }
    return () => {
      if (vantaRef.current) {
        vantaRef.current.destroy();
        vantaRef.current = null;
      }
    };
  }, []);

  return (
    <>
      {/* Match the fog so the default blue never shows when overscrolling */}
      <GlobalStyles styles={{ html: { backgroundColor: '#efc69b' } }} />

      {/* Fog stays fixed to the viewport while the content scrolls over it */}
      <div ref={containerRef} style={{ position: 'fixed', inset: 0, zIndex: -1 }} />
      {wash > 0 && (
        <div style={{ position: 'fixed', inset: 0, zIndex: -1, background: `rgba(255, 248, 240, ${wash})` }} />
      )}
    </>
  );
}

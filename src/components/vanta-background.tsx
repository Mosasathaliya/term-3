
"use client";

import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import GLOBE from 'vanta/dist/vanta.globe.min.js';

const VantaBackground = () => {
  const [vantaEffect, setVantaEffect] = useState<any>(null);
  const vantaRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth <= 768);
      }
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!vantaEffect) {
      setVantaEffect(
        GLOBE({
          el: vantaRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: isMobile ? 0.7 : 1.0,
          color: 0x8b0000, // Dark Red from theme
          color2: 0xfa8072, // Salmon accent from theme
          size: isMobile ? 1.0 : 1.2,
          backgroundColor: 0x131313, // Darker background
          points: isMobile ? 8.00 : 10.00,
          maxDistance: 22.00,
          spacing: 15.00,
        })
      );
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect, isMobile]);

  return <div ref={vantaRef} className="fixed top-0 left-0 w-screen h-screen -z-10" />;
};

export default VantaBackground;

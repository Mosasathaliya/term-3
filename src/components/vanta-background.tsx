
"use client";

import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import GLOBE from 'vanta/dist/vanta.globe.min.js';
import { useTheme } from '@/context/theme-provider';

type VantaColorConfig = {
    color: number;
    color2: number;
    backgroundColor: number;
}

const themeColors: Record<string, VantaColorConfig> = {
    dark: {
        color: 0x8b0000,
        color2: 0xfa8072,
        backgroundColor: 0x1f1f1f,
    },
    light: {
        color: 0xdc2626, // Bright Red --primary
        color2: 0xdc2626, // Bright Red --accent
        backgroundColor: 0xfafafa,
    },
    colorful: {
        color: 0xf43f5e, // Hot Pink --primary
        color2: 0x3b82f6, // Bright Blue --secondary
        backgroundColor: 0x180336,
    },
    futuristic: {
        color: 0x9333ea, // Electric Purple --primary
        color2: 0x06b6d4, // Bright Cyan --accent
        backgroundColor: 0x0f1115,
    }
}


const VantaBackground = () => {
  const [vantaEffect, setVantaEffect] = useState<any>(null);
  const vantaRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth <= 768);
      }
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Always destroy the old effect when theme or mobile status changes
    if (vantaEffect) {
      vantaEffect.destroy();
    }

    const { color, color2, backgroundColor } = themeColors[theme] || themeColors.dark;

    const newVantaEffect = GLOBE({
        el: vantaRef.current,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: isMobile ? 0.7 : 1.0,
        color: color,
        color2: color2,
        size: isMobile ? 1.0 : 1.2,
        backgroundColor: backgroundColor,
        points: isMobile ? 8.00 : 10.00,
        maxDistance: 22.00,
        spacing: 15.00,
    });
    
    setVantaEffect(newVantaEffect);

    // This is the cleanup function that will be called when the component unmounts
    // or before the effect runs again.
    return () => {
      if (newVantaEffect) newVantaEffect.destroy();
    };
  // Re-run the effect when the theme or isMobile state changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, isMobile]);

  return <div ref={vantaRef} className="fixed top-0 left-0 w-screen h-screen -z-10" />;
};

export default VantaBackground;

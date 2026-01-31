import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Layer 0: Video Parallax "The Void"
export const VideoBackground: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]); // Parallax effect

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <motion.div style={{ y }} className="relative w-full h-[120%] -top-[10%]">
        {/* Placeholder for actual video: BG_VIDEO_URL = "REPLACE_WITH_YOUR_MP4_URL" */}
        {/* Using a CSS gradient fallback that simulates a deep, dark void with subtle ink-like movement would go here if video fails */}
        <div className="absolute inset-0 bg-guardian-black" />
        
        {/* Simulating the video with a high-quality abstract gradient for the template demo */}
        <div 
          className="absolute inset-0 opacity-40 mix-blend-screen"
          style={{
            background: 'radial-gradient(circle at 50% 50%, #1a2333 0%, #07090C 70%)',
          }}
        />
         {/* Simulate Ink/Smoke video texture */}
         <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-125 brightness-50 mix-blend-overlay" />

        {/* Radial Vignette Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,9,12,0.6)_70%,rgba(7,9,12,1)_100%)]" />
      </motion.div>
    </div>
  );
};

// Layer 1: Grain + Atmosphere
export const GrainOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03] mix-blend-overlay">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
};

// Layer 2: Generative "Orbital Instrument"
export const OrbitalInstrument: React.FC = () => {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 2000], [0, 90]);

  return (
    <div className="fixed inset-0 z-[2] flex items-center justify-center pointer-events-none overflow-hidden">
      <motion.div 
        style={{ rotate }}
        className="relative w-[80vw] h-[80vw] max-w-[1000px] max-h-[1000px] opacity-40"
      >
        {/* Primary Orbit Ring */}
        <div className="absolute inset-0 border border-guardian-blue/20 rounded-full animate-spin-slow" />
        
        {/* Secondary Eccentric Ring */}
        <div className="absolute top-10 left-10 right-10 bottom-10 border border-guardian-green/10 rounded-full animate-spin-reverse-slow origin-bottom-right" />
        
        {/* Inner Static Ring */}
        <div className="absolute top-1/4 left-1/4 right-1/4 bottom-1/4 border border-guardian-white/5 rounded-full" />
        
        {/* Drifting Nodes */}
        <div className="absolute top-0 left-1/2 w-3 h-3 bg-guardian-blue rounded-full shadow-[0_0_15px_rgba(45,107,255,0.6)] animate-pulse" />
        <div className="absolute bottom-[10%] right-[20%] w-2 h-2 bg-guardian-red rounded-full shadow-[0_0_10px_rgba(255,45,45,0.5)] opacity-80" />
        <div className="absolute top-[30%] left-[10%] w-2 h-2 bg-guardian-green rounded-full shadow-[0_0_10px_rgba(57,255,136,0.5)] opacity-60" />
      </motion.div>
    </div>
  );
};

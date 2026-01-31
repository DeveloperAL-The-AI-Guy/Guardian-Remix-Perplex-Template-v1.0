import React from 'react';
import { VideoBackground, GrainOverlay, OrbitalInstrument } from './components/VisualLayers';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { VideoPortal } from './components/VideoPortal';
import { ProofLoop } from './components/ProofLoop';
import { SystemMap } from './components/SystemMap';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="relative min-h-screen bg-guardian-black text-guardian-white overflow-hidden selection:bg-guardian-blue/30 selection:text-white">
      {/* LAYER 0: Video Parallax */}
      <VideoBackground />
      
      {/* LAYER 1: Grain Overlay */}
      <GrainOverlay />
      
      {/* LAYER 2: Generative Orbitals */}
      <OrbitalInstrument />
      
      {/* LAYER 3: Content UI */}
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <VideoPortal />
        <ProofLoop />
        <SystemMap />
        
        {/* Offer CTA Section (Simple High Trust) */}
        <section id="offer" className="py-24 text-center px-4">
           <div className="inline-block p-1 rounded-full bg-gradient-to-r from-guardian-blue/20 to-guardian-green/20 mb-8">
              <div className="bg-guardian-black rounded-full px-6 py-2 border border-white/10">
                <span className="text-guardian-green font-medium tracking-wide">Ready for deployment</span>
              </div>
           </div>
           <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for scale. Designed for impact.</h2>
        </section>

        <Contact />
        <Footer />
      </div>
    </main>
  );
}

export default App;

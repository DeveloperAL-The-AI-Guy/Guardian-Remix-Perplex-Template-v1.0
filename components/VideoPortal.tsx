import React from 'react';
import { Section } from './Components';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export const VideoPortal: React.FC = () => {
  return (
    <Section className="py-0">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative w-full max-w-5xl mx-auto aspect-video md:aspect-[21/9] rounded-[3rem] overflow-hidden border border-white/10 bg-guardian-gray-dark group cursor-pointer"
      >
        {/* Portal Mask / Placeholder Video */}
        <div className="absolute inset-0 bg-gradient-to-br from-guardian-blue/10 to-guardian-green/5 opacity-50" />
        
        {/* Placeholder Content */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative z-10 w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transition-transform duration-500 group-hover:scale-110">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
            </div>
            
            {/* Animated Rings around play button */}
            <div className="absolute w-20 h-20 rounded-full border border-white/10 animate-ping opacity-20" />
            <div className="absolute w-32 h-32 rounded-full border border-guardian-blue/20 animate-spin-slow" />
        </div>

        {/* Text Overlay */}
        <div className="absolute bottom-8 left-8 right-8">
            <h3 className="text-white text-lg font-semibold">The Void Visualizer</h3>
            <p className="text-white/50 text-sm">Cinematic layers in action</p>
        </div>
      </motion.div>
    </Section>
  );
};

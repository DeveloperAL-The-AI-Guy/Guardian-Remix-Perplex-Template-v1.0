import React from 'react';
import { Section, PillButton } from './Components';

export const Contact: React.FC = () => {
  return (
    <Section id="contact" className="mb-20">
      <div className="relative rounded-[3rem] bg-gradient-to-b from-guardian-gray-dark to-guardian-black border border-white/5 p-8 md:p-20 overflow-hidden text-center">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-guardian-blue/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-guardian-green/10 rounded-full blur-[80px]" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Get the drop.</h2>
          <p className="text-white/60 mb-12 text-lg">
            Deploy your vision in record time. No bloat, just performance.
          </p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="relative group">
                 <input 
                   type="text" 
                   placeholder="Name" 
                   className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-guardian-blue focus:bg-white/10 transition-all"
                 />
               </div>
               <div className="relative group">
                 <input 
                   type="email" 
                   placeholder="Email" 
                   className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-guardian-blue focus:bg-white/10 transition-all"
                 />
               </div>
            </div>
            
            <textarea 
              placeholder="Tell us about your project..." 
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-6 py-4 text-white focus:outline-none focus:border-guardian-blue focus:bg-white/10 transition-all resize-none"
            />

            <div className="flex justify-center pt-4">
              <PillButton className="w-full md:w-auto min-w-[200px]">
                Initialize Protocol
              </PillButton>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
};

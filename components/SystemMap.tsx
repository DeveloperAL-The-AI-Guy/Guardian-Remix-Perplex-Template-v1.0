import React from 'react';
import { Section, SectionHeading } from './Components';
import { motion } from 'framer-motion';

const steps = [
  { id: '01', title: 'Input', color: 'border-guardian-blue' },
  { id: '02', title: 'Process', color: 'border-guardian-white' },
  { id: '03', title: 'Export', color: 'border-guardian-green' },
];

export const SystemMap: React.FC = () => {
  return (
    <Section id="system">
      <SectionHeading label="Methodology" title="The Processing Loop" />

      <div className="relative mt-20">
        {/* Connecting Line (Desktop) */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-y-1/2 hidden md:block" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-12 md:gap-4 relative z-10">
          {steps.map((step, i) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.3 }}
              className="flex flex-col items-center bg-guardian-black p-4"
            >
              <div className={`w-24 h-24 rounded-full border-2 ${step.color} flex items-center justify-center mb-6 bg-guardian-black relative`}>
                <span className="font-mono text-white/50">{step.id}</span>
                {/* Active Dot */}
                <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${step.id === '03' ? 'bg-guardian-green' : 'bg-guardian-blue'} shadow-[0_0_10px_currentColor]`} />
              </div>
              <h4 className="text-lg font-bold uppercase tracking-widest">{step.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

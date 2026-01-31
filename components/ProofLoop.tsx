import React from 'react';
import { Section, SectionHeading } from './Components';
import { motion } from 'framer-motion';

const metrics = [
  { label: 'Clarity', value: '98%', desc: 'Reduction in cognitive load' },
  { label: 'Speed', value: '<50ms', desc: 'Interaction latency' },
  { label: 'Consistency', value: '100%', desc: 'Design system adherence' },
];

export const ProofLoop: React.FC = () => {
  return (
    <Section id="metrics">
      <SectionHeading label="Proof Loop" title="Metrics that matter" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mt-20">
        {metrics.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className="flex flex-col items-center text-center group"
          >
            {/* Circle Metric */}
            <div className="relative w-48 h-48 flex items-center justify-center mb-8">
              {/* Back Glow */}
              <div className="absolute inset-0 bg-guardian-blue/5 rounded-full blur-2xl group-hover:bg-guardian-blue/10 transition-colors" />
              
              {/* Rotating Ring */}
              <div className="absolute inset-0 border border-white/10 rounded-full border-t-guardian-blue animate-spin-slow" />
              
              {/* Inner Circle */}
              <div className="w-32 h-32 rounded-full bg-guardian-gray-dark border border-white/5 flex items-center justify-center relative z-10 shadow-xl">
                 <span className="text-3xl font-bold text-white font-mono">{item.value}</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">{item.label}</h3>
            <p className="text-white/50 max-w-[200px]">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

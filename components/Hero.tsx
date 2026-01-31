import React from 'react';
import { PillButton, Section } from './Components';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <Section className="min-h-screen flex flex-col items-center justify-center text-center pt-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-wide text-guardian-green mb-4">
          <span className="w-2 h-2 rounded-full bg-guardian-green animate-pulse" />
          SYSTEM v1.0 ONLINE
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1]">
          A calm interface for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-blue via-white to-guardian-green">
            decisive work.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-guardian-white/60 max-w-2xl mx-auto leading-relaxed">
          A buyer-facing one-pager that looks cinematic, deploys instantly, and stays readable.
          No distractions. Just focus.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <PillButton onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Request a Build <ArrowRight size={18} />
          </PillButton>
          <PillButton variant="secondary">
            View System <PlayCircle size={18} />
          </PillButton>
        </div>
      </motion.div>
    </Section>
  );
};

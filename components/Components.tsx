import React from 'react';
import { motion } from 'framer-motion';

interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
}

export const PillButton: React.FC<PillButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '',
  ...props 
}) => {
  const baseStyle = "px-6 py-3 rounded-full font-medium transition-all duration-300 ease-out relative overflow-hidden group";
  
  const variants = {
    primary: "bg-gradient-to-r from-guardian-blue to-guardian-green text-guardian-black hover:shadow-[0_0_20px_rgba(45,107,255,0.4)] hover:-translate-y-0.5",
    secondary: "border border-guardian-white/20 text-guardian-white hover:border-guardian-white/50 hover:bg-guardian-white/5",
    ghost: "text-guardian-white/70 hover:text-guardian-white"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      <span className="relative z-10 flex items-center gap-2 justify-center">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      )}
    </button>
  );
};

export const Section: React.FC<{ children: React.ReactNode; id?: string; className?: string }> = ({ 
  children, 
  id,
  className = '' 
}) => (
  <section id={id} className={`relative z-10 py-24 px-6 md:px-12 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

export const SectionHeading: React.FC<{ label: string; title: string }> = ({ label, title }) => (
  <div className="mb-16 text-center">
    <motion.span 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-block text-guardian-blue text-sm font-bold tracking-[0.2em] uppercase mb-4"
    >
      {label}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70"
    >
      {title}
    </motion.h2>
  </div>
);

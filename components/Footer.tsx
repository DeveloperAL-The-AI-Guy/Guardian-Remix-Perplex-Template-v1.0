import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 py-12 text-center text-white/30 text-sm border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; 2024 Guardian Template v1.0. All systems nominal.</p>
        <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">System Status</a>
        </div>
      </div>
    </footer>
  );
};

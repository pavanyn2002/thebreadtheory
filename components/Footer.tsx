
import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <div className="mb-4">
             <Logo className="w-20 h-20" />
          </div>
          <p className="text-cream-dim text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
            Artisan breads, bold flavors, and a touch of magic. Experience the theory of perfection in every bite.
          </p>
        </div>
        
        <div className="flex flex-col items-center justify-center">
            <h5 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Follow Us</h5>
            <div className="flex space-x-6">
                <a href="#" className="text-cream-dim hover:text-gold transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-cream-dim hover:text-gold transition-colors"><Facebook size={20} /></a>
                <a href="#" className="text-cream-dim hover:text-gold transition-colors"><Twitter size={20} /></a>
            </div>
        </div>

        <div className="flex flex-col items-center md:items-end">
            <h5 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Visit Us</h5>
            <p className="text-cream-dim text-sm">123 Artisan Avenue</p>
            <p className="text-cream-dim text-sm">Food District, FD 4055</p>
            <p className="text-gold text-sm mt-2 font-bold">Open Daily: 10am - 11pm</p>
        </div>
      </div>
      <div className="mt-12 text-center text-xs text-white/20 border-t border-white/5 pt-6">
        © {new Date().getFullYear()} The Bread Theory. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;

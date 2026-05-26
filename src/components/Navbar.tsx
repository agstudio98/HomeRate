import { Link } from 'react-router-dom';
import { User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { AuthModal } from './AuthModal';

export function Navbar() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="border-b-6 border-black p-4 flex justify-between items-center bg-white sticky top-0 z-50"
      >
        <Link to="/" className="group flex items-center gap-2">
          <motion.div 
            whileHover={{ rotate: 360 }}
            className="w-10 h-10 bg-black text-white flex items-center justify-center font-black text-xl brutalist-border border-black transition-colors group-hover:bg-accent group-hover:text-black"
          >
            H
          </motion.div>
          <span className="text-3xl font-black uppercase tracking-tighter hidden sm:block" style={{ fontFamily: 'var(--font-logo)' }}>
            Home<span className="text-accent group-hover:text-black transition-colors">Rate</span>
          </span>
        </Link>
        
        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/discussions" className="text-sm md:text-lg font-black uppercase tracking-widest hover:bg-black hover:text-white px-2 py-1 transition-colors">
            Discusiones <span className="mono-emoji">💬</span>
          </Link>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsAuthModalOpen(true)}
            className="brutalist-button text-sm py-2 px-4"
          >
            <User size={18} className="mono-icon" />
            <span className="hidden xs:inline">Entrar</span>
          </motion.button>
        </div>
      </motion.nav>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  );
}

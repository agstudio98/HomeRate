import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="border-t-6 border-black p-12 md:p-20 bg-white mt-auto overflow-hidden relative">
      {/* Decorative background text */}
      <div className="absolute -bottom-10 -left-10 text-[15rem] font-black opacity-[0.03] select-none pointer-events-none uppercase">
        HR2026
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
        <div className="flex flex-col gap-6">
          <h2 className="text-6xl font-black uppercase tracking-tighter" style={{ fontFamily: 'var(--font-logo)' }}>
            Home<span className="text-accent">Rate</span>
          </h2>
          <p className="max-w-xs font-black uppercase leading-tight text-xl">
            La comunidad definitiva para puntuar hogares <span className="mono-emoji">🏠</span> y debatir sobre tu próxima vivienda.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-black uppercase bg-black text-white inline-block px-4 py-1 self-start">Navegación</h3>
          <nav className="flex flex-col gap-2 font-black uppercase tracking-widest">
            <a href="/" className="hover:text-accent transition-colors flex items-center gap-2">
              <span className="mono-emoji">📍</span> Home
            </a>
            <a href="/discussions" className="hover:text-accent transition-colors flex items-center gap-2">
              <span className="mono-emoji">💬</span> Discusiones
            </a>
            <a href="#" className="hover:text-accent transition-colors flex items-center gap-2">
              <span className="mono-emoji">📄</span> Términos
            </a>
          </nav>
        </div>
        
        <div className="flex flex-col gap-8 md:text-right">
          <motion.div 
            whileHover={{ rotate: -2, scale: 1.05 }}
            className="brutalist-card bg-accent inline-block text-left md:ml-auto"
          >
            <p className="text-xs font-black uppercase">Desarrollado por</p>
            <p className="text-3xl font-black uppercase tracking-tighter">Ag Studio's <span className="mono-emoji">⚡</span></p>
          </motion.div>
          
          <div className="flex flex-col gap-2">
            <p className="text-sm font-black uppercase tracking-[0.2em]">Est. 2026 / Buenos Aires</p>
            <p className="text-xs opacity-50 uppercase font-black">© HomeRate. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

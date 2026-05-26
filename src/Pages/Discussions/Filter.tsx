import { Search, SlidersHorizontal, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export function Filter() {
  return (
    <aside className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <h3 className="text-2xl font-black uppercase flex items-center gap-3 tracking-tighter">
          <Search size={24} className="mono-emoji" /> BUSCAR <span className="text-accent bg-black px-2">TEMAS</span>
        </h3>
        <div className="relative group">
          <input 
            type="text" 
            placeholder="PALERMO, HUMEDAD, ESTAFAS..." 
            className="brutalist-input bg-white group-hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 mono-emoji opacity-50">🔍</div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <h3 className="text-2xl font-black uppercase flex items-center gap-3 tracking-tighter">
          <SlidersHorizontal size={24} className="mono-emoji" /> ORDENAR <span className="text-white bg-black px-2">POR</span>
        </h3>
        <div className="flex flex-col gap-3">
          {["MÁS RELEVANTES", "MEJOR RANKEADAS", "PEOR PUNTUADAS", "RECIENTES"].map((filter, i) => (
            <motion.button 
              key={i} 
              whileHover={{ x: 10, backgroundColor: "#000", color: "#fff" }}
              className="brutalist-card text-left font-black uppercase py-3 px-4 text-sm flex justify-between items-center group transition-colors"
            >
              {filter}
              <span className="opacity-0 group-hover:opacity-100 transition-opacity mono-emoji">⚡</span>
            </motion.button>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ rotate: -2 }}
        whileHover={{ rotate: 0 }}
        className="brutalist-card bg-black text-white p-6 relative overflow-hidden"
      >
        <div className="absolute -top-4 -right-4 text-6xl opacity-10 rotate-12 mono-emoji pointer-events-none">
          ⚠️
        </div>
        <div className="flex items-center gap-2 mb-3">
          <Info size={18} className="text-accent" />
          <p className="text-xs font-black uppercase tracking-widest text-accent">SISTEMA DE VERIFICACIÓN</p>
        </div>
        <p className="text-sm uppercase font-black leading-tight italic">
          Los reportes de infraestructura son validados <span className="underline decoration-accent decoration-2">por la comunidad</span> para garantizar transparencia total.
        </p>
      </motion.div>
    </aside>
  );
}

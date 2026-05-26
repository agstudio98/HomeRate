import { motion } from 'framer-motion';

export function Main() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[80vh] bg-white border-b-6 border-black overflow-hidden">
      <div className="absolute top-10 left-10 text-6xl opacity-20 mono-emoji -rotate-12">🏠</div>
      <div className="absolute bottom-10 right-10 text-6xl opacity-20 mono-emoji rotate-12">⭐</div>
      
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center z-10 px-4"
      >
        <h1 
          className="text-[clamp(4rem,15vw,12rem)] font-black uppercase tracking-[-0.05em] leading-[0.8] mb-8"
          style={{ fontFamily: 'var(--font-logo)' }}
        >
          Home<span className="text-accent">Rate</span>
        </h1>
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
          className="brutalist-card bg-black text-white inline-block mb-12"
        >
          <p className="text-xl md:text-3xl font-black uppercase tracking-tighter italic px-4">
            Puntúa tu hogar, decide tu futuro <span className="mono-emoji">📊</span>
          </p>
        </motion.div>
        
        <div className="flex flex-wrap justify-center gap-6">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="brutalist-button text-lg"
          >
            Explorar Reseñas <span className="mono-emoji">🔍</span>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="brutalist-button bg-white text-black text-lg"
          >
            Dejar Comentario <span className="mono-emoji">✍️</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Background architectural lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-5">
        <div className="h-full w-full border-[1px] border-black grid grid-cols-12 grid-rows-12">
          {Array.from({ length: 144 }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-black"></div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const IMAGES = [
  { title: "Apartamentos Modernos", color: "bg-accent", emoji: "🏢" },
  { title: "Casas Suburbanas", color: "bg-black text-white", emoji: "🏡" },
  { title: "Edificios Históricos", color: "bg-white", emoji: "🏛️" }
];

export function Carrousel() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % IMAGES.length);
  const prev = () => setIndex((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);

  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="relative h-[600px] brutalist-border brutalist-shadow overflow-hidden group">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            className={`absolute inset-0 flex flex-col items-center justify-center p-12 ${IMAGES[index].color}`}
          >
            <motion.div 
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              className="text-[12rem] mb-8 mono-emoji"
            >
              {IMAGES[index].emoji}
            </motion.div>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-center leading-[0.9]">
              {IMAGES[index].title}
            </h2>
          </motion.div>
        </AnimatePresence>
        
        <div className="absolute inset-0 flex items-center justify-between px-6 pointer-events-none">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prev}
            className="pointer-events-auto brutalist-button bg-white text-black p-4 z-20"
          >
            <ChevronLeft size={40} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={next}
            className="pointer-events-auto brutalist-button bg-white text-black p-4 z-20"
          >
            <ChevronRight size={40} />
          </motion.button>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-20">
          {IMAGES.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setIndex(i)}
              className={`w-6 h-6 brutalist-border transition-all duration-300 ${i === index ? 'bg-black w-12' : 'bg-white hover:bg-accent'}`}
            />
          ))}
        </div>

        {/* Decorative elements */}
        <div className="absolute top-6 left-6 font-black uppercase tracking-widest bg-black text-white px-4 py-1 brutalist-border border-white">
          Destacado / 0{index + 1}
        </div>
      </div>
    </section>
  );
}

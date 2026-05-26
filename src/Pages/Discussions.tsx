import { Main } from './Discussions/Main';
import { Filter } from './Discussions/Filter';
import { motion } from 'framer-motion';

export function Discussions() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-12 py-16 px-6"
    >
      <motion.aside 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="lg:col-span-1"
      >
        <div className="sticky top-28">
          <Filter />
        </div>
      </motion.aside>
      
      <motion.main 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="lg:col-span-3"
      >
        <div className="flex flex-col gap-8">
          <header className="brutalist-card bg-black text-white flex justify-between items-center">
            <h1 className="text-4xl font-black uppercase tracking-tighter">
              Discusiones <span className="mono-emoji">🗣️</span>
            </h1>
            <span className="text-accent font-black">248 ACTIVAS</span>
          </header>
          <Main />
        </div>
      </motion.main>
    </motion.div>
  );
}

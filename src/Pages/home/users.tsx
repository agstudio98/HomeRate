import { Award } from 'lucide-react';
import { motion } from 'framer-motion';

const TOP_USERS = [
  { name: "Arqui_Master", points: 1540, badge: "Master Reviewer", emoji: "🏗️" },
  { name: "InmoHater", points: 1210, badge: "Truth Teller", emoji: "🗣️" },
  { name: "Maria_RealEstate", points: 980, badge: "Helper", emoji: "🏠" },
  { name: "Juan_De_Palermo", points: 850, badge: "Active Member", emoji: "🧉" }
];

export function Users() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white border-b-6 border-black">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-16 flex items-center gap-6"
      >
        <Award size={60} className="text-accent" /> Top <span className="text-black bg-accent px-4">Usuarios</span>
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {TOP_USERS.map((user, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="brutalist-card flex flex-col items-center gap-4 text-center group bg-white hover:bg-black hover:text-white transition-colors duration-300"
          >
            <div className="relative">
              <div className="w-24 h-24 bg-black text-white group-hover:bg-accent group-hover:text-black flex items-center justify-center text-4xl font-black brutalist-border transition-all duration-300 transform group-hover:rotate-12">
                {user.name[0]}
              </div>
              <div className="absolute -bottom-2 -right-2 text-3xl mono-emoji group-hover:filter-none">
                {user.emoji}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tighter">{user.name}</h3>
              <div className="bg-accent text-black px-4 py-1 text-sm font-black uppercase mt-1 inline-block brutalist-border border-black">
                {user.badge}
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-xs font-black uppercase opacity-60">Total Score</p>
              <p className="font-black text-4xl group-hover:text-accent transition-colors">{user.points}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

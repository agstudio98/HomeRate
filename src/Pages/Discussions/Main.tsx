import { useState } from 'react';
import { MessageSquare, Star, ArrowLeft, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_TOPICS = [
  { id: 1, title: "Torre Madero Park: ¿Vale lo que cobran?", author: "Arqui_Master", comments: 24, rating: 4.8, emoji: "🏙️" },
  { id: 2, title: "Humedad crítica en PH de Villa Crespo", author: "InmoHater", comments: 15, rating: 1.2, emoji: "💧" },
  { id: 3, title: "Experiencias con inmobiliarias en Córdoba", author: "Juan_De_CBA", comments: 42, rating: 3.5, emoji: "🏔️" },
];

export function Main() {
  const [selectedTopic, setSelectedTopic] = useState<null | typeof MOCK_TOPICS[0]>(null);

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {selectedTopic ? (
          <motion.div 
            key="topic-detail"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="flex flex-col gap-8"
          >
            <motion.button 
              whileHover={{ x: -5 }}
              onClick={() => setSelectedTopic(null)}
              className="brutalist-button flex items-center gap-2 w-fit text-sm py-2"
            >
              <ArrowLeft size={16} /> VOLVER <span className="mono-emoji">⬅️</span>
            </motion.button>

            <div className="brutalist-card bg-white">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                  {selectedTopic.title} <span className="mono-emoji">{selectedTopic.emoji}</span>
                </h2>
                <div className="bg-black text-accent p-4 font-black text-3xl brutalist-border border-black rotate-3">
                  {selectedTopic.rating}
                </div>
              </div>

              <div className="flex items-center gap-4 border-b-4 border-black pb-6 mb-8">
                <div className="w-10 h-10 bg-black text-white flex items-center justify-center font-black">
                  {selectedTopic.author[0]}
                </div>
                <span className="font-black uppercase tracking-widest text-sm">POR {selectedTopic.author}</span>
              </div>
              
              <div className="flex flex-col gap-8">
                {[
                  { user: "Usuario_01", text: "Pienso que la infraestructura es excelente, pero el precio es excesivo para la zona.", rating: 4 },
                  { user: "InmoDetector", text: "Cuidado con los gastos de expensas, suben todos los meses sin previo aviso.", rating: 2 }
                ].map((comment, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="brutalist-border border-black/20 p-6 hover:border-black transition-colors"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <p className="font-black uppercase text-xs tracking-widest bg-black text-white px-2 py-0.5 inline-block">{comment.user}</p>
                      <div className="flex gap-1 text-black mono-emoji">
                        {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < comment.rating ? "currentColor" : "none"} />)}
                      </div>
                    </div>
                    <p className="font-black uppercase text-lg italic leading-tight">"{comment.text}"</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 bg-neutral-50 p-6 brutalist-border border-dashed border-black">
                <h3 className="text-xl font-black uppercase mb-4 tracking-tighter">Tu respuesta <span className="mono-emoji">✍️</span></h3>
                <textarea 
                  placeholder="ESCRIBE AQUÍ TU EXPERIENCIA REAL..." 
                  className="brutalist-input min-h-[150px] bg-white"
                ></textarea>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="brutalist-button mt-6 bg-black text-white w-full justify-center gap-3"
                >
                  PUBLICAR COMENTARIO <Send size={20} className="mono-emoji" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="topic-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-6"
          >
            {MOCK_TOPICS.map((topic, i) => (
              <motion.div 
                key={topic.id} 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 10 }}
                onClick={() => setSelectedTopic(topic)}
                className="brutalist-card bg-white flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer group hover:bg-accent transition-all"
              >
                <div className="flex gap-6 items-center">
                  <div className="text-5xl mono-emoji group-hover:rotate-12 transition-transform">
                    {topic.emoji}
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter leading-none mb-1 group-hover:underline decoration-4">
                      {topic.title}
                    </h3>
                    <p className="text-xs font-black uppercase opacity-60 tracking-widest group-hover:opacity-100">
                      POSTEADO POR <span className="bg-black text-white px-1">{topic.author}</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-8 mt-4 md:mt-0 w-full md:w-auto justify-between border-t-2 md:border-t-0 border-black/10 pt-4 md:pt-0">
                  <div className="flex items-center gap-3 font-black">
                    <MessageSquare size={24} className="mono-emoji" />
                    <span className="text-xl">{topic.comments}</span>
                  </div>
                  <div className="bg-black text-white group-hover:bg-white group-hover:text-black p-4 font-black text-2xl min-w-[70px] text-center brutalist-border border-black transition-colors">
                    {topic.rating}
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.button 
              whileHover={{ scale: 1.02 }}
              className="brutalist-button bg-white text-black border-dashed border-4 justify-center py-8 group"
            >
              <span className="text-2xl font-black uppercase group-hover:scale-110 transition-transform flex items-center gap-4">
                CREAR NUEVO TEMA <span className="mono-emoji text-4xl">➕</span>
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

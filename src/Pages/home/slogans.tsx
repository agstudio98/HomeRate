import { motion } from 'framer-motion';

export function Slogans() {
  const features = [
    { title: "Comenta", desc: "Comparte tus experiencias de alquiler con la comunidad.", icon: "💬" },
    { title: "Puntúa", desc: "Evalúa infraestructura, ubicación y veracidad de anuncios.", icon: "⭐" },
    { title: "Evita Riesgos", desc: "Detecta propiedades con fallas críticas antes de mudarte.", icon: "🚫" },
    { title: "Ahorra Tiempo", desc: "Encuentra los mejores barrios basados en opiniones reales.", icon: "⏱️" }
  ];

  return (
    <section className="bg-black text-white border-y-6 border-black overflow-hidden">
      <div className="marquee bg-accent text-black border-none">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex gap-12 py-2"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="flex gap-4 items-center">
              HOMERATE <span className="mono-emoji">🏠</span> TRANSPARENCIA <span className="mono-emoji">📊</span> COMUNIDAD <span className="mono-emoji">🤝</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="py-20 px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {features.map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group brutalist-border border-white p-8 hover:bg-white hover:text-black transition-all duration-300"
          >
            <div className="text-5xl mb-4 mono-emoji group-hover:filter-none transition-all">{f.icon}</div>
            <h3 className="text-4xl font-black uppercase italic tracking-tighter mb-2">{f.title}</h3>
            <p className="font-bold uppercase opacity-80 group-hover:opacity-100 leading-tight">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

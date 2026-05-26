import { TrendingUp, MapPin, Home } from 'lucide-react';

const TOP_DISCUSSIONS = [
  "¿Por qué Palermo sigue siendo el barrio más buscado?",
  "Alquileres en Córdoba: Crisis de infraestructura",
  "Nuevos desarrollos en Rosario - ¿Valen la pena?",
  "Cómo detectar estafas en avisos de alquiler"
];

const TOP_HOMES = [
  { name: "Torre Madero Park", location: "CABA", rating: 4.8 },
  { name: "Edificio Colonial", location: "Mendoza", rating: 4.5 },
  { name: "Haras del Sur", location: "PBA", rating: 4.2 }
];

export function Top() {
  return (
    <section className="p-10 bg-white grid grid-cols-1 lg:grid-cols-2 gap-10 border-b-4 border-black">
      <div className="flex flex-col gap-6">
        <h2 className="text-4xl font-black uppercase underline decoration-4 underline-offset-8 mb-4 flex items-center gap-4">
          <TrendingUp size={40} /> Trending Top
        </h2>
        <div className="flex flex-col gap-4">
          {TOP_DISCUSSIONS.map((topic, i) => (
            <div key={i} className="brutalist-card flex items-center gap-4 hover:translate-x-2">
              <span className="text-4xl font-black opacity-20">0{i + 1}</span>
              <p className="font-bold uppercase text-lg">{topic}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <h2 className="text-4xl font-black uppercase underline decoration-4 underline-offset-8 mb-4 flex items-center gap-4">
          <Home size={40} /> Viviendas Destacadas
        </h2>
        <div className="flex flex-col gap-4">
          {TOP_HOMES.map((home, i) => (
            <div key={i} className="brutalist-card flex justify-between items-center group">
              <div>
                <h3 className="text-2xl font-black uppercase">{home.name}</h3>
                <p className="flex items-center gap-1 font-bold opacity-60 uppercase">
                  <MapPin size={16} /> {home.location}
                </p>
              </div>
              <div className="bg-black text-white p-4 font-black text-2xl group-hover:rotate-12 transition-transform">
                {home.rating}★
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

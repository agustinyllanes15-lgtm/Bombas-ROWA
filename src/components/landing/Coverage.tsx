import { MapPin, Navigation } from "lucide-react";

const zones = [
  { name: "CABA", areas: "Palermo, Belgrano, Caballito, Recoleta, Núñez, Villa Urquiza, Flores y todos los barrios." },
  { name: "Zona Norte", areas: "Vicente López, Olivos, Martínez, San Isidro, Tigre, Pilar, Nordelta, Escobar." },
  { name: "Zona Sur", areas: "Avellaneda, Lanús, Lomas de Zamora, Quilmes, Banfield, Adrogué, Temperley." },
  { name: "Zona Oeste", areas: "Morón, Ramos Mejía, Castelar, Haedo, Ituzaingó, San Justo, Moreno." },
];

export const Coverage = () => (
  <section id="zonas" className="py-24 md:py-32 bg-slate-100 relative overflow-hidden">
    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
    
    <div className="container mx-auto px-4 relative">
      <div className="max-w-3xl mx-auto text-center mb-16 reveal">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-[11px] font-bold tracking-[0.2em] text-accent uppercase mb-6">
          <Navigation className="w-3 h-3" /> Presencia en Buenos Aires
        </div>
        <h2 className="font-display font-extrabold text-4xl md:text-6xl text-primary leading-tight mb-6">
          Cobertura total inmediata
        </h2>
        <p className="text-lg text-slate-500 font-medium">Técnicos estratégicamente ubicados para llegar en menos de 60 minutos.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {zones.map((z, i) => (
          <div
            key={z.name}
            className="reveal group bg-white border border-slate-200 rounded-[2rem] p-8 hover:border-accent hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
              <MapPin className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-display font-bold text-2xl text-primary mb-4">{z.name}</h3>
            <div className="h-px w-8 bg-slate-200 mb-6 group-hover:w-16 transition-all" />
            <p className="text-sm text-slate-500 font-medium leading-relaxed">{z.areas}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center reveal">
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary text-white text-sm font-bold shadow-xl shadow-primary/20">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Visita y presupuesto sin cargo en todas las zonas
        </div>
      </div>
    </div>
  </section>
);

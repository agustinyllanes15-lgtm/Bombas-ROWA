import { Wrench, Droplets, Gauge, AlertTriangle, Power, Settings, ShieldAlert, Zap, MessageCircle, ChevronRight } from "lucide-react";
import { waLink } from "@/config/contact";

const services = [
  { icon: Zap, title: "Emergencias 24 hs", desc: "Atendemos fines de semana y feriados. Llamada y técnico en camino las 24 horas.", msg: "EMERGENCIA: necesito un técnico ahora.", highlight: true },
  { icon: Droplets, title: "Service Oficial ROWA", desc: "Repuestos originales y reparación experta para toda la línea ROWA Tango, Press, Mini y similares.", msg: "Hola, necesito service para mi bomba ROWA." },
  { icon: Wrench, title: "Reparación General", desc: "Diagnóstico y arreglo de bombas centrífugas, sumergibles y de superficie de todas las marcas.", msg: "Hola, necesito reparar mi bomba de agua." },
  { icon: Gauge, title: "Presurizadoras", desc: "Instalación, calibración y reparación de presurizadoras para mejorar la presión de tu hogar.", msg: "Hola, quiero consultar por una presurizadora." },
  { icon: AlertTriangle, title: "Baja Presión", desc: "Detectamos la causa y devolvemos la presión normal en duchas, calefón y termotanques.", msg: "Hola, tengo baja presión de agua en casa." },
  { icon: Power, title: "Bomba no arranca", desc: "Reparación de motores, capacitores, presóstatos y tableros eléctricos asociados.", msg: "Hola, mi bomba de agua no arranca." },
  { icon: Settings, title: "Instalación Nueva", desc: "Asesoramiento y colocación de bombas y tanques con materiales de primera calidad.", msg: "Hola, quiero instalar una bomba nueva." },
  { icon: ShieldAlert, title: "Mantenimiento", desc: "Planes para consorcios, casas y comercios. Evitá quedarte sin agua antes de que ocurra.", msg: "Hola, quiero información sobre mantenimiento preventivo." },
];

export const Services = () => (
  <section id="servicios" className="py-24 md:py-32 bg-slate-950 text-white overflow-hidden relative">
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />

    <div className="container mx-auto px-4 relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 reveal">
        <div className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-[11px] font-bold tracking-[0.2em] text-accent uppercase mb-6">
          Especialización Técnica
        </div>
        <h2 className="font-display font-extrabold text-4xl md:text-6xl leading-tight mb-6">
          Soluciones integrales para <br className="hidden md:block" />
          <span className="text-white/60">tus bombas de agua</span>
        </h2>
        <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
          Más de 15 años resolviendo urgencias con técnicos certificados. 
          Garantizamos que el agua vuelva a fluir hoy mismo.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map(({ icon: Icon, title, desc, msg, highlight }, i) => (
          <article
            key={title}
            className={`reveal group relative p-8 rounded-[2.5rem] transition-all duration-500 border ${
              highlight 
                ? "bg-accent/10 border-accent/30 shadow-[0_0_40px_rgba(20,184,166,0.1)]" 
                : "bg-white/5 border-white/5 hover:bg-white/[0.08] hover:border-white/10"
            }`}
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${
              highlight ? "bg-accent text-primary scale-110 shadow-lg shadow-accent/20" : "bg-white/5 text-accent group-hover:bg-accent group-hover:text-primary group-hover:scale-110"
            }`}>
              <Icon className="w-7 h-7" />
            </div>
            
            <h3 className="font-display font-bold text-xl mb-3 tracking-tight">{title}</h3>
            <p className={`text-sm leading-relaxed mb-8 ${highlight ? "text-white/80" : "text-white/50"}`}>
              {desc}
            </p>
            
            <a
              href={waLink(msg)}
              target="_blank"
              rel="noopener"
              className={`inline-flex items-center gap-2 text-sm font-bold transition-all ${
                highlight ? "text-accent hover:brightness-110" : "text-white/70 hover:text-accent"
              }`}
            >
              Consultar ahora <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </article>
        ))}
      </div>

      <div className="mt-20 text-center reveal">
        <div className="inline-flex items-center gap-3 p-1 pr-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((n) => (
              <div key={n} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 grid place-items-center text-[10px] font-bold">
                {String.fromCharCode(64 + n)}
              </div>
            ))}
          </div>
          <p className="text-sm text-white/60 font-medium">
            <span className="text-white font-bold">+2.500 personas</span> ya confiaron en nosotros este año
          </p>
        </div>
      </div>
    </div>
  </section>
);

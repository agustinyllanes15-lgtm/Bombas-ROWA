import { Phone, MessageCircle, Clock, Zap } from "lucide-react";
import { CONTACT, waLink } from "@/config/contact";

export const UrgencyCTA = () => (
  <section className="py-24 md:py-32 bg-primary relative overflow-hidden">
    <div className="absolute inset-0 bg-hero opacity-50" />
    <div className="absolute -bottom-48 -left-48 w-[600px] h-[600px] rounded-full bg-accent/20 blur-[120px]" />
    <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px]" />
    
    <div className="container mx-auto px-4 relative z-10">
      <div className="max-w-4xl mx-auto text-center reveal">
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-accent font-bold text-xs tracking-widest uppercase mb-8 backdrop-blur-md">
          <Zap className="w-4 h-4 fill-accent animate-pulse" /> Acción Inmediata 24/7
        </div>
        
        <h2 className="font-display font-extrabold text-4xl md:text-7xl text-white leading-tight mb-8">
          ¿Sin agua ahora mismo? <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-400">
            Técnico en camino ya.
          </span>
        </h2>
        
        <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-12">
          No arriesgues tu instalación. Un experto matriculado puede estar en tu puerta en menos de 60 minutos.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-18 px-10 rounded-[2rem] bg-whatsapp text-whatsapp-foreground font-bold text-xl shadow-2xl hover:translate-y-[-4px] hover:brightness-110 active:translate-y-0 transition-all group"
          >
            <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" /> 
            WhatsApp Urgente
          </a>
          <a
            href={CONTACT.phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-18 px-10 rounded-[2rem] bg-white/10 text-white font-bold text-xl border border-white/10 backdrop-blur-md hover:bg-white/20 transition-all"
          >
            <Phone className="w-6 h-6" /> {CONTACT.phoneDisplay}
          </a>
        </div>
        
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/40 text-xs font-bold uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" /> Respuesta Inmediata
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" /> Técnicos de Guardia
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" /> Cobertura Total
          </div>
        </div>
      </div>
    </div>
  </section>
);

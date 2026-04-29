import { Phone, MessageCircle, ShieldCheck, Clock, Star, Zap } from "lucide-react";
import heroImg from "@/assets/hero-technician.jpg";
import { CONTACT, waLink } from "@/config/contact";

export const Hero = () => (
  <section id="top" className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0c10] text-white pt-24 md:pt-32 pb-16 md:pb-24">
    {/* Cinematic Background Elements */}
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
    <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 50% 50%, rgba(13, 148, 136, 0.1) 0%, transparent 70%)" }} />
    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] animate-pulse" />
    <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
    
    <div className="container mx-auto px-4 relative z-10">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <div className="lg:col-span-7 animate-float-up order-2 lg:order-1">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-accent tracking-[0.2em] uppercase backdrop-blur-xl mb-8">
            <Zap className="w-3.5 h-3.5 fill-accent" /> Atención Inmediata 24/7
          </div>
          
          <h1 className="font-display font-extrabold text-5xl md:text-8xl leading-[0.95] tracking-tighter mb-8">
            ¿Sin agua ahora? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-emerald-400 to-blue-400">
              Técnico en camino.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed mb-12 font-medium">
            Service especializado en bombas <span className="text-white">ROWA</span> y sistemas de presión. 
            Calidad certificada en tu puerta en menos de <span className="text-accent underline decoration-accent/30 underline-offset-8">60 minutos</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 mb-12">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-3 h-18 px-10 rounded-2xl bg-whatsapp text-whatsapp-foreground font-black text-xl shadow-[0_20px_50px_rgba(34,197,94,0.3)] hover:translate-y-[-4px] hover:brightness-110 active:translate-y-0 transition-all group"
            >
              <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" /> 
              WhatsApp Urgente
            </a>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-3 h-18 px-10 rounded-2xl bg-white/5 text-white font-bold text-xl border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-white/20 transition-all"
            >
              <Phone className="w-5 h-5" /> {CONTACT.phoneDisplay}
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 md:gap-6 py-8 border-t border-white/5">
            {[
              { icon: ShieldCheck, label: "Garantía", sub: "Por escrito" },
              { icon: Clock, label: "Rapidez", sub: "< 60 min" },
              { icon: Star, label: "Confianza", sub: "4.9/5 Rating" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <item.icon className="w-4 h-4 md:w-5 md:h-5 text-accent" />
                </div>
                <div>
                  <div className="text-xs md:text-sm font-bold text-white">{item.label}</div>
                  <div className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Image */}
        <div className="lg:col-span-5 relative animate-float-up order-1 lg:order-2" style={{ animationDelay: "0.2s" }}>
          <div className="absolute -inset-4 bg-gradient-to-tr from-accent/20 to-blue-500/20 blur-[80px] rounded-full animate-pulse" />
          
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 aspect-[4/3] lg:aspect-[4/5] group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-transparent to-transparent z-10" />
            <img
              src={heroImg}
              alt="Técnico SERVITEC trabajando en bomba ROWA"
              fetchpriority="high"
              loading="eager"
              className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
            />
            
            {/* Overlay Badge */}
            <div className="absolute bottom-6 left-6 right-6 z-20 p-6 rounded-3xl bg-slate-900/60 backdrop-blur-2xl border border-white/10 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center shadow-2xl shadow-accent/40 shrink-0">
                <ShieldCheck className="w-8 h-8 text-[#0a0c10]" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-white leading-tight">Especialistas Matriculados</div>
                <div className="text-sm font-bold text-accent tracking-wide uppercase text-[10px]">Certificación Oficial ROWA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

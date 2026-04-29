import { X, Check, ShieldCheck, Zap, HeartHandshake } from "lucide-react";

const pains = [
  "Te quedaste sin agua y nadie atiende el teléfono",
  "La presión bajó y la ducha es un goteo",
  "La bomba hace ruido raro o se prende y apaga",
  "Presupuestos inflados y reparaciones deficientes",
  "Tiempos de espera interminables para un service",
];
const solutions = [
  "Atendemos al instante 24/7 vía WhatsApp",
  "Recuperamos la presión normal hoy mismo",
  "Diagnóstico exacto con técnicos matriculados",
  "Garantía escrita y presupuesto sin sorpresas",
  "Llegamos a tu domicilio en menos de 60 min",
];

export const PainSolution = () => (
  <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
    <div className="container mx-auto px-4 relative">
      <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 reveal">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-[11px] font-bold tracking-[0.2em] text-primary uppercase mb-6">
          Diferencia SERVITEC
        </div>
        <h2 className="font-display font-extrabold text-4xl md:text-6xl text-primary leading-tight mb-6">
          Dejá de pelear con tu bomba. <br className="hidden md:block" />
          <span className="text-slate-400 font-medium">Nosotros nos encargamos.</span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto relative">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-xl border border-slate-100 z-10 hidden lg:grid place-items-center">
          <HeartHandshake className="w-8 h-8 text-accent" />
        </div>

        <div className="reveal bg-white border border-slate-100 rounded-[3rem] p-10 md:p-14 shadow-xl shadow-slate-200/50">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center">
              <X className="w-6 h-6 text-rose-500" />
            </div>
            <h3 className="font-display font-bold text-2xl text-slate-800 tracking-tight">El Problema</h3>
          </div>
          <ul className="space-y-6">
            {pains.map((p) => (
              <li key={p} className="flex gap-4 text-slate-500 font-medium">
                <div className="w-5 h-5 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3 text-rose-400" />
                </div>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal bg-primary border border-white/5 rounded-[3rem] p-10 md:p-14 shadow-2xl shadow-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px] -mr-32 -mt-32" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center border border-accent/20">
                <Check className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display font-bold text-2xl text-white tracking-tight">La Solución Premium</h3>
            </div>
            <ul className="space-y-6">
              {solutions.map((s) => (
                <li key={s} className="flex gap-4 text-white/80 font-medium">
                  <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-12 pt-8 border-t border-white/10 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-accent" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/50">Garantía</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/50">Urgencia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

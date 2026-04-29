import { useState } from "react";
import { ChevronRight, Droplets, Gauge, AlertTriangle, Zap, MessageCircle, ArrowLeft } from "lucide-react";
import { waLink } from "@/config/contact";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    id: 1,
    text: "¿Cuál es el problema principal?",
    options: [
      { label: "No tengo agua", icon: Droplets, next: 2 },
      { label: "Baja presión", icon: Gauge, next: 3 },
      { label: "Ruido extraño", icon: AlertTriangle, next: 4 },
      { label: "No arranca", icon: Zap, next: 5 },
    ]
  },
  {
    id: 2,
    text: "¿La bomba hace algún ruido al intentar prender?",
    options: [
      { label: "Hace un zumbido", next: "result", diag: "Posible capacitor o motor bloqueado.", msg: "Hola, mi bomba no tiene agua y solo zumba." },
      { label: "No hace nada", next: "result", diag: "Posible falla eléctrica o de tablero.", msg: "Hola, mi bomba no tiene agua y no hace ningún ruido." },
    ]
  },
  {
    id: 3,
    text: "¿La baja presión es en toda la casa?",
    options: [
      { label: "Sí, en todas las canillas", next: "result", diag: "Falla en la presurizadora o obstrucción principal.", msg: "Hola, tengo baja presión en toda la casa." },
      { label: "Solo en algunas", next: "result", diag: "Posible problema de cañería o filtros.", msg: "Hola, tengo baja presión solo en algunas canillas." },
    ]
  },
  {
    id: 4,
    text: "¿Qué tipo de ruido hace?",
    options: [
      { label: "Golpeteo metálico", next: "result", diag: "Posible rotura de rodamientos o impulsor.", msg: "Hola, mi bomba hace un golpeteo metálico." },
      { label: "Vibración fuerte", next: "result", diag: "Posible desbalanceo o anclaje flojo.", msg: "Hola, mi bomba vibra muchísimo." },
    ]
  },
  {
    id: 5,
    text: "¿Saltó la térmica o el disyuntor?",
    options: [
      { label: "Sí, saltó la luz", next: "result", diag: "Cortocircuito interno o motor quemado.", msg: "Hola, mi bomba hizo saltar la térmica." },
      { label: "No, simplemente no prende", next: "result", diag: "Falla en el automático o presóstato.", msg: "Hola, mi bomba no arranca pero no saltó la luz." },
    ]
  }
];

export const DiagnosisWidget = () => {
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState<number[]>([]);
  const [result, setResult] = useState<{ diag: string; msg: string } | null>(null);

  const handleOption = (option: any) => {
    if (option.next === "result") {
      setResult({ diag: option.diag, msg: option.msg });
    } else {
      setHistory([...history, step]);
      setStep(option.next);
    }
  };

  const goBack = () => {
    const prevStep = history.pop();
    if (prevStep) {
      setStep(prevStep);
      setHistory([...history]);
      setResult(null);
    }
  };

  const currentQuestion = questions.find(q => q.id === step);

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-12 reveal">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mb-4">
            Diagnóstico Rápido
          </h2>
          <p className="text-white/50">Identificá el problema en 30 segundos y recibí asesoramiento.</p>
        </div>

        <div className="glass-dark rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                    {currentQuestion?.text}
                  </h3>
                  {history.length > 0 && (
                    <button onClick={goBack} className="text-white/40 hover:text-white transition-colors flex items-center gap-1 text-sm">
                      <ArrowLeft className="w-4 h-4" /> Volver
                    </button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {currentQuestion?.options.map((opt: any) => (
                    <button
                      key={opt.label}
                      onClick={() => handleOption(opt)}
                      className="group flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-accent/10 hover:border-accent/40 transition-all text-left"
                    >
                      {opt.icon && (
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                          <opt.icon className="w-5 h-5 text-accent" />
                        </div>
                      )}
                      <span className="font-bold text-white/80 group-hover:text-white transition-colors">{opt.label}</span>
                      <ChevronRight className="w-5 h-5 ml-auto text-white/20 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 rounded-3xl bg-accent/20 flex items-center justify-center mx-auto mb-8">
                  <MessageCircle className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">¡Diagnóstico completado!</h3>
                <p className="text-accent font-bold text-xl mb-6">{result.diag}</p>
                <p className="text-white/60 mb-10 max-w-md mx-auto">
                  Necesitamos revisar el equipo para confirmar. Un técnico puede estar en camino ahora mismo.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={waLink(result.msg)}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center justify-center gap-3 h-16 px-10 rounded-2xl bg-whatsapp text-whatsapp-foreground font-bold text-lg shadow-xl hover:scale-105 transition-transform"
                  >
                    <MessageCircle className="w-6 h-6" /> Enviar diagnóstico
                  </a>
                  <button
                    onClick={() => { setStep(1); setHistory([]); setResult(null); }}
                    className="h-16 px-10 rounded-2xl bg-white/5 text-white/60 font-bold hover:bg-white/10 transition-all"
                  >
                    Reiniciar
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

import { Phone, MessageCircle, ShieldCheck, Clock, MapPin } from "lucide-react";
import { CONTACT, waLink } from "@/config/contact";
import logo from "@/assets/servitec-logo.svg";

export const Footer = () => (
  <footer className="bg-slate-950 text-white pt-20 pb-32 md:pb-12 border-t border-white/5 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -mr-48 -mt-48" />
    
    <div className="container mx-auto px-4 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <img src={logo} alt="Logo" className="w-10 h-10 rounded-full border border-white/10 p-1 bg-slate-900" />
            <span className="font-display font-extrabold text-2xl tracking-tighter">{CONTACT.brand}</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Especialistas en service y reparación urgente de bombas de agua y presurizadoras. 
            Calidad garantizada con técnicos matriculados.
          </p>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
              <ShieldCheck className="w-5 h-5 text-accent" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
              <Clock className="w-5 h-5 text-accent" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
              <MapPin className="w-5 h-5 text-accent" />
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-6">Nuestros Servicios</h4>
          <ul className="space-y-4 text-slate-400 text-sm font-medium">
            <li className="hover:text-accent transition-colors cursor-pointer">Reparación de Bombas</li>
            <li className="hover:text-accent transition-colors cursor-pointer">Service Oficial ROWA</li>
            <li className="hover:text-accent transition-colors cursor-pointer">Sistemas Presurizadores</li>
            <li className="hover:text-accent transition-colors cursor-pointer">Instalación de Tanques</li>
            <li className="hover:text-accent transition-colors cursor-pointer">Mantenimiento Preventivo</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-6">Zonas de Atención</h4>
          <ul className="space-y-4 text-slate-400 text-sm font-medium">
            <li>CABA (Toda la Capital)</li>
            <li>Zona Norte (V. López a Pilar)</li>
            <li>Zona Sur (Avellaneda a Quilmes)</li>
            <li>Zona Oeste (Morón a Moreno)</li>
            <li className="text-accent">Atención Urgente 24 hs</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-6">Contacto Directo</h4>
          <div className="flex flex-col gap-4">
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-accent/10 hover:border-accent/20 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Llamada Directa</div>
                <div className="text-white font-bold group-hover:text-accent transition-colors">{CONTACT.phoneDisplay}</div>
              </div>
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-3 p-4 rounded-2xl bg-whatsapp/10 border border-whatsapp/20 hover:bg-whatsapp/20 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-whatsapp flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-whatsapp/60 uppercase tracking-widest">WhatsApp 24 hs</div>
                <div className="text-white font-bold group-hover:text-whatsapp transition-colors">Enviar Mensaje</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-xs font-medium">
          © {new Date().getFullYear()} {CONTACT.brand}. Todos los derechos reservados.
        </p>
        <div className="flex gap-8 text-slate-500 text-xs font-bold uppercase tracking-widest">
          <span className="hover:text-white cursor-pointer transition-colors">Términos</span>
          <span className="hover:text-white cursor-pointer transition-colors">Privacidad</span>
          <span className="hover:text-white cursor-pointer transition-colors">SLA 24/7</span>
        </div>
      </div>
    </div>
  </footer>
);

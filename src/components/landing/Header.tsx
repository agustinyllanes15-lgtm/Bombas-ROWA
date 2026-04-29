import { Phone, MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";
import { CONTACT, waLink } from "@/config/contact";
import logo from "@/assets/servitec-logo.svg";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#servicios", label: "Servicios" },
    { href: "#zonas", label: "Zonas" },
    { href: "#opiniones", label: "Opiniones" },
    { href: "#faq", label: "FAQ" },
    { href: "#contacto", label: "Contacto" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-primary/95 backdrop-blur-md supports-[backdrop-filter]:bg-primary/80 border-b border-white/5">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute -inset-1 bg-accent/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
            <img
              src={logo}
              alt="SERVITEC logo"
              className="relative h-11 w-11 md:h-12 md:w-12 rounded-full border border-white/10 bg-slate-950 p-1 object-contain transition-transform group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg md:text-xl tracking-tight text-white leading-none">
              {CONTACT.brand}
            </span>
            <span className="text-[10px] text-accent font-bold tracking-[0.2em] uppercase mt-0.5">
              Service Premium
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a 
              key={l.href} 
              href={l.href} 
              className="text-sm font-semibold text-white/70 hover:text-accent transition-all hover:translate-y-[-1px]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="hidden md:inline-flex items-center gap-2 px-5 h-11 rounded-full bg-whatsapp text-whatsapp-foreground font-bold text-sm hover:scale-[1.02] hover:brightness-110 active:scale-95 transition-all shadow-cta"
          >
            <MessageCircle className="w-4.5 h-4.5" /> WhatsApp
          </a>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-accent text-accent-foreground font-bold text-sm hover:scale-[1.02] hover:brightness-110 active:scale-95 transition-all shadow-cta"
          >
            <Phone className="w-4.5 h-4.5" /> <span className="hidden sm:inline">Llamar ahora</span><span className="sm:hidden">Llamar</span>
          </a>
          <button
            aria-label="Menú"
            onClick={() => setOpen(!open)}
            className="lg:hidden ml-1 w-10 h-10 grid place-items-center text-white hover:bg-white/5 rounded-full transition-colors"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden bg-primary border-t border-white/10 px-4 py-3 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2 text-white/85 hover:text-accent text-sm font-medium"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

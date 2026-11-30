import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Linkedin,
  Facebook,
  Phone,
  Mail,
} from 'lucide-react';
import { BrandLogo } from './Navbar';

interface FooterProps {
  onOpenEvaluation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEvaluation }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();

    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200/80 pt-16 pb-12 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Newsletter / Advisory Strip */}
        <div className="bg-[#F5F7FA] rounded-3xl p-8 sm:p-10 mb-16 border border-slate-200/80 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
              Notas Prácticas · Todo el Perú
            </span>

            <h4 className="text-xl sm:text-2xl font-bold text-[#101C32] mt-1 mb-2 font-display">
              Consejos de respaldo, seguridad y continuidad
            </h4>

            <p className="text-sm text-slate-500">
              Reciba recomendaciones claras y periódicas para proteger la información y operación de su empresa en todo el Perú.
            </p>
          </div>

          <div className="w-full lg:w-auto">
            {subscribed ? (
              <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-5 py-3 rounded-xl border border-emerald-200">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm font-medium">
                  Listo, registramos su correo. ¡Gracias!
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2 max-w-md w-full"
              >
                <input
                  type="email"
                  required
                  placeholder="tu.correo@empresa.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] text-slate-800 placeholder-slate-400 min-w-[260px]"
                />

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#102A56] hover:bg-[#176BFF] text-white text-sm font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer"
                >
                  Suscribirme
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200/80">

          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              to="/"
              aria-label="DSI Cybersecurity — Inicio"
              className="inline-flex items-center"
            >
              <BrandLogo className="!h-14 sm:!h-16 !max-w-[300px]" />
            </Link>

            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Soluciones de ciberseguridad, respaldo de datos, protección de
              equipos y continuidad operativa para empresas en todo el Perú.
            </p>

            {/* Social Media */}
            <div className="pt-2 flex items-center gap-3 text-slate-400">

              {/* Facebook */}
              <a
                href="https://www.facebook.com/profile.php?id=61584735741182"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center hover:text-[#176BFF] hover:border-[#176BFF]/50 transition-colors"
                aria-label="Facebook de DSI Cybersecurity"
              >
                <Facebook className="w-4 h-4" />
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@dsisac"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center hover:text-[#176BFF] hover:border-[#176BFF]/50 transition-colors"
                aria-label="TikTok de DSI Cybersecurity"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19.59 6.69a5.59 5.59 0 0 1-4.47-4.47V1h-3.4v14.1a3.02 3.02 0 1 1-3.02-3.02c.3 0 .6.05.87.14V8.76a6.42 6.42 0 0 0-.87-.06 6.42 6.42 0 1 0 6.42 6.42V7.9a8.98 8.98 0 0 0 4.47 1.19V5.7c-.14 0-.28 0-.42-.01z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/dsisac-f%C3%A1brica-de-software-810b913aa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center hover:text-[#176BFF] hover:border-[#176BFF]/50 transition-colors"
                aria-label="LinkedIn de DSI Cybersecurity"
              >
                <Linkedin className="w-4 h-4" />
              </a>

            </div>
          </div>

          {/* Soluciones */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#101C32]">
              Soluciones
            </h5>

            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/soluciones/proteccion-informacion"
                  className="hover:text-[#176BFF] transition-colors"
                >
                  Protección y respaldo
                </Link>
              </li>

              <li>
                <Link
                  to="/soluciones/ciberseguridad"
                  className="hover:text-[#176BFF] transition-colors"
                >
                  Seguridad informática
                </Link>
              </li>

              <li>
                <Link
                  to="/soluciones/continuidad"
                  className="hover:text-[#176BFF] transition-colors"
                >
                  Continuidad operativa
                </Link>
              </li>

              <li>
                <Link
                  to="/soluciones/gestion-seguridad"
                  className="hover:text-[#176BFF] transition-colors"
                >
                  Gestión de seguridad
                </Link>
              </li>
            </ul>
          </div>

          {/* Navegación */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#101C32]">
              Navegación
            </h5>

            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="hover:text-[#176BFF] transition-colors"
                >
                  Inicio
                </Link>
              </li>

              <li>
                <Link
                  to="/nosotros"
                  className="hover:text-[#176BFF] transition-colors"
                >
                  Nosotros
                </Link>
              </li>

              <li>
                <Link
                  to="/soluciones"
                  className="hover:text-[#176BFF] transition-colors"
                >
                  Soluciones
                </Link>
              </li>

              <li>
                <Link
                  to="/sectores"
                  className="hover:text-[#176BFF] transition-colors"
                >
                  Soluciones por rubro
                </Link>
              </li>

              <li>
                <Link
                  to="/contacto"
                  className="hover:text-[#176BFF] transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto & Solicitud */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#101C32]">
              Atención en todo el Perú
            </h5>

            <p className="text-xs text-slate-500 leading-relaxed">
              Solicite una revisión de respaldos, equipos y continuidad para su
              negocio en todo el Perú.
            </p>

            {/* Contact Phone / WhatsApp */}
            <div>
              <a
                href="https://wa.me/51942635004?text=Hola%2C%20quisiera%20solicitar%20informaci%C3%B3n%20sobre%20ciberseguridad%20para%20mi%20empresa."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#101C32] hover:text-[#176BFF] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#176BFF]" />
                <span>+51 942 635 004</span>
              </a>
            </div>

            {/* Corporate Email */}
            <div>
              <a
                href="mailto:ventas@dsi-cybersecurity.com"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-[#176BFF] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#176BFF] shrink-0" />
                <span>ventas@dsi-cybersecurity.com</span>
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenEvaluation}
              className="mt-1 inline-flex items-center gap-2 text-xs font-semibold text-[#176BFF] hover:text-[#1258d4] group cursor-pointer"
            >
              <span>Solicitar una revisión</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Terms */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} DSI CYBERSECURITY. Todos los derechos reservados.
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link to="/contacto" className="hover:text-slate-600 transition-colors">
              Privacidad de la Información
            </Link>
            <span>·</span>
            <Link to="/contacto" className="hover:text-slate-600 transition-colors">
              Términos del Servicio
            </Link>
            <span>·</span>
            <Link to="/nosotros" className="hover:text-slate-600 transition-colors">
              Confidencialidad
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
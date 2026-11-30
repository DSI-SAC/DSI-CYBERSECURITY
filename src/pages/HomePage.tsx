import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Server,
  ChevronDown,
  Building2,
  Factory,
  Briefcase,
  Truck,
  CheckCircle2,
  PhoneCall,
  Activity
} from 'lucide-react';
import {
  SOLUTIONS_DATA,
  WORK_PROCESS_STEPS,
  SECTORS_DATA,
  FAQS_DATA
} from '../data/content';
import { BlurText } from '../components/animations/BlurText';
import { RevealImage } from '../components/animations/RevealImage';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';
import { PageTransition } from '../components/animations/PageTransition';

interface HomePageProps {
  onOpenEvaluation: (solution?: string) => void;
}

const HOME_IMAGES = {
  hero: '/assets/images/proteccion-info-home.jpg',
  infoProtection: '/assets/images/proteccion-info-home.jpg',
  clearWay: '/assets/images/forma-clara.jpg',
  operationalContinuity: '/assets/images/continuidad-operativa.jpg',
  itSecurity: '/assets/images/seguridad-informatica.jpg',
  businessContinuity: '/assets/images/continuidad-negocio.jpg',
  securityManagement: '/assets/images/gestion-seguridad.jpg',
};

const SOLUTION_CARD_IMAGES: Record<string, string> = {
  'proteccion-informacion': HOME_IMAGES.infoProtection,
};

const handleImgFallback = (fallbackSrc: string) => (
  e: React.SyntheticEvent<HTMLImageElement>
) => {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = fallbackSrc;
};

export const HomePage: React.FC<HomePageProps> = ({ onOpenEvaluation }) => {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    document.title = 'Ciberseguridad para Empresas en todo el Perú | DSI Cybersecurity';

    const pageDescription =
      'Soluciones prácticas de ciberseguridad para empresas en todo el Perú: respaldo de datos, protección de equipos, continuidad operativa y control de accesos.';
    const canonicalUrl = `${window.location.origin}/`;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', pageDescription);

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonicalUrl);
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const getSectorIcon = (iconName: string) => {
    switch (iconName) {
      case 'Store':
        return <Building2 className="w-5 h-5 text-[#176BFF]" />;
      case 'Factory':
        return <Factory className="w-5 h-5 text-[#176BFF]" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-[#176BFF]" />;
      case 'Truck':
        return <Truck className="w-5 h-5 text-[#176BFF]" />;
      case 'Server':
      default:
        return <Server className="w-5 h-5 text-[#176BFF]" />;
    }
  };

  return (
    <PageTransition>
      <div className="w-full overflow-hidden bg-white">
        <section className="relative pt-6 pb-20 md:pt-10 md:pb-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden min-h-[620px] lg:min-h-[700px] flex flex-col justify-between shadow-2xl border border-slate-800/40">
              <div className="absolute inset-0 z-0">
                <motion.img
                  src={HOME_IMAGES.hero}
                  alt="Ciberseguridad para empresas en todo el Perú e infraestructura de datos DSI Cybersecurity"
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  onError={handleImgFallback(HOME_IMAGES.clearWay)}
                  className="w-full h-full object-cover object-center filter brightness-95 contrast-105 will-change-transform"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C32] via-[#101C32]/75 to-[#101C32]/35" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#101C32]/90 via-[#101C32]/60 to-transparent" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="relative z-10 p-6 sm:p-10 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-blue-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono">DSI CYBERSECURITY · TODO EL PERÚ</span>
                </div>

                <div className="hidden sm:flex items-center gap-6 text-xs text-slate-300 font-mono">
                  <span>Protección de Información</span>
                  <span>·</span>
                  <span>Continuidad de Negocio</span>
                  <span>·</span>
                  <span>Cifrado AES-256</span>
                </div>
              </motion.div>

              <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-8 max-w-4xl space-y-6">
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.9, delay: 0.25 }}
                    className="text-xs font-bold uppercase tracking-wider text-blue-300"
                  >
                    Ciberseguridad y Continuidad Operativa en todo el Perú
                  </motion.div>

                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.06] font-display">
                    <BlurText
                      text="Ciberseguridad para empresas en todo el Perú y continuidad de"
                      as="span"
                      animateOnMount
                      delay={0.3}
                      duration={1.3}
                      stagger={0.05}
                    />
                    <motion.span
                      initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{
                        duration: 1.1,
                        delay: 0.85,
                        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
                      }}
                      className="italic-serif text-blue-300 inline-block"
                    >
                      negocio.
                    </motion.span>
                  </h1>

                  <motion.p
                    initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1.05, delay: 0.95, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    className="text-lg sm:text-xl text-slate-200 max-w-2xl leading-relaxed font-light"
                  >
                    Protegemos la información de su empresa y ayudamos a mantener su operación activa en todo el Perú con respaldo de datos, defensa de equipos y continuidad práctica.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 1.15, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-md"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOpenEvaluation('general')}
                    className="px-8 py-4 bg-[#176BFF] hover:bg-[#1258d4] text-white font-bold text-sm rounded-xl transition-colors shadow-lg shadow-[#176BFF]/30 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Hablemos de seguridad</span>
                  </motion.button>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/soluciones"
                      className="w-full sm:w-auto px-8 py-4 bg-white/15 hover:bg-white/25 text-white font-semibold text-sm rounded-xl backdrop-blur-md border border-white/25 transition-colors text-center flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Conocer soluciones</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 1.35 }}
                className="relative z-10 p-6 sm:p-10 border-t border-white/10 bg-black/30 backdrop-blur-md"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Protección de Información</div>
                    <div className="text-sm sm:text-base font-bold font-mono text-white mt-0.5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Cifrado y Respaldo</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Respaldo Protegido</div>
                    <div className="text-sm sm:text-base font-bold font-mono text-white mt-0.5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Copias Inmutables</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Continuidad Operativa</div>
                    <div className="text-sm sm:text-base font-bold font-mono text-white mt-0.5 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-[#176BFF]" />
                      <span>Recuperación a Medida</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Cobertura Nacional</div>
                    <div className="text-sm sm:text-base font-bold font-mono text-emerald-400 mt-0.5 flex items-center gap-2">
                      <span>Todo el Perú</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <ScrollReveal delay={0.05}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                  Protección digital empresarial
                </span>
              </ScrollReveal>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101C32] mt-2 font-display">
                <BlurText
                  text="Protección de información y continuidad operativa."
                  italicWord="continuidad operativa."
                  italicClassName="italic-serif text-[#176BFF]"
                />
              </h2>

              <ScrollReveal delay={0.2}>
                <p className="text-base sm:text-lg text-slate-500 mt-4 leading-relaxed">
                  Implementamos soluciones prácticas de ciberseguridad, respaldo de datos y continuidad operativa para empresas en todo el Perú, cuidando lo que sostiene su negocio día a día.
                </p>
              </ScrollReveal>
            </div>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" staggerDelay={0.12}>
              <StaggerItem>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group space-y-3 p-5 rounded-2xl transition-all border border-transparent hover:border-slate-200/80 hover:bg-[#F8FAFC]"
                >
                  <div className="text-3xl font-mono font-extrabold text-[#176BFF]">01</div>
                  <h3 className="text-xl font-bold text-[#101C32] font-display group-hover:text-[#176BFF] transition-colors">
                    Información protegida
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Copias locales y en nube cifradas con políticas de inmutabilidad frente a cifrado malicioso o borrado.
                  </p>
                  <div className="pt-2 text-xs font-semibold text-slate-400 group-hover:text-[#176BFF] transition-colors flex items-center gap-1.5">
                    <span>Respaldo inmutable</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group space-y-3 p-5 rounded-2xl transition-all border border-transparent hover:border-slate-200/80 hover:bg-[#F8FAFC]"
                >
                  <div className="text-3xl font-mono font-extrabold text-[#176BFF]">02</div>
                  <h3 className="text-xl font-bold text-[#101C32] font-display group-hover:text-[#176BFF] transition-colors">
                    Riesgos controlados
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Controles preventivos en equipos, redes y servidores para frenar amenazas y accesos indebidos.
                  </p>
                  <div className="pt-2 text-xs font-semibold text-slate-400 group-hover:text-[#176BFF] transition-colors flex items-center gap-1.5">
                    <span>Defensa práctica</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group space-y-3 p-5 rounded-2xl transition-all border border-transparent hover:border-slate-200/80 hover:bg-[#F8FAFC]"
                >
                  <div className="text-3xl font-mono font-extrabold text-[#176BFF]">03</div>
                  <h3 className="text-xl font-bold text-[#101C32] font-display group-hover:text-[#176BFF] transition-colors">
                    Sistemas preparados
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Respaldo y pasos claros de recuperación para volver a operar rápido tras una falla o incidente.
                  </p>
                  <div className="pt-2 text-xs font-semibold text-slate-400 group-hover:text-[#176BFF] transition-colors flex items-center gap-1.5">
                    <span>Recuperación ágil</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group space-y-3 p-5 rounded-2xl transition-all border border-transparent hover:border-slate-200/80 hover:bg-[#F8FAFC]"
                >
                  <div className="text-3xl font-mono font-extrabold text-[#176BFF]">04</div>
                  <h3 className="text-xl font-bold text-[#101C32] font-display group-hover:text-[#176BFF] transition-colors">
                    Negocios resilientes
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Orden en accesos, permisos y pautas internas para sostener la continuidad del negocio.
                  </p>
                  <div className="pt-2 text-xs font-semibold text-slate-400 group-hover:text-[#176BFF] transition-colors flex items-center gap-1.5">
                    <span>Control y orden</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </motion.div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        <section id="soluciones" className="py-20 md:py-32 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <ScrollReveal delay={0.05}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                  Soluciones en todo el Perú
                </span>
              </ScrollReveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101C32] mt-2 mb-4 font-display">
                <BlurText
                  text="Soluciones de ciberseguridad para empresas."
                  italicWord="empresas."
                  italicClassName="italic-serif text-[#176BFF]"
                />
              </h2>
              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Proteja la información, los equipos y la operación de su empresa en todo el Perú con respaldo de datos, seguridad informática, continuidad de negocio y gestión de seguridad.
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {SOLUTIONS_DATA.map((sol, idx) => {
                const cardImageSrc = SOLUTION_CARD_IMAGES[sol.id] || sol.image;

                return (
                  <ScrollReveal key={sol.id} delay={idx * 0.1} yOffset={30}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl transition-shadow duration-300 flex flex-col justify-between h-full"
                    >
                      <div>
                        <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                          <motion.img
                            src={cardImageSrc}
                            alt={sol.imageAlt || sol.title}
                            onError={handleImgFallback(HOME_IMAGES.operationalContinuity)}
                            className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out filter brightness-95"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                          <div className="absolute top-4 left-4">
                            <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-semibold text-white">
                              {sol.badge}
                            </span>
                          </div>

                          <div className="absolute bottom-4 left-6 right-6 text-white">
                            <h3 className="text-2xl font-bold font-display leading-tight mb-1">
                              {sol.title}
                            </h3>
                            <p className="text-xs text-slate-200 line-clamp-1 font-light">
                              {sol.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="p-6 sm:p-8">
                          <p className="text-sm text-slate-600 leading-relaxed mb-6">
                            {sol.shortDesc}
                          </p>

                          <div className="grid grid-cols-2 gap-3 py-4 border-y border-slate-100 text-xs">
                            <div>
                              <span className="text-slate-400 font-mono block">{sol.keyMetrics[0]?.label || 'Enfoque Principal'}</span>
                              <span className="font-bold text-[#101C32]">{sol.keyMetrics[0]?.value || 'Protección Activa'}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 font-mono block">{sol.keyMetrics[1]?.label || 'Cobertura'}</span>
                              <span className="font-bold text-[#176BFF]">{sol.keyMetrics[1]?.value || 'Infraestructura TI'}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="px-6 pb-6 sm:px-8 sm:pb-8 flex items-center justify-between">
                        <Link
                          to={`/soluciones/${sol.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#102A56] group-hover:text-[#176BFF] transition-colors"
                        >
                          <span>Conocer solución</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => onOpenEvaluation(sol.slug)}
                          className="text-xs text-slate-500 hover:text-slate-900 font-medium py-1.5 px-3 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          Solicitar diagnóstico
                        </button>
                      </div>
                    </motion.div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-[#101C32] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <ScrollReveal delay={0.05}>
                <span className="text-xs font-mono uppercase tracking-widest text-[#176BFF]">
                  Cómo trabajamos en todo el Perú
                </span>
              </ScrollReveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-2 mb-4 font-display">
                <BlurText
                  text="Una forma clara de proteger su empresa."
                  italicWord="proteger su empresa."
                  italicClassName="italic-serif text-blue-300"
                />
              </h2>
              <ScrollReveal delay={0.15}>
                <p className="text-base text-slate-300 leading-relaxed">
                  Revisamos sus equipos, respaldos y puntos expuestos para proponer medidas prácticas que protejan su información y mantengan la operación en marcha en todo el Perú.
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 relative">
                <RevealImage
                  src={HOME_IMAGES.clearWay}
                  alt="Forma clara de proteger su empresa en todo el Perú - DSI Cybersecurity"
                  variant="clip"
                  containerClassName="rounded-3xl shadow-2xl border border-slate-700/60 min-h-[460px] lg:min-h-[580px] relative"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C32] via-[#101C32]/40 to-transparent pointer-events-none rounded-3xl" />

                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-6 left-6 right-6 bg-black/50 backdrop-blur-md rounded-2xl p-5 border border-white/10 text-white z-10"
                >
                  <div className="text-xs font-mono text-emerald-400 mb-1">Paso a paso DSI</div>
                  <div className="text-sm font-bold font-display">
                    {WORK_PROCESS_STEPS[activeStep].title} — Fase {WORK_PROCESS_STEPS[activeStep].step}
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    {WORK_PROCESS_STEPS[activeStep].details}
                  </div>
                </motion.div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                {WORK_PROCESS_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.step}
                    onClick={() => setActiveStep(idx)}
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.2 }}
                    className={`cursor-pointer p-6 rounded-2xl transition-all border ${activeStep === idx
                      ? 'bg-slate-900/90 border-[#176BFF] shadow-lg shadow-[#176BFF]/15'
                      : 'bg-transparent border-slate-800 hover:bg-slate-900/40 hover:border-slate-700'
                      }`}
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-2xl font-mono font-extrabold text-[#176BFF]">
                        {step.step}.
                      </span>
                      <h3 className="text-xl font-bold text-white font-display">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed ml-10">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden min-h-[580px] lg:min-h-[640px] flex flex-col justify-between p-8 sm:p-12 lg:p-16 shadow-2xl border border-slate-800/40">
              <div className="absolute inset-0 z-0">
                <motion.img
                  src={HOME_IMAGES.operationalContinuity}
                  alt="Continuidad operativa y respaldo de datos para empresas en todo el Perú"
                  initial={{ scale: 1.06 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  onError={handleImgFallback(HOME_IMAGES.businessContinuity)}
                  className="w-full h-full object-cover object-center filter brightness-90 contrast-105 will-change-transform"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C32] via-[#101C32]/70 to-[#101C32]/40" />
              </div>

              <div className="relative z-10 max-w-3xl">
                <ScrollReveal delay={0.05}>
                  <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono text-blue-200 mb-4">
                    Continuidad operativa y respaldo de datos
                  </span>
                </ScrollReveal>

                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.08]">
                  <BlurText
                    text="Continuidad de negocio ante cualquier incidente."
                    italicWord="cualquier incidente."
                    italicClassName="italic-serif text-blue-300"
                  />
                </h2>

                <ScrollReveal delay={0.2}>
                  <p className="text-base sm:text-lg text-slate-200 mt-4 max-w-xl leading-relaxed font-light">
                    Prepare su empresa en todo el Perú frente a fallos tecnológicos, pérdida de archivos e incidentes digitales con respaldos confiables y pasos claros de recuperación.
                  </p>
                </ScrollReveal>
              </div>

              <StaggerContainer className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 pt-10" staggerDelay={0.12}>
                <StaggerItem>
                  <motion.div
                    whileHover={{ y: -4, borderColor: 'rgba(255,255,255,0.3)' }}
                    className="bg-black/50 backdrop-blur-xl rounded-2xl p-6 border border-white/15 text-white space-y-2 transition-colors"
                  >
                    <div className="text-xs font-mono text-emerald-400">01 · DEFENSA ACTIVA</div>
                    <h3 className="text-lg font-bold font-display">Prevención</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Controles prácticos para reducir vulnerabilidades, frenar amenazas y cuidar los equipos de su empresa.
                    </p>
                  </motion.div>
                </StaggerItem>

                <StaggerItem>
                  <motion.div
                    whileHover={{ y: -4, borderColor: 'rgba(255,255,255,0.3)' }}
                    className="bg-black/50 backdrop-blur-xl rounded-2xl p-6 border border-white/15 text-white space-y-2 transition-colors"
                  >
                    <div className="text-xs font-mono text-blue-300">02 · RESPALDO SEGURO</div>
                    <h3 className="text-lg font-bold font-display">Respaldo</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Copias de seguridad locales y en nube para proteger y recuperar sus datos y archivos importantes.
                    </p>
                  </motion.div>
                </StaggerItem>

                <StaggerItem>
                  <motion.div
                    whileHover={{ y: -4, borderColor: 'rgba(255,255,255,0.3)' }}
                    className="bg-black/50 backdrop-blur-xl rounded-2xl p-6 border border-white/15 text-white space-y-2 transition-colors"
                  >
                    <div className="text-xs font-mono text-emerald-400">03 · RECUPERACIÓN</div>
                    <h3 className="text-lg font-bold font-display">Continuidad</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Pasos definidos para restablecer sistemas clave rápido y reducir el tiempo detenido ante una falla.
                    </p>
                  </motion.div>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-20">
              <ScrollReveal delay={0.05}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                  Protección de información y sistemas
                </span>
              </ScrollReveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101C32] mt-2 mb-4 font-display">
                <BlurText
                  text="Una base clara. Capas útiles de protección."
                  italicWord="protección."
                  italicClassName="italic-serif text-[#176BFF]"
                />
              </h2>
              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Integramos respaldo de datos, defensa en equipos y orden en accesos para proteger la información de su empresa en todo el Perú sin complicar la operación.
                </p>
              </ScrollReveal>
            </div>

            <div className="space-y-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6">
                  <RevealImage
                    src={HOME_IMAGES.itSecurity}
                    alt="Seguridad informática y protección de equipos para empresas en todo el Perú - DSI Cybersecurity"
                    variant="parallax"
                    containerClassName="rounded-3xl shadow-xl border border-slate-200 h-80 sm:h-96"
                  />
                </div>
                <div className="lg:col-span-6 space-y-4">
                  <ScrollReveal delay={0.1}>
                    <span className="text-xs font-mono font-bold text-[#176BFF] uppercase tracking-wider">
                      Pilar 01
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#101C32] font-display mt-1">
                      Protección de información y sistemas
                    </h3>
                    <p className="text-base text-slate-600 leading-relaxed mt-2">
                      Cuidamos computadoras, servidores y correo corporativo para ayudar a prevenir malware, ransomware, fraudes digitales y accesos indebidos en el día a día.
                    </p>
                    <div className="pt-3 flex items-center gap-2 text-xs font-semibold text-[#176BFF]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Prevención y contención práctica</span>
                    </div>
                  </ScrollReveal>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6 order-2 lg:order-1 space-y-4">
                  <ScrollReveal delay={0.1}>
                    <span className="text-xs font-mono font-bold text-[#176BFF] uppercase tracking-wider">
                      Pilar 02
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#101C32] font-display mt-1">
                      Continuidad de negocio
                    </h3>
                    <p className="text-base text-slate-600 leading-relaxed mt-2">
                      Combinamos copias de seguridad protegidas y planes de recuperación claros para que su empresa pueda volver a operar rápido tras una falla o incidente.
                    </p>
                    <div className="pt-3 flex items-center gap-2 text-xs font-semibold text-[#176BFF]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Respaldo de datos y recuperación ágil</span>
                    </div>
                  </ScrollReveal>
                </div>
                <div className="lg:col-span-6 order-1 lg:order-2">
                  <RevealImage
                    src={HOME_IMAGES.businessContinuity}
                    alt="Continuidad de negocio y respaldo de datos en todo el Perú - DSI Cybersecurity"
                    variant="parallax"
                    containerClassName="rounded-3xl shadow-xl border border-slate-200 h-80 sm:h-96"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6">
                  <RevealImage
                    src={HOME_IMAGES.securityManagement}
                    alt="Gestión de seguridad y control de accesos para empresas en todo el Perú - DSI Cybersecurity"
                    variant="parallax"
                    containerClassName="rounded-3xl shadow-xl border border-slate-200 h-80 sm:h-96"
                  />
                </div>
                <div className="lg:col-span-6 space-y-4">
                  <ScrollReveal delay={0.1}>
                    <span className="text-xs font-mono font-bold text-[#176BFF] uppercase tracking-wider">
                      Pilar 03
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#101C32] font-display mt-1">
                      Seguridad adaptable a su crecimiento
                    </h3>
                    <p className="text-base text-slate-600 leading-relaxed mt-2">
                      Ajustamos las soluciones a la realidad y presupuesto de su empresa en todo el Perú, avanzando por etapas cuando sume más equipos, usuarios o sedes.
                    </p>
                    <div className="pt-3 flex items-center gap-2 text-xs font-semibold text-[#176BFF]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Escala ordenada sin gastos excesivos</span>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <ScrollReveal delay={0.05}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                  Ciberseguridad por rubro en todo el Perú
                </span>
              </ScrollReveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101C32] mt-2 mb-4 font-display">
                <BlurText
                  text="Soluciones adaptadas a cada rubro de negocio."
                  italicWord="negocio."
                  italicClassName="italic-serif text-[#176BFF]"
                />
              </h2>
              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Adaptamos la protección de información y respaldo a las necesidades cotidianas de cada rubro en todo el Perú, sin complejidades innecesarias.
                </p>
              </ScrollReveal>
            </div>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
              {SECTORS_DATA.map((sector) => (
                <StaggerItem key={sector.id}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="group p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200/80 hover:border-[#176BFF] transition-colors hover:shadow-xl flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        {getSectorIcon(sector.icon)}
                      </div>

                      <h3 className="text-xl font-bold text-[#101C32] mb-2 font-display">
                        {sector.name}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {sector.description}
                      </p>

                      <div className="space-y-3 pt-4 border-t border-slate-200/60 text-xs">
                        <div>
                          <span className="font-semibold text-slate-700 block mb-0.5">Riesgo habitual:</span>
                          <span className="text-slate-500">{sector.threatScenario}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#176BFF] block mb-0.5">Cómo lo resolvemos:</span>
                          <span className="text-slate-600">{sector.solutionApproach}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 mt-4">
                      <Link
                        to="/sectores"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102A56] group-hover:text-[#176BFF] transition-colors"
                      >
                        <span>Ver detalles del rubro</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                      </Link>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-[#F8FAFC] border-t border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <ScrollReveal delay={0.05}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                  Claridad y Criterio
                </span>
              </ScrollReveal>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C32] mt-2 mb-3 font-display">
                <BlurText
                  text="Preguntas Frecuentes."
                  italicWord="Frecuentes."
                  italicClassName="italic-serif text-[#176BFF]"
                />
              </h2>
              <ScrollReveal delay={0.15}>
                <p className="text-sm sm:text-base text-slate-600">
                  Respuestas directas sobre respaldo de datos, protección de equipos y continuidad para empresas en todo el Perú.
                </p>
              </ScrollReveal>
            </div>

            <div className="space-y-4">
              {FAQS_DATA.map((faq, idx) => {
                const isOpen = openFaq === faq.id;
                return (
                  <ScrollReveal key={faq.id} delay={idx * 0.06}>
                    <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs transition-colors">
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-base text-[#101C32] hover:text-[#176BFF] transition-colors cursor-pointer"
                      >
                        <span className="font-display">{faq.question}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0"
                        >
                          <ChevronDown className={`w-4 h-4 ${isOpen ? 'text-[#176BFF]' : ''}`} />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal yOffset={30}>
              <div className="relative rounded-3xl overflow-hidden min-h-[460px] flex items-center justify-center text-center p-8 sm:p-16 shadow-2xl border border-slate-800">
                <div className="absolute inset-0 z-0">
                  <img
                    src={HOME_IMAGES.securityManagement}
                    alt="Soluciones de ciberseguridad y continuidad para empresas en todo el Perú - DSI Cybersecurity"
                    onError={handleImgFallback(HOME_IMAGES.hero)}
                    className="w-full h-full object-cover object-center filter brightness-50"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#101C32]/95 via-[#102A56]/90 to-[#176BFF]/85" />
                </div>

                <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                  <span className="inline-block text-xs font-mono uppercase tracking-widest text-blue-200 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20">
                    Seguridad y Continuidad en todo el Perú
                  </span>

                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-tight">
                    <BlurText
                      text="Proteja su información y mantenga su empresa"
                      italicWord="operativa."
                      italicClassName="italic-serif text-blue-200"
                    />
                  </h2>

                  <p className="text-base sm:text-lg text-slate-200 max-w-xl mx-auto leading-relaxed font-light">
                    Conversemos sobre lo que necesita su empresa en todo el Perú en respaldo de datos, protección de equipos y continuidad operativa.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onOpenEvaluation('general')}
                      className="w-full sm:w-auto px-9 py-4 bg-white text-[#101C32] hover:bg-slate-100 font-bold text-sm rounded-xl transition-all shadow-lg cursor-pointer"
                    >
                      Solicitar una revisión
                    </motion.button>
                    <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/contacto"
                        className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl border border-white/25 transition-all text-center block"
                      >
                        Hablar con un asesor
                      </Link>
                    </motion.div>
                    <Link
                      to="/nosotros"
                      className="w-full sm:w-auto px-6 py-4 text-blue-200 hover:text-white font-semibold text-sm transition-colors"
                    >
                      Conocer DSI Cybersecurity
                    </Link>
                  </div>

                  <div className="text-xs text-blue-200 pt-2 font-mono">
                    Soluciones prácticas · Confidencialidad · Asesoría en todo el Perú
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
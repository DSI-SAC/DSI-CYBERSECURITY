import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Target,
  ArrowRight,
  Activity,
  Lock
} from 'lucide-react';
import { BlurText } from '../components/animations/BlurText';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';
import { PageTransition } from '../components/animations/PageTransition';

interface NosotrosPageProps {
  onOpenEvaluation: () => void;
}

const NOSOTROS_IMAGES = {
  hero: '/assets/images/sol_governance_board.jpg',
  aboutUs: '/assets/images/nosotros.jpg',
  fallback: '/assets/images/datacenter_hallway_blue.jpg',
};

const handleImgFallback = (fallbackSrc: string) => (
  e: React.SyntheticEvent<HTMLImageElement>
) => {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = fallbackSrc;
};

export const NosotrosPage: React.FC<NosotrosPageProps> = ({ onOpenEvaluation }) => {
  useEffect(() => {
    document.title = 'Nosotros: Ciberseguridad y Continuidad en todo el Perú | DSI Cybersecurity';

    const pageDescription =
      'Conozca a DSI Cybersecurity en todo el Perú: soluciones prácticas de protección de información, respaldo de datos, seguridad informática y continuidad operativa.';
    const canonicalUrl = `${window.location.origin}/nosotros`;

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

  return (
    <PageTransition>
      <div className="w-full bg-white">
        <section className="relative pt-6 pb-20 md:pt-10 md:pb-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden min-h-[500px] lg:min-h-[560px] flex flex-col justify-end p-8 sm:p-12 lg:p-16 shadow-2xl border border-slate-800/40 bg-[#101C32]">
              <div className="absolute inset-0 z-0">
                <motion.img
                  src={NOSOTROS_IMAGES.hero}
                  alt="DSI Cybersecurity — Ciberseguridad y continuidad operativa para empresas en todo el Perú"
                  initial={{ scale: 1.08, opacity: 1 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  onError={handleImgFallback(NOSOTROS_IMAGES.aboutUs)}
                  className="w-full h-full object-cover object-center filter brightness-75 contrast-105 will-change-transform"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C32] via-[#101C32]/80 to-transparent" />
              </div>

              <div className="relative z-10 max-w-3xl space-y-5">
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-blue-200"
                >
                  <span className="w-2 h-2 rounded-full bg-[#176BFF]" />
                  <span>Nosotros · Todo el Perú</span>
                </motion.div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.08]">
                  <BlurText
                    text="Ciberseguridad y continuidad operativa en todo el Perú"
                    italicWord="Perú"
                    italicClassName="italic-serif text-blue-300"
                    animateOnMount
                    delay={0.3}
                    duration={1.3}
                  />
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1.05, delay: 0.85, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  className="text-base sm:text-lg text-slate-200 leading-relaxed font-light max-w-2xl"
                >
                  En DSI Cybersecurity ayudamos a las empresas de todo el Perú a cuidar su información importante, reducir riesgos digitales y mantener su trabajo en marcha ante fallas o incidentes.
                </motion.p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 space-y-6">
                <ScrollReveal delay={0.05}>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                    Quiénes Somos
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C32] font-display mt-2">
                    Soluciones claras para negocios que no pueden detenerse
                  </h2>
                </ScrollReveal>

                <ScrollReveal delay={0.15}>
                  <p className="text-base text-slate-600 leading-relaxed">
                    DSI Cybersecurity se enfoca en respaldo de datos, protección de equipos y correo, continuidad operativa y orden en accesos para empresas en todo el Perú. Trabajamos de forma directa con gerencia, administración y soporte TI.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.25}>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Buscamos evitar pérdidas de información, ataques de ransomware y paradas largas mediante copias protegidas, controles prácticos y pasos claros de recuperación ajustados a cada negocio.
                  </p>
                </ScrollReveal>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 h-80 sm:h-96 bg-slate-100">
                  <img
                    src={NOSOTROS_IMAGES.aboutUs}
                    alt="Quiénes somos en DSI Cybersecurity — Soluciones claras para negocios en todo el Perú"
                    onError={handleImgFallback(NOSOTROS_IMAGES.fallback)}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <ScrollReveal delay={0.05}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                  Cómo Abordamos la Seguridad
                </span>
              </ScrollReveal>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C32] mt-2 mb-4 font-display">
                <BlurText
                  text="Prevención, respaldo y recuperación ordenada"
                  italicWord="recuperación"
                  italicClassName="italic-serif text-[#176BFF]"
                />
              </h2>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Unimos medidas preventivas, respaldos protegidos y planes sencillos de recuperación para que su empresa en todo el Perú responda mejor ante cualquier imprevisto.
                </p>
              </ScrollReveal>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.12}>
              <StaggerItem>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-shadow space-y-4 h-full"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#176BFF] flex items-center justify-center">
                    <Target className="w-6 h-6 text-[#176BFF]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#101C32] font-display">Prevención y Control</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Protección de computadoras, servidores, correos y accesos para frenar amenazas comunes y reducir puntos débiles.
                  </p>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-shadow space-y-4 h-full"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#176BFF] flex items-center justify-center">
                    <Lock className="w-6 h-6 text-[#176BFF]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#101C32] font-display">Respaldos Inmutables</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Copias locales y en la nube protegidas contra borrado o cifrado para recuperar archivos y bases de datos con confianza.
                  </p>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-shadow space-y-4 h-full"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#176BFF] flex items-center justify-center">
                    <Activity className="w-6 h-6 text-[#176BFF]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#101C32] font-display">Continuidad Operativa</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Prioridades claras y pasos de recuperación para volver a operar rápido si ocurre una falla o incidente.
                  </p>
                </motion.div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <ScrollReveal delay={0.05}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                  Forma de Trabajo
                </span>
              </ScrollReveal>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C32] mt-2 mb-4 font-display">
                <BlurText
                  text="Principios que guían nuestro trabajo"
                  italicWord="trabajo"
                  italicClassName="italic-serif text-[#176BFF]"
                />
              </h2>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl" staggerDelay={0.1}>
              <StaggerItem>
                <div className="space-y-3 p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/60 hover:border-slate-300 transition-colors">
                  <div className="text-2xl font-mono font-bold text-[#176BFF]">01</div>
                  <h3 className="text-lg font-bold text-[#101C32] font-display">Confidencialidad</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Cuidamos la información y datos de cada empresa con reserva y acuerdos de confidencialidad cuando se requiera.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="space-y-3 p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/60 hover:border-slate-300 transition-colors">
                  <div className="text-2xl font-mono font-bold text-[#176BFF]">02</div>
                  <h3 className="text-lg font-bold text-[#101C32] font-display">Sin Frenar la Operación</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Programamos revisiones, configuraciones y pruebas buscando no interrumpir el trabajo diario de su equipo.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="space-y-3 p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/60 hover:border-slate-300 transition-colors">
                  <div className="text-2xl font-mono font-bold text-[#176BFF]">03</div>
                  <h3 className="text-lg font-bold text-[#101C32] font-display">A la Medida del Negocio</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Proponemos soluciones prácticas acordes al tamaño y presupuesto de su empresa, sin herramientas ni costos de más.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="space-y-3 p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/60 hover:border-slate-300 transition-colors">
                  <div className="text-2xl font-mono font-bold text-[#176BFF]">04</div>
                  <h3 className="text-lg font-bold text-[#101C32] font-display">Acompañamiento Continuo</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Acompañamos el crecimiento de su empresa en todo el Perú con revisiones periódicas y ajustes a medida que cambia su operación.
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-[#101C32] text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <ScrollReveal delay={0.05}>
              <span className="text-xs font-mono uppercase tracking-widest text-[#176BFF]">
                Soluciones en todo el Perú
              </span>
            </ScrollReveal>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display">
              <BlurText
                text="Proteja la información y continuidad de su empresa"
                italicWord="continuidad"
                italicClassName="italic-serif text-blue-300"
              />
            </h2>

            <ScrollReveal delay={0.15}>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
                Revise nuestras soluciones de protección de información, seguridad informática, continuidad de negocio y gestión de seguridad.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/soluciones"
                    className="w-full sm:w-auto px-8 py-4 bg-[#176BFF] hover:bg-[#1258d4] text-white font-bold text-sm rounded-xl transition-colors shadow-lg shadow-[#176BFF]/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Ver todas las soluciones</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>

                <Link
                  to="/sectores"
                  className="w-full sm:w-auto px-6 py-4 bg-white/5 hover:bg-white/10 text-blue-200 font-semibold text-sm rounded-xl border border-white/15 transition-colors"
                >
                  Ver soluciones por rubro
                </Link>

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenEvaluation}
                  className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl border border-white/20 transition-colors cursor-pointer"
                >
                  Solicitar una revisión
                </motion.button>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
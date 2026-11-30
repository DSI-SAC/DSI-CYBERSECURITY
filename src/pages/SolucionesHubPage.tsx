import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SOLUTIONS_DATA } from '../data/content';
import { BlurText } from '../components/animations/BlurText';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { PageTransition } from '../components/animations/PageTransition';

interface SolucionesHubPageProps {
  onOpenEvaluation: (solutionSlug?: string) => void;
}

const HUB_IMAGES = {
  hero: '/assets/images/proteccion-datos-home.jpg',
  fallback: '/assets/images/continuidad-operativa.jpg',
};

const SOLUTION_HUB_IMAGES: Record<string, string> = {
  'proteccion-informacion': '/assets/images/proteccion-info-home.jpg',
  ciberseguridad: '/assets/images/seguridad-informatica.jpg',
  continuidad: '/assets/images/continuidad-negocio.jpg',
  'gestion-seguridad': '/assets/images/gestion-seguridad.jpg',
};

const handleImgFallback = (fallbackSrc: string) => (
  e: React.SyntheticEvent<HTMLImageElement>
) => {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = fallbackSrc;
};

export const SolucionesHubPage: React.FC<SolucionesHubPageProps> = ({ onOpenEvaluation }) => {
  useEffect(() => {
    document.title = 'Soluciones de Ciberseguridad para Empresas en todo el Perú | DSI Cybersecurity';

    const pageDescription =
      'Soluciones de ciberseguridad para empresas en todo el Perú: protección de información, respaldo de datos, seguridad informática y continuidad de negocio.';
    const canonicalUrl = `${window.location.origin}/soluciones`;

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
                  src={HUB_IMAGES.hero}
                  alt="Soluciones de ciberseguridad para empresas en todo el Perú - DSI Cybersecurity"
                  initial={{ scale: 1.08, opacity: 1 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  onError={handleImgFallback(HUB_IMAGES.fallback)}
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
                  <span>Soluciones en todo el Perú · DSI Cybersecurity</span>
                </motion.div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.08]">
                  <BlurText
                    text="Soluciones de ciberseguridad para empresas en todo el Perú"
                    italicWord="empresas"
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
                  Opciones prácticas para respaldar su información, proteger equipos y correo, mantener la continuidad operativa y ordenar accesos en empresas de todo el Perú.
                </motion.p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <ScrollReveal delay={0.05}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                  Nuestras Soluciones
                </span>
              </ScrollReveal>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101C32] mt-2 mb-4 font-display">
                <BlurText
                  text="Cuatro áreas clave para proteger su operación"
                  italicWord="operación"
                  italicClassName="italic-serif text-[#176BFF]"
                />
              </h2>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Enfocadas en los problemas reales que afectan a las empresas: pérdida de datos, ransomware, interrupciones de trabajo y accesos sin control.
                </p>
              </ScrollReveal>
            </div>

            <div className="space-y-16 lg:space-y-24">
              {SOLUTIONS_DATA.map((sol, index) => {
                const isEven = index % 2 === 0;
                const solutionImg =
                  SOLUTION_HUB_IMAGES[sol.slug] ||
                  SOLUTION_HUB_IMAGES[sol.id] ||
                  sol.image ||
                  HUB_IMAGES.fallback;

                return (
                  <div
                    key={sol.id}
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                      isEven ? '' : 'lg:flex-row-reverse'
                    }`}
                  >
                    <div className={`lg:col-span-6 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                      <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 h-80 sm:h-96 bg-slate-900">
                        <img
                          src={solutionImg}
                          alt={sol.imageAlt || sol.title}
                          onError={handleImgFallback(HUB_IMAGES.fallback)}
                          className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    <div className={`lg:col-span-6 space-y-5 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                      <ScrollReveal delay={0.1}>
                        <span className="text-xs font-mono font-bold text-[#176BFF] uppercase tracking-wider">
                          Solución 0{index + 1}
                        </span>

                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101C32] font-display mt-1">
                          {sol.title}
                        </h3>

                        <p className="text-base text-slate-600 leading-relaxed mt-2">
                          {sol.shortDesc}
                        </p>

                        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-1.5 my-4">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#102A56] block">
                            Qué resuelve en su negocio
                          </span>
                          <p className="text-sm text-slate-700 leading-relaxed font-medium">
                            {sol.businessBenefit}
                          </p>
                        </div>

                        <div className="pt-2 flex flex-wrap items-center gap-4">
                          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                            <Link
                              to={`/soluciones/${sol.slug}`}
                              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#176BFF] hover:bg-[#1258d4] text-white font-semibold text-sm rounded-xl transition-colors shadow-md shadow-[#176BFF]/20"
                            >
                              <span>Ver {sol.title.toLowerCase()}</span>
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          </motion.div>

                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onOpenEvaluation(sol.slug)}
                            className="px-5 py-3.5 bg-white hover:bg-slate-100 text-[#101C32] font-semibold text-sm rounded-xl border border-slate-300 transition-colors cursor-pointer"
                          >
                            Consultar solución
                          </motion.button>
                        </div>
                      </ScrollReveal>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white border-t border-slate-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <ScrollReveal delay={0.05}>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101C32] font-display">
                ¿Aún no sabe por dónde empezar en su empresa?
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto leading-relaxed">
                Revisamos sus respaldos, equipos y necesidades actuales en todo el Perú para proponer una solución clara y ajustada a su negocio.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onOpenEvaluation('general')}
                  className="w-full sm:w-auto px-8 py-4 bg-[#102A56] hover:bg-[#176BFF] text-white font-bold text-sm rounded-xl transition-colors shadow-md cursor-pointer"
                >
                  Solicitar una revisión
                </motion.button>
                <Link
                  to="/sectores"
                  className="w-full sm:w-auto px-6 py-4 bg-[#F8FAFC] hover:bg-slate-100 text-[#101C32] font-semibold text-sm rounded-xl border border-slate-200 transition-colors"
                >
                  Ver soluciones por rubro
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
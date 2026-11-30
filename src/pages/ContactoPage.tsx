import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import {
  Mail,
  Clock,
  Lock,
  Phone,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

import { motion } from 'motion/react';

import { PageTransition } from '../components/animations/PageTransition';
import { BlurText } from '../components/animations/BlurText';
import { ScrollReveal } from '../components/animations/ScrollReveal';

interface ContactoPageProps {
  onOpenEvaluation: () => void;
}

export const ContactoPage: React.FC<ContactoPageProps> = ({
  onOpenEvaluation,
}) => {
  useEffect(() => {
    document.title = 'Contacto: Ciberseguridad para Empresas en todo el Perú | DSI Cybersecurity';

    const pageDescription =
      'Contáctenos en todo el Perú para consultas y revisiones de respaldo de datos, protección de equipos, continuidad operativa y control de accesos.';
    const canonicalUrl = `${window.location.origin}/contacto`;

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

  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    servicioInteres: 'proteccion-informacion',
    mensaje: '',
  });

  const [formStatus, setFormStatus] = useState<{
    submitted: boolean;
    validating: boolean;
    error: string | null;
  }>({
    submitted: false,
    validating: false,
    error: null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setFormStatus({
      submitted: false,
      validating: true,
      error: null,
    });

    if (
      !form.nombre.trim() ||
      !form.empresa.trim() ||
      !form.email.trim() ||
      !form.telefono.trim()
    ) {
      setFormStatus({
        submitted: false,
        validating: false,
        error: 'Por favor complete todos los campos obligatorios para continuar.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      setFormStatus({
        submitted: false,
        validating: false,
        error: 'Por favor introduzca un correo electrónico válido.',
      });
      return;
    }

    const whatsappMessage = [
      'Hola equipo de DSI Cybersecurity, solicito información para mi empresa en Perú:',
      `• Nombre: ${form.nombre.trim()}`,
      `• Empresa: ${form.empresa.trim()}`,
      `• Correo: ${form.email.trim()}`,
      `• Teléfono: ${form.telefono.trim()}`,
      `• Solución: ${form.servicioInteres}`,
      form.mensaje.trim() ? `• Mensaje: ${form.mensaje.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/51942635004?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setFormStatus({
      submitted: true,
      validating: false,
      error: null,
    });
  };

  return (
    <PageTransition>
      <div className="w-full bg-white">

        <section className="relative pt-6 pb-20 md:pt-10 md:pb-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="relative rounded-3xl overflow-hidden min-h-[460px] lg:min-h-[520px] flex flex-col justify-end p-8 sm:p-12 lg:p-16 shadow-2xl border border-slate-800/40">

              <div className="absolute inset-0 z-0 overflow-hidden">
                <motion.img
                  initial={{ scale: 1.12, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 1.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  src="/assets/images/sol_cyber_soc.jpg"
                  alt="Soluciones de ciberseguridad para empresas en todo el Perú - DSI Cybersecurity"
                  className="w-full h-full object-cover object-center filter brightness-70 contrast-105"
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
                  <span className="w-2 h-2 rounded-full bg-[#176BFF] animate-pulse" />
                  <span>Contacto en todo el Perú · DSI Cybersecurity</span>
                </motion.div>

                <div>
                  <BlurText
                    text="Ciberseguridad para empresas en todo el Perú"
                    as="h1"
                    italicWord="Perú"
                    italicClassName="italic-serif text-blue-300"
                    animateOnMount={true}
                    delay={0.3}
                    duration={1.3}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.08]"
                  />
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 1.05,
                    delay: 0.85,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-base sm:text-lg text-slate-200 leading-relaxed font-light max-w-2xl"
                >
                  Conversemos sobre el respaldo de datos, la protección de equipos y la continuidad operativa de su empresa en todo el Perú.
                </motion.p>

              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

              <ScrollReveal
                direction="up"
                duration={0.7}
                className="lg:col-span-5 space-y-8"
              >

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#176BFF]">
                    Atención Directa
                  </span>

                  <BlurText
                    text="Canales de Contacto"
                    as="h2"
                    delay={0.1}
                    className="text-2xl sm:text-3xl font-extrabold text-[#101C32] mt-2 mb-3 font-display block"
                  />

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Atendemos consultas y revisiones para empresas en todo el Perú de forma clara y directa, según lo que necesite su operación.
                  </p>
                </div>

                <div className="space-y-4">

                  <motion.div
                    whileHover={{
                      y: -3,
                      transition: { duration: 0.2 },
                    }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#176BFF] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#176BFF]" />
                    </div>

                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Correo Electrónico
                      </div>

                      <a
                        href="mailto:ventas@dsi-cybersecurity.com"
                        className="text-sm font-bold text-[#101C32] mt-0.5 hover:text-[#176BFF] transition-colors break-all"
                      >
                        ventas@dsi-cybersecurity.com
                      </a>

                      <div className="text-xs text-slate-500 mt-0.5">
                        Respuesta en días hábiles para consultas y cotizaciones
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{
                      y: -3,
                      transition: { duration: 0.2 },
                    }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#176BFF] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#176BFF]" />
                    </div>

                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Teléfono y WhatsApp
                      </div>

                      <a
                        href="https://wa.me/51942635004?text=Hola%2C%20quisiera%20recibir%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20DSI%20Cybersecurity."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-[#101C32] mt-0.5 hover:text-[#176BFF] transition-colors"
                      >
                        +51 942 635 004
                      </a>

                      <div className="text-xs text-slate-500 mt-0.5">
                        Atención directa para empresas en todo el Perú
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{
                      y: -3,
                      transition: { duration: 0.2 },
                    }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#176BFF] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-[#176BFF]" />
                    </div>

                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Horario de Atención
                      </div>

                      <div className="text-sm font-bold text-[#101C32] mt-0.5">
                        Lunes a Viernes: 08:30 – 18:30
                      </div>

                      <div className="text-xs text-slate-500 mt-0.5">
                        Seguimiento y soporte según lo acordado con cada cliente
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{
                      y: -3,
                      transition: { duration: 0.2 },
                    }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#176BFF] flex items-center justify-center shrink-0">
                      <Lock className="w-5 h-5 text-[#176BFF]" />
                    </div>

                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Confidencialidad
                      </div>

                      <div className="text-sm font-bold text-[#101C32] mt-0.5">
                        Reserva de Información
                      </div>

                      <div className="text-xs text-slate-500 mt-0.5">
                        Cuidamos con reserva los datos y detalles que comparta su empresa
                      </div>
                    </div>
                  </motion.div>

                </div>

                <div className="p-6 rounded-3xl bg-[#101C32] text-white border border-slate-800 space-y-3">

                  <span className="text-xs font-mono text-emerald-400">
                    Revisión Rápida
                  </span>

                  <h3 className="text-lg font-bold font-display">
                    ¿Prefiere iniciar con una consulta guiada?
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    Indique qué desea proteger primero en su empresa y le orientamos de forma práctica.
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onOpenEvaluation}
                    className="w-full py-3 bg-[#176BFF] hover:bg-[#1258d4] text-white text-xs font-bold rounded-xl transition-all shadow-md mt-2 cursor-pointer"
                  >
                    Abrir Asistente de Consulta
                  </motion.button>

                </div>
              </ScrollReveal>

              <ScrollReveal
                direction="up"
                delay={0.15}
                duration={0.7}
                className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xl"
              >

                <BlurText
                  text="Formulario de Contacto"
                  as="h2"
                  className="text-2xl font-extrabold text-[#101C32] mb-2 font-display block"
                />

                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  Déjenos los datos de su empresa en todo el Perú para orientarle sobre respaldos, protección de equipos o continuidad operativa.
                </p>

                <div className="mb-6 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>¿Desea revisar primero el detalle de cada solución?</span>
                  <Link
                    to="/soluciones"
                    className="font-semibold text-[#176BFF] hover:underline"
                  >
                    Ver soluciones disponibles
                  </Link>
                </div>

                {formStatus.submitted ? (

                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="p-6 rounded-2xl bg-blue-50/60 border border-blue-200 text-slate-700 space-y-4"
                  >

                    <div className="flex items-center gap-2.5 text-[#102A56] font-bold text-base">
                      <CheckCircle2 className="w-5 h-5 text-[#176BFF]" />
                      <span>Mensaje preparado para WhatsApp (+51 942 635 004)</span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      Se ha abierto WhatsApp con los datos de <strong>{form.empresa}</strong> hacia <strong>+51 942 635 004</strong>. Solo confirme el envío en WhatsApp para completar su consulta.
                    </p>

                    <div className="text-xs font-mono bg-white p-4 rounded-xl border border-slate-200 space-y-1 text-slate-600">
                      <div>
                        <strong>Contacto:</strong> {form.nombre} ({form.email})
                      </div>

                      <div>
                        <strong>Teléfono:</strong> {form.telefono}
                      </div>

                      <div>
                        <strong>Solución:</strong> {form.servicioInteres}
                      </div>
                    </div>

                    <p className="text-xs text-slate-500">
                      Si prefiere escribir por correo, envíe un mensaje a{' '}
                      <a
                        href="mailto:ventas@dsi-cybersecurity.com"
                        className="text-[#176BFF] hover:underline"
                      >
                        ventas@dsi-cybersecurity.com
                      </a>.
                    </p>

                    <button
                      onClick={() => {
                        setFormStatus({
                          submitted: false,
                          validating: false,
                          error: null,
                        });

                        setForm({
                          nombre: '',
                          empresa: '',
                          email: '',
                          telefono: '',
                          servicioInteres: 'proteccion-informacion',
                          mensaje: '',
                        });
                      }}
                      className="text-xs font-semibold text-[#176BFF] hover:underline pt-2 block"
                    >
                      Restablecer formulario
                    </button>

                  </motion.div>

                ) : (

                  <form onSubmit={handleSubmit} className="space-y-5">

                    {formStatus.error && (
                      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{formStatus.error}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Nombre *
                        </label>

                        <input
                          type="text"
                          required
                          value={form.nombre}
                          onChange={(e) =>
                            setForm({ ...form, nombre: e.target.value })
                          }
                          placeholder="Ej. Carlos Mendoza"
                          className="w-full px-4 py-3 text-sm bg-[#F8FAFC] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white text-slate-800 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Empresa *
                        </label>

                        <input
                          type="text"
                          required
                          value={form.empresa}
                          onChange={(e) =>
                            setForm({ ...form, empresa: e.target.value })
                          }
                          placeholder="Ej. Distribuidora del Norte S.A."
                          className="w-full px-4 py-3 text-sm bg-[#F8FAFC] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white text-slate-800 transition-colors"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Correo electrónico *
                        </label>

                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="cmendoza@empresa.com"
                          className="w-full px-4 py-3 text-sm bg-[#F8FAFC] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white text-slate-800 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Teléfono *
                        </label>

                        <input
                          type="tel"
                          required
                          value={form.telefono}
                          onChange={(e) =>
                            setForm({ ...form, telefono: e.target.value })
                          }
                          placeholder="+51 999 999 999"
                          className="w-full px-4 py-3 text-sm bg-[#F8FAFC] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white text-slate-800 transition-colors"
                        />
                      </div>

                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Solución de interés
                      </label>

                      <select
                        value={form.servicioInteres}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            servicioInteres: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 text-sm bg-[#F8FAFC] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white text-slate-800 transition-colors"
                      >
                        <option value="proteccion-informacion">
                          Protección y respaldo de información
                        </option>

                        <option value="ciberseguridad">
                          Seguridad informática
                        </option>

                        <option value="continuidad">
                          Continuidad de negocio
                        </option>

                        <option value="gestion-seguridad">
                          Gestión de seguridad
                        </option>

                        <option value="revision-general">
                          Revisión general de su empresa
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Mensaje{' '}
                        <span className="text-slate-400 font-normal">
                          (Opcional)
                        </span>
                      </label>

                      <textarea
                        rows={4}
                        value={form.mensaje}
                        onChange={(e) =>
                          setForm({ ...form, mensaje: e.target.value })
                        }
                        placeholder="Cuéntenos qué sistemas, respaldos o equipos desea revisar o proteger..."
                        className="w-full px-4 py-3 text-sm bg-[#F8FAFC] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white text-slate-800 transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-2">

                      <motion.button
                        whileHover={{ scale: 1.015 }}
                        whileTap={{ scale: 0.985 }}
                        type="submit"
                        disabled={formStatus.validating}
                        className="w-full py-4 px-6 bg-[#176BFF] hover:bg-[#1258d4] disabled:opacity-70 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-[#176BFF]/25 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Enviar consulta por WhatsApp</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>

                      <p className="text-center text-[11px] text-slate-400 mt-2.5">
                        Se abrirá WhatsApp hacia +51 942 635 004 con el resumen de su consulta.
                      </p>

                    </div>
                  </form>
                )}

              </ScrollReveal>

            </div>
          </div>
        </section>

      </div>
    </PageTransition>
  );
};
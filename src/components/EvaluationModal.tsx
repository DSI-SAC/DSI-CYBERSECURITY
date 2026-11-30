import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface EvaluationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSolution?: string;
}

export const EvaluationModal: React.FC<EvaluationModalProps> = ({
  isOpen,
  onClose,
  initialSolution = 'general'
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    solution: initialSolution,
    companySize: '11-50',
    criticalSystems: '',
    urgency: 'planificado'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      solution: initialSolution || 'general',
    }));
  }, [initialSolution, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const whatsappMessage = [
      'Hola equipo de DSI Cybersecurity, solicito una revisión para mi empresa en Perú:',
      `• Nombre: ${formData.name.trim()}`,
      `• Empresa: ${formData.company.trim()}`,
      `• Correo: ${formData.email.trim()}`,
      `• Teléfono: ${formData.phone.trim()}`,
      `• Solución: ${formData.solution}`,
      `• Equipos / usuarios: ${formData.companySize}`,
      formData.criticalSystems.trim()
        ? `• Sistemas / archivos importantes: ${formData.criticalSystems.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/51942635004?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 300);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#101C32]/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden z-10"
          >
            {/* Header */}
            <div className="px-6 py-5 sm:px-8 bg-gradient-to-b from-[#F5F7FA] to-white border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#176BFF]/10 text-[#176BFF] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5 text-[#176BFF]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#101C32] font-display">Solicitar una Revisión</h3>
                  <p className="text-xs text-slate-500">Respaldo, seguridad y continuidad para empresas en todo el Perú</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Cerrar ventana"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              {isSubmitted ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-[#101C32] mb-2 font-display">Mensaje Preparado para WhatsApp</h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                    Se abrió WhatsApp con los datos de <strong className="text-[#102A56]">{formData.company || 'su empresa'}</strong> hacia el <strong className="text-[#102A56]">+51 942 635 004</strong>. Solo confirme el envío en WhatsApp para conversar con nuestro equipo.
                  </p>

                  <div className="bg-[#F5F7FA] rounded-2xl p-4 text-left mb-6 border border-slate-200/60 text-xs text-slate-600 space-y-2">
                    <div className="flex justify-between pb-1 border-b border-slate-200/50">
                      <span className="font-semibold text-slate-700">Contacto:</span>
                      <span>{formData.name} ({formData.email})</span>
                    </div>
                    <div className="flex justify-between pb-1 border-b border-slate-200/50">
                      <span className="font-semibold text-slate-700">Solución:</span>
                      <span className="capitalize">{formData.solution.replace('-', ' ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold text-slate-700">WhatsApp destino:</span>
                      <span>+51 942 635 004</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full py-3 px-6 bg-[#176BFF] hover:bg-[#1258d4] text-white font-medium text-sm rounded-xl transition-all shadow-md shadow-[#176BFF]/20 cursor-pointer"
                  >
                    Entendido y Volver
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nombre y Apellido *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej. Carlos Mendoza"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white transition-all text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Empresa *</label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Ej. Distribuidora del Norte S.A."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white transition-all text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Correo electrónico *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="cmendoza@empresa.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white transition-all text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Teléfono / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+51 999 999 999"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white transition-all text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Solución de interés</label>
                      <select
                        value={formData.solution}
                        onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white transition-all text-slate-800"
                      >
                        <option value="general">Revisión general de su empresa</option>
                        <option value="proteccion-informacion">Protección y respaldo de información</option>
                        <option value="ciberseguridad">Seguridad informática</option>
                        <option value="continuidad">Continuidad de negocio</option>
                        <option value="gestion-seguridad">Gestión de seguridad</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Cantidad de Equipos / Usuarios</label>
                      <select
                        value={formData.companySize}
                        onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white transition-all text-slate-800"
                      >
                        <option value="1-10">1 a 10 equipos</option>
                        <option value="11-50">11 a 50 equipos</option>
                        <option value="51-200">51 a 200 equipos</option>
                        <option value="200+">Más de 200 equipos o varias sedes</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Sistemas o archivos importantes <span className="text-slate-400 font-normal">(Opcional)</span>
                    </label>
                    <input
                      type="text"
                      value={formData.criticalSystems}
                      onChange={(e) => setFormData({ ...formData, criticalSystems: e.target.value })}
                      placeholder="Ej. ERP, base de datos, carpetas compartidas o correo"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl focus:outline-none focus:border-[#176BFF] focus:bg-white transition-all text-slate-800"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 bg-[#176BFF] hover:bg-[#1258d4] disabled:opacity-70 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-[#176BFF]/25 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Preparando mensaje...</span>
                      ) : (
                        <>
                          <span>Enviar consulta por WhatsApp</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-[11px] text-slate-500 mt-2">
                      Atención para empresas en todo el Perú · WhatsApp +51 942 635 004
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
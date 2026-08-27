import { X, CheckCircle, FileText, ArrowRight, PhoneCall, ShieldCheck, Users } from 'lucide-react';
import { ServiceItem } from '../types';
import { COMPANY_INFO } from '../data/content';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export default function ServiceModal({ service, onClose, onRequestQuote }: ServiceModalProps) {
  if (!service) return null;

  return (
    <div
      id="service-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="service-modal-content"
        className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E4E3E0] relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header with Image Banner */}
        <div className="relative h-52 sm:h-60 bg-[#1B4332] flex items-end p-6 sm:p-8 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332] via-[#1B4332]/70 to-transparent" />
          
          <button
            id="service-modal-close-btn"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10">
            <span className="text-[10px] uppercase font-heading font-bold tracking-widest text-[#D4AF37] bg-white/10 px-3 py-1 rounded-full border border-white/10">
              Serviço Especializado
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mt-2">
              {service.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto">
          {/* Main Description */}
          <div className="space-y-3">
            <h3 className="font-heading text-xs font-bold text-[#1B4332] uppercase tracking-wider">
              Visão Geral
            </h3>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              {service.fullDesc}
            </p>
          </div>

          {/* Highlights & Scope */}
          <div className="space-y-3 bg-[#F5F5F0] p-5 rounded-2xl border border-[#E4E3E0]">
            <h3 className="font-heading text-sm font-bold text-[#1B4332] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              O Que Está Incluído Neste Serviço
            </h3>
            <ul className="space-y-2.5">
              {service.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-800">
                  <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Documentation Required */}
          {service.documentsRequired && service.documentsRequired.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-heading text-sm font-bold text-[#1B4332] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#D4AF37]" />
                Documentação Inicial Recomendada
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {service.documentsRequired.map((doc, idx) => (
                  <div
                    key={idx}
                    className="text-xs bg-white border border-[#E4E3E0] p-2.5 rounded-xl text-gray-700 flex items-start gap-2"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#1B4332]/10 text-[#1B4332] font-bold text-[10px] flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Target Audience */}
          {service.targetAudience && (
            <div className="text-xs text-gray-700 flex items-start gap-2 bg-[#D4AF37]/10 p-3.5 rounded-xl border border-[#D4AF37]/20">
              <Users className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#1B4332]">Público-alvo ideal:</strong> {service.targetAudience}
              </span>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 bg-[#F5F5F0] border-t border-[#E4E3E0] flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            id="service-modal-whatsapp-cta"
            href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
              `Olá! Gostaria de mais informações sobre o serviço de ${service.title} da I.C. Luz Agropecuária.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#E4E3E0] bg-white text-[#1B4332] hover:bg-gray-50 font-heading font-semibold text-xs transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
            <span>Falar no WhatsApp</span>
          </a>

          <button
            id="service-modal-quote-cta"
            onClick={() => {
              onClose();
              onRequestQuote(service.title);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1B4332] hover:bg-[#153427] text-white font-heading font-bold text-xs rounded-xl hover:shadow-lg transition-all cursor-pointer"
          >
            <span>Solicitar Avaliação Deste Serviço</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>
      </div>
    </div>
  );
}

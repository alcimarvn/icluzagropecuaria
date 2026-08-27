import { User, CheckCircle, ShieldCheck, Mail, Phone, Award } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface TeamProps {
  onOpenConsultation: () => void;
}

export default function Team({ onOpenConsultation }: TeamProps) {
  const resp = COMPANY_INFO.responsavelTecnico;

  return (
    <section id="equipe" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white relative border-b border-[#E4E3E0]">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B4332]/5 rounded-full w-fit border border-[#1B4332]/10 mx-auto">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">
              Liderança Técnica
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B4332]">
            Responsável Técnico
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full" />
        </div>

        <div className="bg-[#F5F5F0] rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-md transition-all duration-300 border border-[#E4E3E0] flex flex-col md:flex-row items-center gap-10 md:gap-12 group relative overflow-hidden">
          
          {/* Top highlight bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#D4AF37]" />

          {/* Portrait Container */}
          <div className="w-48 h-48 md:w-60 md:h-60 rounded-full overflow-hidden border-4 border-[#D4AF37]/40 shadow-lg shrink-0 bg-white flex flex-col items-center justify-center group-hover:border-[#D4AF37] transition-all duration-300 relative">
            <div className="w-full h-full bg-gradient-to-b from-[#1B4332]/10 to-[#1B4332]/20 flex items-center justify-center">
              <User className="w-24 h-24 md:w-32 md:h-32 text-[#1B4332]/60 group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="absolute bottom-2 bg-[#1B4332] text-[#D4AF37] text-[10px] uppercase font-heading font-bold px-3 py-0.5 rounded-full shadow-xs">
              CREA-MA
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6 text-center md:text-left flex-1">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1B4332] text-[#D4AF37] font-heading font-bold text-xs rounded-full tracking-wider uppercase mb-3 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>{resp.title}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B4332] mb-1">
                {resp.name}
              </h3>
              <p className="font-heading font-semibold text-sm text-[#D4AF37] flex items-center justify-center md:justify-start gap-1">
                <Award className="w-4 h-4" />
                <span>{resp.crea}</span>
              </p>
            </div>

            <p className="text-base text-gray-700 leading-relaxed">
              {resp.bio}
            </p>

            {/* Specialties list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {resp.specialties.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-sm text-[#1B4332] font-medium bg-white p-2.5 rounded-xl border border-[#E4E3E0] shadow-2xs"
                >
                  <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs sm:text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* Contact row */}
            <div className="pt-4 border-t border-[#E4E3E0] flex flex-col sm:flex-row items-center gap-3">
              <button
                id="team-btn-talk-alcimar"
                onClick={onOpenConsultation}
                className="w-full sm:w-auto px-6 py-3 bg-[#1B4332] hover:bg-[#153427] text-white font-heading font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Agendar Consulta Técnica</span>
              </button>

              <a
                id="team-whatsapp-direct"
                href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                  'Olá Alcimar! Gostaria de uma orientação agronômica / crédito rural para minha propriedade.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3 bg-white hover:bg-gray-50 text-[#1B4332] font-heading font-semibold text-xs rounded-xl border border-[#E4E3E0] transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>WhatsApp Direto: {COMPANY_INFO.whatsappDisplay}</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

import { COMPANY_INFO } from '../data/content';
import { Phone, MapPin, Building, ShieldCheck, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

export default function Footer({ onOpenTerms, onOpenPrivacy }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contato" className="bg-[#1B4332] text-white pt-16 pb-8 border-t-4 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
        
        {/* Col 1: Brand & Tagline */}
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[#D4AF37] text-[#1B4332] font-bold flex items-center justify-center text-sm font-heading">
              IC
            </div>
            <div className="font-serif text-lg font-bold text-white leading-tight">
              {COMPANY_INFO.name}
            </div>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            Consultoria de excelência para o desenvolvimento seguro, sustentável e rentável do agronegócio maranhense.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
            <ShieldCheck className="w-4 h-4" />
            <span>Responsável Técnico CREA-MA</span>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="md:col-span-1">
          <h4 className="font-heading text-xs font-bold text-[#D4AF37] uppercase tracking-widest mb-4">
            Links Rápidos
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="#sobre" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
                Sobre Nós
              </a>
            </li>
            <li>
              <a href="#servicos" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
                Nossos Serviços
              </a>
            </li>
            <li>
              <a href="#simulador" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
                Simulador de Crédito
              </a>
            </li>
            <li>
              <a href="#consultas-rurais" className="text-gray-300 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                <span>Consultas Rurais (SIGEF/CAR)</span>
              </a>
            </li>
            <li>
              <a href="#equipe" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
                Equipe Técnica
              </a>
            </li>
            <li>
              <a href="#depoimentos" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
                Depoimentos
              </a>
            </li>
            <li>
              <button
                onClick={onOpenTerms}
                className="text-gray-300 hover:text-[#D4AF37] transition-colors text-left cursor-pointer"
              >
                Termos de Uso
              </button>
            </li>
            <li>
              <button
                onClick={onOpenPrivacy}
                className="text-gray-300 hover:text-[#D4AF37] transition-colors text-left cursor-pointer"
              >
                Política de Privacidade
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3 & 4: Contato Detalhado */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="font-heading text-xs font-bold text-[#D4AF37] uppercase tracking-widest mb-4">
            Contato & Endereço
          </h4>
          <div className="space-y-3 text-sm text-gray-300 leading-relaxed">
            <p className="flex items-start gap-2.5">
              <Building className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>CNPJ: {COMPANY_INFO.cnpj}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                WhatsApp / Fone:{' '}
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#D4AF37] font-semibold underline decoration-[#D4AF37]/50"
                >
                  {COMPANY_INFO.whatsappDisplay}
                </a>
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.address}</span>
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-heading font-medium text-gray-200 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Voltar ao Início</span>
            </button>
          </div>
        </div>

      </div>

      {/* Copyright Bottom Bar */}
      <div className="border-t border-white/10 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-gray-400 font-heading">
          © {new Date().getFullYear()} {COMPANY_INFO.name}. Todos os direitos reservados. CNPJ: {COMPANY_INFO.cnpj}
        </div>
      </div>
    </footer>
  );
}

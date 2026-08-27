import { ArrowRight, ShieldCheck, CheckCircle2, PhoneCall, TrendingUp, MapPin } from 'lucide-react';
import { IMAGES, COMPANY_INFO } from '../data/content';

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 bg-[#F5F5F0]">
      {/* Background Image with Zoom Animation and Natural Tone Forest Gradient */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#1B4332]">
        <img
          src={IMAGES.hero}
          alt="Modern aerial view of a productive soybean plantation in Maranhão, Brazil, with sunset lighting"
          className="object-cover w-full h-full animate-hero-zoom transform origin-center opacity-80"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        {/* Multilayer gradient for optimal contrast with Natural Tone transition */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B4332] via-[#1B4332]/85 md:via-[#1B4332]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332] via-transparent to-black/25" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pt-8 md:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Main Hero Column */}
          <div className="lg:col-span-8 space-y-7">
            {/* Quality Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-md text-white font-heading font-semibold text-xs sm:text-sm rounded-full border border-white/20 shadow-sm hover:bg-white/20 transition-all duration-300">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="text-[11px] sm:text-xs uppercase tracking-widest font-bold text-[#D4AF37]">
                Selo de Excelência Rural • CREA-MA
              </span>
            </div>

            {/* Main Headline with Serif Typography */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-white leading-[1.12] drop-shadow-sm tracking-tight">
              Consultoria em <br />
              <span className="text-[#D4AF37] italic">Crédito Rural</span> e <br />
              Regularização de Imóveis.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-gray-200/95 max-w-2xl leading-relaxed drop-shadow-sm font-normal">
              Desenvolvimento de projetos técnicos avançados e processos precisos de regularização fundiária. Garantimos conformidade, segurança jurídica e acesso ao crédito para o agronegócio maranhense.
            </p>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id="hero-cta-avaliacao"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center px-8 py-4 bg-[#D4AF37] text-white font-heading font-bold text-base rounded-xl hover:bg-[#c49f2e] hover:scale-105 hover:shadow-xl hover:shadow-[#D4AF37]/25 transition-all duration-300 shadow-lg cursor-pointer group animate-pulse-soft"
              >
                <span>Falar com Especialista</span>
                <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3 rounded-xl border border-white/20 text-white">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <div className="flex flex-col justify-center">
                  <span className="text-[10px] text-gray-300 uppercase font-bold tracking-wider">Responsável Técnico</span>
                  <span className="text-sm font-bold text-white">Alcimar Viana Nascimento</span>
                </div>
              </div>
            </div>

            {/* Micro trust indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/15">
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Projetos 100% no padrão bancário</span>
              </div>
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <TrendingUp className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Alta taxa de liberação de recursos</span>
              </div>
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Sede em Zé Doca & Atendimento no MA</span>
              </div>
            </div>
          </div>

          {/* Right Floating Highlight Card */}
          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/60 text-[#1B4332] max-w-sm space-y-4 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Disponível Hoje
                  </span>
                </div>
                <span className="text-xs bg-[#1B4332]/10 text-[#1B4332] font-semibold px-2.5 py-0.5 rounded-full">
                  Plano Safra
                </span>
              </div>
              <p className="text-sm italic text-[#1B4332] leading-relaxed">
                &ldquo;Conseguimos a aprovação do custeio da safra com taxa reduzida e em tempo recorde através da assessoria técnica da I.C. Luz.&rdquo;
              </p>
              <div className="pt-3 border-t border-[#E4E3E0] flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-[#1B4332] block">Produtor Rural</span>
                  <span className="text-[11px] text-gray-500">Região de Zé Doca - MA</span>
                </div>
                <span className="text-[#D4AF37] font-bold tracking-wider">★★★★★</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

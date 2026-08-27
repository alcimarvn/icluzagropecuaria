import { Award, Users2, TrendingUp, CheckCircle, MapPin } from 'lucide-react';
import { IMAGES, REGIONS_SERVED } from '../data/content';

export default function About() {
  return (
    <section id="sobre" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#E4E3E0] relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Visual Column */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/5] max-w-md mx-auto lg:max-w-none lg:order-2 group border border-[#E4E3E0]">
          <img
            src={IMAGES.about}
            alt="Elaboração e análise técnica de projetos de crédito rural e planejamento financeiro para Banco do Brasil e BNB"
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
          {/* Subtle gold framing */}
          <div className="absolute inset-0 border-2 border-[#D4AF37]/30 rounded-3xl pointer-events-none transition-all duration-300 group-hover:border-[#D4AF37]/60" />
          
          {/* Experience floating badge */}
          <div className="absolute bottom-6 left-6 right-6 bg-[#1B4332]/95 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-white shadow-xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#D4AF37] text-[#1B4332] flex items-center justify-center font-bold text-xl shrink-0 font-heading">
              10+
            </div>
            <div>
              <p className="font-heading font-bold text-sm text-white">Anos de Atuação no MA</p>
              <p className="text-xs text-gray-200">Elaboração de projetos bancários, conformidade técnica e aprovação de recursos.</p>
            </div>
          </div>
        </div>

        {/* Content Column */}
        <div className="space-y-8 lg:order-1">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B4332]/5 rounded-full w-fit border border-[#1B4332]/10">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">
                Sobre a I.C. Luz
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B4332] leading-tight">
              Especialistas na Elaboração e Aprovação de Crédito Rural
            </h2>
            <div className="w-20 h-1 bg-[#D4AF37] rounded-full" />
          </div>

          <div className="space-y-5 text-gray-700 text-base sm:text-lg leading-relaxed">
            <p>
              A <strong className="text-[#1B4332] font-bold">I.C. Luz Agropecuária Ltda</strong> destaca-se pela sua profunda expertise na elaboração e estruturação de propostas técnicas e econômicas de crédito rural junto ao <strong className="text-[#1B4332] font-bold">Banco do Brasil</strong> e ao <strong className="text-[#1B4332] font-bold">Banco do Nordeste (BNB)</strong>. Desenvolvemos projetos rigorosamente alinhados aos manuais de crédito oficiais, contemplando linhas de Custeio, Investimento, PRONAF, PRONAMP e FNE Rural.
            </p>
            <p className="text-base text-gray-600">
              Oferecemos um atendimento personalizado e estratégico para cada produtor rural, cuidando minuciosamente de toda a conformidade agronômica, fundiária e ambiental exigida pelas agências bancárias. Nossa equipe acompanha todas as etapas — do levantamento em campo à emissão do laudo e liberação do recurso —, garantindo máxima agilidade, segurança jurídica e alto índice de aprovação.
            </p>
          </div>

          {/* Highlights grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-6 border-t border-[#E4E3E0]">
            <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F5F5F0] border border-[#E4E3E0] hover:border-[#D4AF37]/50 transition-colors duration-200">
              <div className="w-11 h-11 rounded-xl bg-[#1B4332]/10 flex items-center justify-center shrink-0 text-[#D4AF37]">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-[#1B4332] text-sm sm:text-base">
                  Tradição no Maranhão
                </h3>
                <p className="text-xs text-gray-600 mt-0.5">Mais de uma década de serviços prestados a produtores da região.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F5F5F0] border border-[#E4E3E0] hover:border-[#D4AF37]/50 transition-colors duration-200">
              <div className="w-11 h-11 rounded-xl bg-[#1B4332]/10 flex items-center justify-center shrink-0 text-[#D4AF37]">
                <Users2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-[#1B4332] text-sm sm:text-base">
                  Equipe Multidisciplinar
                </h3>
                <p className="text-xs text-gray-600 mt-0.5">Agrônomos, projetistas e técnicos especializados em agronegócio.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F5F5F0] border border-[#E4E3E0] hover:border-[#D4AF37]/50 transition-colors duration-200 sm:col-span-2">
              <div className="w-11 h-11 rounded-xl bg-[#1B4332]/10 flex items-center justify-center shrink-0 text-[#D4AF37]">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-[#1B4332] text-sm sm:text-base">
                  Histórico Comprovado de Aprovação
                </h3>
                <p className="text-xs text-gray-600 mt-0.5">
                  Alto índice de sucesso em projetos de custeio, investimentos e processos de regularização fundiária no INCRA e cartórios.
                </p>
              </div>
            </div>
          </div>

          {/* Region Badges */}
          <div className="bg-[#F5F5F0] p-4 rounded-2xl border border-[#E4E3E0]">
            <p className="text-xs font-heading font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              Principais municípios atendidos na região do Alto Turiaçu e Vale do Pindaré:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {REGIONS_SERVED.map((city) => (
                <span
                  key={city}
                  className="text-xs px-2.5 py-1 bg-white text-[#1B4332] border border-[#E4E3E0] rounded-md font-medium hover:bg-[#1B4332] hover:text-white transition-colors"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

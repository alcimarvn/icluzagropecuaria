import { Zap, ShieldCheck, Handshake, Headphones, ArrowRight, CheckCircle } from 'lucide-react';
import { BENEFITS, HOW_IT_WORKS } from '../data/content';

const iconMap = {
  Zap: Zap,
  ShieldCheck: ShieldCheck,
  Award: Handshake,
  Headphones: Headphones,
};

export default function BenefitsAndProcess() {
  return (
    <section id="beneficios" className="py-20 md:py-28 bg-[#F5F5F0] relative border-b border-[#E4E3E0]">
      {/* 1. Benefits: Por que nos escolher? */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 md:mb-32">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B4332]/5 rounded-full w-fit border border-[#1B4332]/10 mx-auto">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">
              Diferenciais de Excelência
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B4332]">
            Por que nos escolher?
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {BENEFITS.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon as keyof typeof iconMap] || Zap;
            return (
              <div
                key={benefit.id}
                id={`benefit-card-${benefit.id}`}
                className="p-8 rounded-3xl bg-white border border-[#E4E3E0] hover:border-[#D4AF37]/60 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#F5F5F0] border border-[#E4E3E0] flex items-center justify-center text-[#D4AF37] mb-6 group-hover:bg-[#1B4332] group-hover:scale-105 transition-all duration-300">
                    <IconComponent className="w-7 h-7 transition-colors" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#1B4332] mb-3 group-hover:text-[#D4AF37] transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E4E3E0] flex items-center text-xs font-semibold text-[#1B4332] gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Compromisso I.C. Luz</span>
                  <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. How it Works: Como Funciona */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B4332]/5 rounded-full w-fit border border-[#1B4332]/10 mx-auto">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">
              Metodologia Estruturada
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B4332]">
            Como Funciona
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
            Trabalhamos com clareza em 3 etapas para garantir o sucesso do seu financiamento e regularização.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute left-0 right-0 top-8 h-0.5 bg-[#E4E3E0] z-0" />
          <div className="md:hidden absolute left-8 top-0 bottom-0 w-0.5 bg-[#E4E3E0] z-0" />

          <div className="flex flex-col md:flex-row gap-10 md:gap-8 justify-between relative z-10">
            {HOW_IT_WORKS.map((step) => {
              const isLast = step.step === 3;
              return (
                <div
                  key={step.step}
                  id={`step-card-${step.step}`}
                  className="flex flex-row md:flex-col items-start md:items-center gap-6 md:text-center flex-1 group hover:-translate-y-1 transition-transform duration-300"
                >
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-extrabold border-4 border-[#F5F5F0] shrink-0 shadow-lg group-hover:scale-105 transition-all duration-300 font-heading ${
                      isLast
                        ? 'bg-[#D4AF37] text-white'
                        : 'bg-[#1B4332] text-[#D4AF37]'
                    }`}
                  >
                    {step.step}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-bold text-[#1B4332] group-hover:text-[#D4AF37] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.desc}
                    </p>
                    {step.details && (
                      <p className="text-xs text-gray-600 bg-white p-3 rounded-xl border border-[#E4E3E0] mt-2">
                        {step.details}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

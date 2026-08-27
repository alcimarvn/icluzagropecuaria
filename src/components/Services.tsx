import { useState } from 'react';
import { SERVICES } from '../data/content';
import { ServiceItem } from '../types';
import ServiceModal from './ServiceModal';
import { ArrowRight, ChevronRight, CheckCircle2, BadgePercent, MapPin, Sprout } from 'lucide-react';

interface ServicesProps {
  onOpenConsultation: (serviceType?: string) => void;
}

export default function Services({ onOpenConsultation }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'credito-rural':
        return <BadgePercent className="w-5 h-5 text-[#D4AF37]" />;
      case 'regularizacao-fundiaria':
        return <MapPin className="w-5 h-5 text-[#D4AF37]" />;
      case 'consultoria-agronomica':
        return <Sprout className="w-5 h-5 text-[#D4AF37]" />;
      default:
        return <Sprout className="w-5 h-5 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="servicos" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#F5F5F0] relative border-b border-[#E4E3E0]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B4332]/5 rounded-full w-fit border border-[#1B4332]/10 mx-auto">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">
              Nossas Especialidades
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B4332]">
            Nossos Serviços
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto pt-2 leading-relaxed">
            Soluções completas e integradas para impulsionar a produtividade, garantir a segurança jurídica e viabilizar o crescimento financeiro do seu agronegócio no Maranhão.
          </p>
        </div>

        {/* Services Grid matching Natural Tones design */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 border border-[#E4E3E0] flex flex-col group relative overflow-hidden"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Top subtle highlight */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-transparent group-hover:bg-[#D4AF37] transition-colors duration-300 z-10" />

              {/* Service Photo Header Container */}
              <div className="w-full h-48 sm:h-52 rounded-2xl overflow-hidden mb-6 relative border border-[#E4E3E0] shrink-0 bg-[#F5F5F0]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Floating Icon Badge */}
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#1B4332]/90 backdrop-blur-xs flex items-center justify-center shadow-md border border-white/20">
                  {getServiceIcon(service.id)}
                </div>

                {/* Subtitle tag on photo */}
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[11px] font-heading font-semibold text-white/90 drop-shadow-xs flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                    {service.id === 'credito-rural' && 'Plano Safra & Financiamentos'}
                    {service.id === 'regularizacao-fundiaria' && 'INCRA, CAR & Segurança Jurídica'}
                    {service.id === 'consultoria-agronomica' && 'Manejo, Solos & Produtividade'}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4332] mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                {service.title}
              </h3>

              {/* Short Description */}
              <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-1">
                {service.shortDesc}
              </p>

              {/* Key Bullet Points */}
              <div className="w-full text-left bg-[#F5F5F0] rounded-2xl p-4 mb-6 border border-[#E4E3E0] space-y-2">
                {service.highlights.slice(0, 2).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="w-full flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#E4E3E0]">
                <button
                  id={`btn-details-${service.id}`}
                  onClick={() => setSelectedService(service)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F5F5F0] hover:bg-[#eeeee8] text-[#1B4332] font-heading font-semibold text-xs border border-[#E4E3E0] transition-colors cursor-pointer"
                >
                  <span>Ver Detalhes</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>

                <button
                  id={`btn-quote-${service.id}`}
                  onClick={() => onOpenConsultation(service.title)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1B4332] hover:bg-[#153427] text-white font-heading font-semibold text-xs transition-colors shadow-xs cursor-pointer"
                >
                  <span>Solicitar</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Consultation Banner */}
        <div className="mt-14 bg-[#1B4332] rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#D4AF37]/30">
          <div className="relative z-10 space-y-2 text-center md:text-left">
            <span className="text-xs uppercase font-heading font-bold tracking-wider text-[#D4AF37] bg-white/10 px-3 py-1 rounded-full">
              Atendimento Sob Medida
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
              Precisa de um projeto personalizado ou regularização urgente?
            </h3>
            <p className="text-sm text-gray-300 max-w-2xl">
              Nossa equipe técnica realiza a análise preliminar da documentação e da sua propriedade sem custo inicial.
            </p>
          </div>

          <button
            id="services-cta-custom-evaluation"
            onClick={() => onOpenConsultation()}
            className="relative z-10 px-6 py-3.5 bg-[#D4AF37] text-[#012d1d] font-heading font-bold text-sm rounded-xl hover:bg-[#c49f2e] hover:scale-105 hover:shadow-xl transition-all duration-300 shadow-md shrink-0 cursor-pointer flex items-center gap-2"
          >
            <span>Falar com o Responsável Técnico</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Modal for Service Details */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={(serviceTitle) => {
          setSelectedService(null);
          onOpenConsultation(serviceTitle);
        }}
      />
    </section>
  );
}

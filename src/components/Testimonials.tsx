import { useState } from 'react';
import { Quote, Star, MapPin } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export default function Testimonials() {
  const [filter, setFilter] = useState<'Todos' | 'Agricultura' | 'Pecuária' | 'Mista'>('Todos');

  const filteredTestimonials = filter === 'Todos'
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.activity === filter);

  return (
    <section id="depoimentos" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#F5F5F0] relative border-b border-[#E4E3E0]">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B4332]/5 rounded-full w-fit border border-[#1B4332]/10 mx-auto">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">
              Depoimentos Reais
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B4332]">
            O Que Dizem Nossos Clientes
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
            A confiança de produtores rurais de diversas regiões do Maranhão que já transformaram seus negócios com nossa assessoria.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {['Todos', 'Agricultura', 'Pecuária', 'Mista'].map((category) => (
              <button
                key={category}
                id={`filter-testimonials-${category}`}
                onClick={() => setFilter(category as any)}
                className={`px-4 py-1.5 rounded-full font-heading text-xs font-semibold transition-all ${
                  filter === category
                    ? 'bg-[#1B4332] text-white shadow-sm'
                    : 'bg-white text-[#1B4332] hover:bg-gray-50 border border-[#E4E3E0]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {filteredTestimonials.map((item, index) => (
            <div
              key={item.id}
              id={`testimonial-card-${item.id}`}
              className="bg-white p-8 rounded-3xl relative mt-4 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group border border-[#E4E3E0] flex flex-col justify-between"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Quote bubble icon */}
              <div className="absolute -top-5 left-8 w-11 h-11 bg-[#D4AF37] rounded-2xl flex items-center justify-center text-[#1B4332] shadow-md group-hover:scale-105 transition-transform duration-300">
                <Quote className="w-5 h-5 fill-current" />
              </div>

              <div className="pt-2">
                {/* 5-star rating */}
                <div className="flex items-center gap-1 text-[#D4AF37] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-gray-700 italic mb-8 leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-[#E4E3E0]">
                <div className="w-12 h-12 rounded-2xl bg-[#1B4332] text-[#D4AF37] flex items-center justify-center font-heading font-extrabold text-base shadow-sm shrink-0">
                  {item.initials}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm sm:text-base text-[#1B4332]">
                    {item.author}
                  </h4>
                  <p className="text-xs text-gray-500 font-medium">
                    {item.role}
                  </p>
                  <p className="text-[11px] text-[#D4AF37] font-semibold flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {item.city}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

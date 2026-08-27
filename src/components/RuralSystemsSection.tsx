import { useState, useMemo } from 'react';
import { RURAL_SYSTEMS, COMPANY_INFO } from '../data/content';
import {
  ExternalLink,
  Search,
  Building2,
  FileCheck,
  ShieldCheck,
  Trees,
  Scale,
  HelpCircle,
  Sparkles,
  ArrowUpRight,
  Info
} from 'lucide-react';

interface RuralSystemsSectionProps {
  onOpenConsultation: (serviceType?: string) => void;
}

export default function RuralSystemsSection({ onOpenConsultation }: RuralSystemsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'Todos os Sistemas' },
    { id: 'fundiario', label: 'Fundiário & INCRA' },
    { id: 'ambiental', label: 'Ambiental & CAR' },
    { id: 'fiscal', label: 'Fiscal & Tributário' },
    { id: 'maranhao', label: 'Órgãos do Maranhão' },
  ];

  const filteredSystems = useMemo(() => {
    return RURAL_SYSTEMS.filter((sys) => {
      const matchesCategory = activeCategory === 'all' || sys.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        sys.name.toLowerCase().includes(q) ||
        sys.acronym.toLowerCase().includes(q) ||
        sys.organ.toLowerCase().includes(q) ||
        sys.description.toLowerCase().includes(q) ||
        sys.requiredInfo.some((info) => info.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'fundiario':
        return <Scale className="w-4 h-4 text-[#D4AF37]" />;
      case 'ambiental':
        return <Trees className="w-4 h-4 text-emerald-600" />;
      case 'fiscal':
        return <FileCheck className="w-4 h-4 text-amber-600" />;
      case 'maranhao':
        return <Building2 className="w-4 h-4 text-[#1B4332]" />;
      default:
        return <Building2 className="w-4 h-4 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="consultas-rurais" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#E4E3E0] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F5F0] border border-[#E4E3E0] text-[#1B4332] text-xs font-heading font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Central de Consultas Oficiais</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1B4332] tracking-tight">
            Sistemas de Consultas de Imóveis Rurais
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed font-sans">
            Acesse rapidamente as principais bases de dados federais e estaduais para checar a situação fundiária, ambiental e fiscal da sua propriedade.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              id="search-rural-systems-input"
              type="text"
              placeholder="Buscar por nome, sigla ou documento (ex: SIGEF, CAR, CCIR, INCRA, SEMA, NIRF, CIB)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-[#F5F5F0] border border-[#E4E3E0] rounded-2xl text-sm text-[#1B4332] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#1B4332] focus:bg-white transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-[#1B4332] px-2 py-1 bg-white border border-[#E4E3E0] rounded-lg cursor-pointer"
              >
                Limpar
              </button>
            )}
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`filter-category-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-heading font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1B4332] text-white shadow-xs'
                      : 'bg-[#F5F5F0] text-gray-700 hover:bg-[#eaeae4] border border-[#E4E3E0]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Systems Grid */}
        {filteredSystems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSystems.map((system) => (
              <div
                key={system.id}
                id={`card-system-${system.id}`}
                className="bg-[#F5F5F0] rounded-3xl p-6 sm:p-7 border border-[#E4E3E0] hover:border-[#1B4332]/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Highlight Badge */}
                {system.highlight && (
                  <div className="absolute top-0 right-0 bg-[#D4AF37] text-[#1B4332] text-[10px] font-heading font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl shadow-2xs">
                    Mais Acessado
                  </div>
                )}

                <div>
                  {/* Top Organ & Category */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="p-2 rounded-xl bg-white border border-[#E4E3E0] shrink-0">
                      {getCategoryIcon(system.category)}
                    </span>
                    <span className="text-[11px] font-heading font-bold text-gray-500 uppercase tracking-wide truncate">
                      {system.organ}
                    </span>
                  </div>

                  {/* System Acronym & Title */}
                  <h3 className="font-serif text-xl font-bold text-[#1B4332] group-hover:text-[#D4AF37] transition-colors duration-200">
                    {system.name}
                  </h3>
                  <div className="text-xs font-heading font-bold text-[#D4AF37] mt-0.5 mb-3">
                    {system.acronym}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                    {system.description}
                  </p>

                  {/* Required Info Pills */}
                  <div className="mb-6 pt-3 border-t border-[#E4E3E0]/70">
                    <div className="text-[11px] font-heading font-bold text-[#1B4332] mb-2 flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Documentos / Dados necessários para consulta:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {system.requiredInfo.map((info, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] px-2.5 py-1 rounded-lg bg-white border border-[#E4E3E0] text-gray-700 font-medium"
                        >
                          {info}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-[#E4E3E0] flex flex-col sm:flex-row items-center gap-2.5">
                  <a
                    href={system.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`link-portal-${system.id}`}
                    className="w-full sm:flex-1 py-2.5 px-4 bg-[#1B4332] hover:bg-[#153427] text-white font-heading font-semibold text-xs rounded-xl shadow-2xs flex items-center justify-center gap-1.5 transition-colors group-hover:shadow-md cursor-pointer"
                  >
                    <span>Acessar Portal Oficial</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </a>

                  <button
                    onClick={() => onOpenConsultation(`Regularização & Certidão (${system.acronym})`)}
                    id={`btn-help-${system.id}`}
                    className="w-full sm:w-auto py-2.5 px-3 bg-white hover:bg-gray-100 text-[#1B4332] font-heading font-semibold text-xs rounded-xl border border-[#E4E3E0] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    title="Solicitar suporte da I.C. Luz para este sistema"
                  >
                    <span>Ajuda I.C. Luz</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#F5F5F0] rounded-3xl border border-[#E4E3E0] p-8">
            <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h4 className="font-serif text-lg font-bold text-[#1B4332]">Nenhum sistema encontrado</h4>
            <p className="text-sm text-gray-600 mt-1 max-w-md mx-auto">
              Não encontramos nenhum sistema com o termo "{searchQuery}". Tente usar palavras como CAR, SIGEF, CCIR, INCRA ou ITERMA.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-4 py-2 bg-[#1B4332] text-white rounded-xl text-xs font-heading font-semibold cursor-pointer"
            >
              Ver todos os sistemas
            </button>
          </div>
        )}

        {/* Technical Advisory Callout */}
        <div className="mt-14 bg-[#1B4332] text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-xl border border-[#1B4332]/40">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 rounded-full bg-[#D4AF37]/10 blur-2xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D4AF37] text-xs font-heading font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Importante para Produtores & Proprietários</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
                Identificou pendências cadastrais, sobreposições ou inconsistências nos seus dados?
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                A sincronização entre <strong>SIGEF (INCRA)</strong>, <strong>SICAR (Ambiental)</strong>, <strong>CCIR</strong> e <strong>CAFIR/CIB (Receita Federal)</strong> é obrigatória para liberação de financiamentos bancários e transferências cartorárias. A equipe da <strong>{COMPANY_INFO.name}</strong> realiza o saneamento cadastral e a retificação técnica completa do seu imóvel.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                onClick={() => onOpenConsultation('Diagnóstico Cadastral e Regularização')}
                id="btn-advisory-cta"
                className="w-full py-3.5 px-6 bg-[#D4AF37] hover:bg-[#c49f2e] text-[#1B4332] font-heading font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Solicitar Diagnóstico Cadastral</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                  'Olá! Gostaria de uma assessoria para consultar e regularizar os dados do meu imóvel rural no SIGEF / CAR / CCIR.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-6 bg-white/10 hover:bg-white/20 text-white font-heading font-semibold text-xs rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Tirar Dúvida via WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

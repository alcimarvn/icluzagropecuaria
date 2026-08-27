import { ServiceItem, TestimonialItem, BenefitItem, StepItem, RuralSystemItem } from '../types';

export const COMPANY_INFO = {
  name: 'I.C. Luz Agropecuária Ltda',
  brandName: 'I.C. Luz Agropecuária',
  subtitle: 'Consultoria Rural Especializada',
  tagline: 'Consultoria Especializada em Crédito Rural e Regularização de Imóveis Rurais',
  cnpj: '08.468.901/0001-14',
  whatsappRaw: '5598984213392',
  whatsappDisplay: '(98) 98421-3392',
  address: 'Vila dos Técnicos, Casa 15, Centro, Zé Doca - MA, CEP 65365-000',
  city: 'Zé Doca - MA',
  responsavelTecnico: {
    name: 'Alcimar Viana Nascimento',
    title: 'Engenheiro Agrônomo',
    crea: 'CREA-MA / Responsável Técnico',
    bio: 'Com vasta experiência no agronegócio maranhense, Alcimar lidera a equipe técnica da I.C. Luz Agropecuária. Sua expertise engloba planejamento estratégico, viabilidade econômica de projetos rurais, e profundo conhecimento das normativas fundiárias e ambientais da região.',
    specialties: [
      'Crédito Rural Sustentável (PRONAF, PRONAMP, Outros)',
      'Gestão e Elaboração de Projetos Agropecuários',
      'Georreferenciamento e Regularização Fundiária (INCRA/SIGEF)',
      'Licenciamento Ambiental e Cadastro Ambiental Rural (CAR)'
    ]
  }
};

export const IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaAJmx0iYMn6KUJM7hzXnqwmDlCczOptcg56D109Qw_t93CVHZ9pgoypYJGHrmroQ8C2gtEdug2_sBSGuOJcDcVaQSwemlxwCqB9EborgOCfg9QV8gVN0mREIuLl7flanybULTMzrD9U3L-r-pRBWh_Avx-IhzndhQhfnpjPAI58JYxasVojCDmSHmBMdPWuqatB0MQyjx7nRUeVrm6xuIUnGSmxSjOG_T1SFnAVBDhJOWYsmx81FQRw',
  about: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  serviceCredito: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
  serviceRegularizacao: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
  serviceAgronomia: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1200&q=80'
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'credito-rural',
    title: 'Crédito Rural',
    shortDesc: 'Elaboração de projetos técnicos e econômicos consistentes para aprovação de financiamentos junto a instituições financeiras, otimizando taxas e prazos para custeio, investimento e comercialização.',
    fullDesc: 'A I.C. Luz Agropecuária estrutura projetos técnicos completos e fundamentados de acordo com os manuais de crédito do Banco Central e as exigências do Banco do Brasil, Banco do Nordeste (BNB), Caixa, Sicredi e Sicoob. Atuamos desde o diagnóstico preliminar de viabilidade e enquadramento até a liberação final das parcelas do recurso.',
    image: IMAGES.serviceCredito,
    icon: 'BadgePercent',
    highlights: [
      'Projetos de Custeio Agrícola e Pecuário',
      'Financiamento de Máquinas e Equipamentos (Moderfrota/Inovagro)',
      'Enquadramento PRONAF, PRONAMP e Grandes Produtores',
      'Elaboração de Fluxo de Caixa e Cronograma Físico-Financeiro',
      'Acompanhamento e Vistorias Técnicas Periódicas'
    ],
    documentsRequired: [
      'Documento do Imóvel (Matrícula atualizada ou posse consolidada)',
      'Cadastro Ambiental Rural (CAR) e CCIR/ITR quitados',
      'Documentos pessoais e comprovação de renda/produção',
      'Orçamentos proforma de insumos ou maquinários'
    ],
    targetAudience: 'Produtores de grãos, pecuaristas, hortifrutigranjeiros e agroindústrias que buscam recursos com as melhores taxas do Plano Safra.',
    creditLines: ['PRONAF (Custeio e Investimento)', 'PRONAMP', 'FNE Rural (Banco do Nordeste)', 'Moderfrota & RenovAgro', 'Custeio Livre / CPR']
  },
  {
    id: 'regularizacao-fundiaria',
    title: 'Regularização Fundiária e Ambiental',
    shortDesc: 'Condução de processos de georreferenciamento (INCRA), CAR (Cadastro Ambiental Rural), licenciamentos e obtenção de outorgas, garantindo total conformidade legal da sua propriedade.',
    fullDesc: 'Garantir a segurança jurídica da sua terra é o primeiro passo para valorizar seu patrimônio e viabilizar financiamentos bancários. Cuidamos de todo o processo técnico de medição com GPS de alta precisão (RTK), certificação no SIGEF/INCRA, retificação de áreas e conformidade ambiental junto aos órgãos competentes (SEMA-MA e IBAMA).',
    image: IMAGES.serviceRegularizacao,
    icon: 'MapPinCheckInside',
    highlights: [
      'Georreferenciamento de Imóveis Rurais (Norma Técnica INCRA/SIGEF)',
      'Cadastro Ambiental Rural (CAR) e Retificação de Sobreposições',
      'CCIR (Certificado de Cadastro de Imóvel Rural) e ITR',
      'Licenciamento Ambiental e Outorga de Recursos Hídricos',
      'Processos de Usucapião e Desmembramento/Remembramento'
    ],
    documentsRequired: [
      'Título de Domínio / Escritura ou Contrato de Compra e Venda',
      'Certidão de Inteiro Teor da Matrícula no Cartório de RI',
      'Identificação dos confrontantes e divisas históricas',
      'Documentos pessoais do titular da posse/propriedade'
    ],
    targetAudience: 'Proprietários e posseiros rurais que precisam legalizar o imóvel, resolver sobreposições ou obter o título definitivo.',
    creditLines: ['Indispensável para qualquer operação bancária e venda segura']
  },
  {
    id: 'consultoria-agronomica',
    title: 'Consultoria Agronômica',
    shortDesc: 'Acompanhamento técnico especializado, planejamento de safras, análise de solos, recomendação de insumos e implementação de tecnologias para maximizar a rentabilidade da sua produção.',
    fullDesc: 'Nossa assessoria agronômica de campo atua lado a lado com o produtor rural no Maranhão. Aplicamos metodologias com base em ciência e dados práticos para correção de solos, manejo integrado de pragas e doenças, dimensionamento de pastagens e escolha assertiva de cultivares adaptadas ao clima regional.',
    image: IMAGES.serviceAgronomia,
    icon: 'Sprout',
    highlights: [
      'Amostragem e Interpretação de Análises Químicas e Físicas do Solo',
      'Recomendação Técnica de Calagem, Gessagem e Adubação',
      'Planejamento de Rotação de Culturas (Soja, Milho, Pastagens)',
      'Manejo Racional e Recuperação de Pastagens Degradadas',
      'Emissão de Laudos de Avaliação e Perícias Agronômicas'
    ],
    documentsRequired: [
      'Histórico de cultivo dos últimos 3 anos',
      'Mapeamento da área e talhões',
      'Análises de solo recentes (ou agendamos a coleta)'
    ],
    targetAudience: 'Agricultores e pecuaristas que desejam elevar a produtividade por hectare e reduzir perdas.',
    creditLines: ['Integrado aos projetos de custeio para máxima eficiência técnica']
  }
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'agilidade',
    icon: 'Zap',
    title: 'Agilidade',
    desc: 'Processos otimizados para rápida tramitação de projetos e documentos junto aos bancos e cartórios.'
  },
  {
    id: 'expertise',
    icon: 'ShieldCheck',
    title: 'Expertise Técnica',
    desc: 'Profissionais altamente qualificados, credenciados no CREA-MA e sempre atualizados com as normas do setor.'
  },
  {
    id: 'aprovacao',
    icon: 'Award',
    title: 'Alta Taxa de Aprovação',
    desc: 'Histórico comprovado de sucesso na aprovação de crédito rural e regularizações fundiárias no Maranhão.'
  },
  {
    id: 'atendimento',
    icon: 'Headphones',
    title: 'Atendimento Personalizado',
    desc: 'Soluções sob medida para a realidade, tamanho de área e necessidade específica de cada produtor.'
  }
];

export const HOW_IT_WORKS: StepItem[] = [
  {
    step: 1,
    title: 'Diagnóstico',
    desc: 'Análise detalhada da situação da propriedade, documentação fundiária e objetivos do produtor rural.',
    details: 'Realizamos a checagem preliminar de certidões, restrições ambientais (CAR/SIGEF) e limites de crédito disponíveis.'
  },
  {
    step: 2,
    title: 'Projeto & Execução',
    desc: 'Elaboração técnica rigorosa e acompanhamento minucioso de todas as etapas junto a bancos ou órgãos públicos.',
    details: 'Coleta de coordenadas em campo, cálculos agronômicos, elaboração de peças técnicas (RTK/ART) e protocolo formal.'
  },
  {
    step: 3,
    title: 'Resultados',
    desc: 'Aprovação do crédito, regularização concluída e suporte contínuo para o produtor.',
    details: 'Liberação do recurso na conta do produtor, emissão de certidões definitivas e acompanhamento da safra.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    quote: 'A equipe da I.C. Luz foi fundamental para a aprovação do meu custeio agrícola. Processo rápido e sem dores de cabeça.',
    author: 'João M.',
    role: 'Produtor de Grãos',
    city: 'Zé Doca - MA',
    initials: 'JM',
    activity: 'Agricultura'
  },
  {
    id: '2',
    quote: 'Regularizamos toda a documentação da fazenda com a assessoria deles. Georreferenciamento impecável e sem exigências do cartório.',
    author: 'Antônio S.',
    role: 'Pecuarista',
    city: 'Santa Luzia - MA',
    initials: 'AS',
    activity: 'Pecuária'
  },
  {
    id: '3',
    quote: 'A consultoria agronômica aumentou nossa produtividade em 20% na última safra de milho e pastagem. Recomendo de olhos fechados.',
    author: 'Maria F.',
    role: 'Agricultora e Pecuarista',
    city: 'Bom Jardim - MA',
    initials: 'MF',
    activity: 'Mista'
  },
  {
    id: '4',
    quote: 'Consegui a liberação do FNE no Banco do Nordeste em tempo recorde para compra do trator. O Alcimar acompanha tudo de perto.',
    author: 'Raimundo N.',
    role: 'Produtor Rural',
    city: 'Santa Inês - MA',
    initials: 'RN',
    activity: 'Agricultura'
  }
];

export const REGIONS_SERVED = [
  'Zé Doca',
  'Santa Luzia',
  'Bom Jardim',
  'Santa Inês',
  'Pindaré-Mirim',
  'Governador Newton Bello',
  'Nova Olinda do Maranhão',
  'Maranhãozinho',
  'Centro do Guilherme',
  'Presidente Médici'
];

export const FAQ_ITEMS = [
  {
    q: 'Quanto tempo leva para aprovar um projeto de Crédito Rural?',
    a: 'O tempo médio varia entre 15 a 60 dias a depender da instituição financeira e da documentação do imóvel. Com nossa assessoria preliminar que entrega o projeto 100% em conformidade, o tempo de análise cai significativamente.'
  },
  {
    q: 'Minha propriedade ainda tem apenas posse, consigo regularizar ou pegar crédito?',
    a: 'Sim! Realizamos o diagnóstico da cadeia dominial, fazemos o levantamento topográfico/georreferenciamento e conduzimos o processo de regularização fundiária para viabilizar tanto a titularidade quanto o acesso às linhas de crédito que aceitam posse qualificada.'
  },
  {
    q: 'Quais bancos a I.C. Luz atende?',
    a: 'Elaboramos projetos compatíveis com todos os principais agentes do crédito rural brasileiro: Banco do Brasil, Banco do Nordeste (BNB), Caixa Econômica, Sicredi, Sicoob, Bradesco e Santander.'
  },
  {
    q: 'O que é necessário para solicitar uma avaliação gratuita?',
    a: 'Basta preencher nosso formulário online ou enviar uma mensagem pelo WhatsApp informando a localização da propriedade, tamanho aproximado em hectares e o que você precisa (Crédito, CAR, Geo ou Consultoria).'
  }
];

export const RURAL_SYSTEMS: RuralSystemItem[] = [
  {
    id: 'sigef',
    name: 'SIGEF - Sistema de Gestão Fundiária',
    acronym: 'SIGEF / INCRA',
    organ: 'INCRA - Instituto Nacional de Colonização e Reforma Agrária',
    category: 'fundiario',
    categoryLabel: 'Fundiário & Georreferenciamento',
    description: 'Consulta pública oficial de parcelas georreferenciadas, certificações vigentes de imóveis rurais e validação de sobreposições de limites.',
    requiredInfo: ['Código do Imóvel (SNCR)', 'Nome do Imóvel', 'Município / UF', 'CPF/CNPJ do Titular'],
    url: 'https://sigef.incra.gov.br/consultar/parcelas/',
    highlight: true
  },
  {
    id: 'sicar',
    name: 'SICAR - Consulta Pública do CAR',
    acronym: 'SICAR / SFB',
    organ: 'Serviço Florestal Brasileiro / Ministério do Meio Ambiente',
    category: 'ambiental',
    categoryLabel: 'Ambiental & Reserva Legal',
    description: 'Acesso à base nacional do Cadastro Ambiental Rural para verificar status de inscrição, recibo, área de preservação (APP) e Reserva Legal.',
    requiredInfo: ['Número do Recibo do CAR', 'Município', 'Estado (MA)'],
    url: 'https://consultapublica.car.gov.br/',
    highlight: true
  },
  {
    id: 'ccir',
    name: 'SNCR - Emissão e Validação do CCIR',
    acronym: 'CCIR / INCRA',
    organ: 'INCRA / SERPRO',
    category: 'fundiario',
    categoryLabel: 'Cadastro & Titularidade',
    description: 'Emissão da Guia e Certificado de Cadastro de Imóvel Rural (CCIR). Documento indispensável para transferir, arrendar, hipotecar ou financiar.',
    requiredInfo: ['Código do Imóvel Rural (13 dígitos)', 'UF / Município', 'CPF/CNPJ do Titular'],
    url: 'https://sncr.serpro.gov.br/ccir/emissao',
    highlight: true
  },
  {
    id: 'cafir',
    name: 'CAFIR / CIB - Cadastro de Imóveis Rurais',
    acronym: 'CAFIR / RFB',
    organ: 'Receita Federal do Brasil',
    category: 'fiscal',
    categoryLabel: 'Fiscal & Tributário',
    description: 'Consulta do comprovante de inscrição e situação cadastral do imóvel no Cadastro de Imóveis Rurais (CIB / antigo NIRF).',
    requiredInfo: ['Número do CIB / NIRF', 'CPF ou CNPJ do Proprietário'],
    url: 'https://servicos.receitafederal.gov.br/servicos/cafir/',
    highlight: false
  },
  {
    id: 'cnir',
    name: 'CNIR - Cadastro Nacional de Imóveis Rurais',
    acronym: 'CNIR / INCRA-RFB',
    organ: 'INCRA e Receita Federal (Base Integrada)',
    category: 'fundiario',
    categoryLabel: 'Integração Cadastral',
    description: 'Sistema integrador que vincula as informações cadastrais do INCRA (SNCR) com as informações fiscais da Receita Federal (CIB/NIRF).',
    requiredInfo: ['Conta gov.br do Titular ou Procurador', 'Código INCRA', 'NIRF/CIB'],
    url: 'https://cnir.serpro.gov.br/',
    highlight: false
  },
  {
    id: 'iterma',
    name: 'ITERMA - Regularização Fundiária no MA',
    acronym: 'ITERMA',
    organ: 'Instituto de Colonização e Terras do Maranhão',
    category: 'maranhao',
    categoryLabel: 'Regularização Estadual MA',
    description: 'Portal de serviços e acompanhamento de processos de regularização fundiária em terras públicas estaduais e assentamentos do Maranhão.',
    requiredInfo: ['Número do Processo', 'Município', 'CPF do Requerente'],
    url: 'https://iterma.ma.gov.br/',
    highlight: true
  },
  {
    id: 'siga-sema',
    name: 'SIGA SEMA-MA - Gestão Ambiental Maranhão',
    acronym: 'SIGA / SEMA-MA',
    organ: 'Secretaria de Estado do Meio Ambiente e Recursos Naturais do MA',
    category: 'maranhao',
    categoryLabel: 'Ambiental Estadual MA',
    description: 'Consulta de processos de licenciamento ambiental estadual, outorgas de uso de água, autorizações de supressão vegetal e CAR estadual.',
    requiredInfo: ['Número do Processo SEMA', 'CPF/CNPJ', 'Município'],
    url: 'https://siga.sema.ma.gov.br/',
    highlight: false
  },
  {
    id: 'itr-certidao',
    name: 'Certidão Negativa de Débitos do ITR',
    acronym: 'CND ITR / RFB',
    organ: 'Receita Federal / PGFN',
    category: 'fiscal',
    categoryLabel: 'Fiscal & Tributário',
    description: 'Emissão e validação de Certidão Negativa de Débitos relativos a Tributos Federais e à Dívida Ativa da União sobre o Imóvel Rural.',
    requiredInfo: ['Número do NIRF / CIB', 'CPF/CNPJ do Titular'],
    url: 'https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/itr',
    highlight: false
  }
];

// Conteúdo dos serviços da TOTH.
// Para atualizar textos, edite apenas este arquivo — não é necessário mexer
// em nenhum componente ou página.

export interface Service {
  title: string;
  description: string;
}

export interface ServiceCategory {
  slug: string;
  icon: 'licenciamento' | 'estudos' | 'outros';
  eyebrow: string;
  title: string;
  summary: string;
  items: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: 'licenciamento-ambiental',
    icon: 'licenciamento',
    eyebrow: 'Regularização',
    title: 'Licenciamento ambiental',
    summary:
      'Condução completa do processo de licenciamento junto aos órgãos ambientais competentes, para condomínios, indústrias e empresas em geral.',
    items: [
      {
        title: 'Licenciamento de condomínios',
        description:
          'Regularização ambiental de empreendimentos residenciais e condomínios, do diagnóstico inicial à emissão da licença.',
      },
      {
        title: 'Licenciamento industrial e empresarial',
        description:
          'Suporte técnico completo para indústrias e empresas que precisam operar em conformidade com a legislação ambiental vigente.',
      },
    ],
  },
  {
    slug: 'estudos-ambientais',
    icon: 'estudos',
    eyebrow: 'Análise técnica',
    title: 'Estudos ambientais',
    summary:
      'Elaboração dos estudos técnicos exigidos por lei para viabilizar, instalar ou operar empreendimentos com segurança jurídica e ambiental.',
    items: [
      {
        title: 'EIV-RIV',
        description:
          'Estudo e Relatório de Impacto de Vizinhança, exigido para empreendimentos que podem afetar a rotina de uma região.',
      },
      {
        title: 'EIA-RIMA',
        description:
          'Estudo e Relatório de Impacto Ambiental, obrigatório para empreendimentos de significativo impacto ambiental.',
      },
      {
        title: 'RAS e RAP',
        description:
          'Relatório Ambiental Simplificado e Relatório Ambiental Preliminar, usados em licenciamentos de menor complexidade.',
      },
      {
        title: 'PCA',
        description: 'Plano de Controle Ambiental, com as medidas de controle e mitigação de impactos do empreendimento.',
      },
      {
        title: 'PRAD',
        description:
          'Plano de Recuperação de Área Degradada, para restauração de áreas impactadas por atividades anteriores.',
      },
      {
        title: 'PBA',
        description: 'Plano Básico Ambiental, que detalha os programas ambientais de um empreendimento licenciado.',
      },
      {
        title: 'PGRS, PGRSS e PGRCC',
        description:
          'Planos de Gerenciamento de Resíduos Sólidos, de Serviços de Saúde e da Construção Civil, conforme a atividade do cliente.',
      },
      {
        title: 'Censo florístico',
        description: 'Levantamento e cadastro da vegetação existente em uma área, exigido em processos de supressão vegetal.',
      },
    ],
  },
  {
    slug: 'outros-servicos',
    icon: 'outros',
    eyebrow: 'Suporte especializado',
    title: 'Outros serviços',
    summary:
      'Serviços complementares que dão suporte técnico contínuo ao seu empreendimento, além do licenciamento e dos estudos obrigatórios.',
    items: [
      {
        title: 'Educação ambiental e comunicação social',
        description: 'Programas voltados à conscientização de comunidades e equipes envolvidas no empreendimento.',
      },
      {
        title: 'Assessoria ambiental (contrato)',
        description: 'Acompanhamento técnico contínuo para manter o empreendimento em conformidade ao longo do tempo.',
      },
      {
        title: 'Memorial descritivo de atividades',
        description: 'Documento técnico que descreve detalhadamente as atividades desenvolvidas no empreendimento.',
      },
      {
        title: 'Laudo cautelar de vizinhança',
        description: 'Registro técnico das condições de imóveis vizinhos antes do início de uma obra, para proteção de todas as partes.',
      },
      {
        title: 'Diagnóstico arqueológico e paleontológico',
        description: 'Avaliação técnica exigida em áreas com potencial de achados arqueológicos ou paleontológicos.',
      },
      {
        title: 'Laudos geológicos',
        description: 'Análise técnica das condições geológicas do terreno para subsidiar decisões do empreendimento.',
      },
    ],
  },
];

export const contact = {
  phone: '(21) 3645-4447',
  phoneHref: 'tel:+552136454447',
  whatsapp: '(21) 99633-6652',
  whatsappHref: 'https://wa.me/5521996336652',
  email: 'toth@tothambiental.com.br',
  address: 'Av. 22 de Maio, 6331, Ed. Hellix, Bl. 2, Sala 112, Itaboraí-RJ',
};

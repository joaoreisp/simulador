// --- INTERFACES (TIPAGEM) ---
// Definem o formato dos objetos para garantir segurança no código

export interface Course {
  code: string;       // Identificador único do curso
  name: string;       // Nome legível
  duration?: string;  // Duração (ex: 4 anos)
  notes?: string;     // Observações extras
}

export interface University {
  id: string;
  name: string;
  shortName: string;  // Sigla (ex: UESC)
  type: string;       // Pública ou Privada
  city: string;       // Cidade sede
  summary: string;    // Resumo descritivo
  courses: Course[];  // Lista de cursos
  curriculum: string; // Informação sobre a grade curricular
}

// --- DADOS DAS UNIVERSIDADES ---
// Lista estática com as 3 principais instituições da região
export const UNIVERSITIES: University[] = [
  {
    id: 'unex',
    shortName: 'UNEX',
    name: 'UNEX — Centro Universitário de Excelência (Itabuna)',
    type: 'Privada',
    city: 'Itabuna',
    summary: 'A UNEX (Centro Universitário de Excelência) possui campus em Itabuna com foco em cursos das áreas de Saúde, Direito, Administração e Tecnologia. Oferece estrutura moderna e cursos profissionais voltados ao mercado regional.',
    courses: [
      {code:'med', name:'Medicina', duration:'6 anos', notes:'Curso com laboratórios e estágios clínicos'},
      {code:'odonto', name:'Odontologia', duration:'5 anos', notes:'Clínica-escola e estágios supervisados'},
      {code:'vet', name:'Medicina Veterinária', duration:'5 anos', notes:'Laboratórios e fazenda escola em algumas unidades'},
      {code:'enf', name:'Enfermagem', duration:'4 anos', notes:'Estágios em hospitais parceiros'},
      {code:'bio', name:'Biomedicina', duration:'4 anos'},
      {code:'farm', name:'Farmácia', duration:'4 anos'},
      {code:'nut', name:'Nutrição', duration:'4 anos'},
      {code:'fisio', name:'Fisioterapia', duration:'4-5 anos'},
      {code:'psic', name:'Psicologia', duration:'5 anos'},
      {code:'dir', name:'Direito', duration:'5 anos'},
      {code:'si', name:'Sistemas de Informação', duration:'4-5 anos'}
    ],
    curriculum: 'Geralmente organizado por semestres, com disciplinas obrigatórias, optativas, práticas e estágio/TCC conforme o curso. Consulte PPCs oficiais para grades detalhadas.'
  },
  {
    id: 'uesc',
    shortName: 'UESC',
    name: 'UESC — Universidade Estadual de Santa Cruz',
    type: 'Pública',
    city: 'Ilhéus / atende Itabuna',
    summary: 'Universidade pública estadual com ampla oferta de cursos de graduação e programas de pós-graduação. Também tem oferta EaD em cursos como Letras, Pedagogia, Matemática e Biologia.',
    courses: [
      {code:'adm', name:'Administração'},
      {code:'cc', name:'Ciências Contábeis'},
      {code:'comp', name:'Ciência da Computação'},
      {code:'eco', name:'Economia'},
      {code:'dir', name:'Direito'},
      {code:'engc', name:'Engenharia Civil'},
      {code:'engmec', name:'Engenharia Mecânica'},
      {code:'engel', name:'Engenharia Elétrica'},
      {code:'med', name:'Medicina'},
      {code:'enf', name:'Enfermagem'},
      {code:'bio', name:'Biologia (EaD e presencial)'},
      {code:'mat', name:'Matemática (EaD)'},
      {code:'let', name:'Letras (EaD)'},
      {code:'ped', name:'Pedagogia (EaD)'}
    ],
    curriculum: 'Organização por semestres; disciplinas obrigatórias, optativas, estágios e TCC quando aplicável. Conferir páginas oficiais para matrizes completas.'
  },
  {
    id: 'ufsb',
    shortName: 'UFSB',
    name: 'UFSB — Universidade Federal do Sul da Bahia',
    type: 'Pública',
    city: 'Ilhéus (Campus Jorge Amado)',
    summary: 'Federal com proposta pedagógica inovadora baseada em Ciclos (Bacharelados Interdisciplinares - BI). Campus localizado na rodovia Ilhéus-Itabuna (ao lado da UESC).',
    courses: [
      {code:'bi_humanas', name:'BI em Humanidades', duration:'3 anos', notes:'Primeiro ciclo. Permite progressão para Direito, Psicologia, etc.'},
      {code:'bi_artes', name:'BI em Artes', duration:'3 anos', notes:'Primeiro ciclo.'},
      {code:'bi_ciencias', name:'BI em Ciências', duration:'3 anos', notes:'Primeiro ciclo. Base para Engenharias, Oceanografia, etc.'},
      {code:'bi_saude', name:'BI em Saúde', duration:'3 anos', notes:'Primeiro ciclo. Base para Medicina (seleção interna).'},
      {code:'med', name:'Medicina', duration:'+4 anos', notes:'Segundo ciclo (acesso via BI Saúde).'},
      {code:'eng', name:'Engenharias', duration:'+2-3 anos', notes:'Segundo ciclo.'}
    ],
    curriculum: 'Sistema de Ciclos: O aluno entra no BI (3 anos) e depois opta por um curso profissionalizante (Li ou CPL) ou segue para pós-graduação.'
  }
];

// --- MÉTRICAS DE TRANSPORTE ---
// Valores reais e estimados para cálculo de passagem
export const TRANSPORT_METRICS = {
    ITABUNA: {
        fare: 3.70, // Tarifa municipal de Itabuna
        company: 'Atlântico Transportes',
        mainLines: ['BB06 (Centro/Hosp. Base)', 'BB23 (Jorge Amado)', 'BC03 (Califórnia)', 'BC16 (Maria Pinheiro)'],
        description: 'Tarifa única municipal (R$ 3,70). Integração disponível em terminais.'
    },
    ILHEUS: {
        fare: 4.80, // Tarifa municipal de Ilhéus
        company: 'Viametro / São Miguel',
        mainLines: ['28 (Salobrinho)', 'Olivença', 'Zona Sul', 'Teotônio Vilela', 'Centro'],
        description: 'Sistema municipal (R$ 4,80). Linhas para Salobrinho atendem diretamente a UESC e UFSB.'
    },
    INTERMUNICIPAL: {
        itabuna_salobrinho: 3.40, // Valor específico para estudantes/rota universitária (Exceção à regra)
        company: 'Rota Transportes'
    }
};

// --- REGRAS DE CUSTO ---
export const COST_RULES = {
  // Base de cálculo para o mês (dias que o aluno vai à aula)
  WEEKDAYS: 22,
  
  // Preço unitário subsidiado do Restaurante Universitário (UESC/UFSB Salobrinho)
  RU_PRICE_UNIT: 1.00, 
};

// --- LISTA DE BAIRROS ---
// Usada para popular os dropdowns de seleção
export const BAIRROS_POR_CIDADE: Record<string, string[]> = {
  Itabuna: [
    'Centro', 'Santo Antônio', 'São Caetano', 'Nova Itabuna', 'Ferradas', 
    'Califórnia', 'Fátima', 'Conceição', 'Pontalzinho', 'Jardim Vitória', 
    'Mangabinha', 'Zizo', 'São Judas', 'Alto Mirante'
  ],
  Ilhéus: [
    'Salobrinho', 'Centro', 'Pontal', 'Barra', 'Teotônio Vilela', 
    'Nelson Costa', 'Malhado', 'Olivença', 'Conquista', 'Iguape', 
    'Jardim Savóia', 'Zona Norte', 'Hernani Sá (Urbis)'
  ],
};

// --- INFO DAS CIDADES ---
// Textos informativos exibidos na aba "Cidades"
export const CITY_INFO = {
    itabuna: {
        name: 'Itabuna',
        description: 'Polo comercial do Sul da Bahia. Cidade movimentada, com custo de vida ligeiramente menor que Ilhéus em aluguéis.',
        neighborhoods: [
            { name: 'Centro', desc: 'Perto de tudo, comércio forte. Aluguéis mais caros, mas economiza transporte para UNEX/FTC.' },
            { name: 'São Caetano', desc: 'Bairro enorme, "cidade dentro da cidade". Muitas opções de comércio e aluguéis variados.' },
            { name: 'Jardim Vitória', desc: 'Bairro nobre, próximo ao shopping. Aluguéis mais altos, boa segurança.' },
            { name: 'Conceição', desc: 'Tradicional, próximo ao centro. Boas casas e apartamentos antigos.' },
            { name: 'Nova Itabuna', desc: 'Mais afastado, próximo à saída para Ilhéus. Opção para quem estuda na UESC mas quer morar em Itabuna.' }
        ]
    },
    ilheus: {
        name: 'Ilhéus',
        description: 'Cidade litorânea e turística. Custo de vida tende a ser mais alto devido ao turismo, especialmente no verão.',
        neighborhoods: [
            { name: 'Salobrinho', desc: 'O bairro da UESC. Vida universitária 100%. Aluguéis baratos, transporte gratuito para o campus, mas pouca opção de lazer noturno.' },
            { name: 'Pontal', desc: 'Zona Sul, perto do aeroporto. Bairro nobre, seguro, mas com aluguel caro e trânsito intenso na ponte.' },
            { name: 'Centro', desc: 'Histórico, perto de comércio. Bom para quem estuda na UFSB (transporte mais fácil).' },
            { name: 'Conquista', desc: 'Bairro popular próximo ao centro. Aluguéis mais acessíveis, região movimentada.' },
            { name: 'Malhado', desc: 'Próximo à central de abastecimento e praias da zona norte. Aluguel mediano.' }
        ]
    }
};
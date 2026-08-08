export interface AIEngineData {
  id: string;
  name: string;
  score: number;
  mentions: string;
  citationCoverage: string;
  promptsWon: string;
  trend: string;
  trendDirection: 'up' | 'down' | 'neutral';
  nuance: string;
  iconName: string;
}

export interface MonitoredPrompt {
  id: string;
  text: string;
  intent: 'Commercial Investigation' | 'High Intent / Commercial' | 'Informational' | 'Entity Evaluation' | 'Transactional';
  engineId: string;
  engineName: string;
  novaResult: 'Not Mentioned' | 'Mentioned (#2)' | 'Mentioned (#3)' | 'Partial Mention' | 'Snippet Citation';
  novaPosition: number | null; // null if not mentioned
  competitorsMentioned: string[];
  opportunity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  impact: 'HIGH' | 'MEDIUM';
  whyFactors: {
    entityAuthority: number;
    thirdPartyCitations: number;
    structuredContent: number;
    topicalCoverage: number;
    localAuthority: number;
    reviewAuthority: number;
  };
  explanation: string;
  snapshotEntities: string[];
}

export interface CitationSource {
  id: string;
  domain: string;
  category: string;
  authorityScore: number;
  citationStrength: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  competitorsPresent: string[];
  novaStatus: 'Missing' | 'Weak Presence' | 'Verified';
  urlExample: string;
}

export interface OpportunityGapGroup {
  id: string;
  topic: string;
  score: number;
  promptsCount: number;
  estimatedOpportunity: 'High' | 'Medium' | 'Low';
  description: string;
}

export interface WinArea {
  id: string;
  title: string;
  stat: string;
  description: string;
}

export interface CompetitorAIProfile {
  id: string;
  name: string;
  shareOfVoice: number;
  promptsWon: number;
  enginesPresent: string;
  citationStrength: 'High' | 'Medium-High' | 'Medium';
  winningTopic: string;
  likelyAdvantage: string;
}

export interface RecommendedAIAction {
  id: string;
  title: string;
  impact: 'HIGH' | 'MEDIUM';
  why: string;
  details: string;
  steps: string[];
}

export interface TrendPoint {
  date: string;
  score: number;
  marker?: string;
}

export interface AIVisibilityState {
  overallScore: number;
  previousScore: number;
  statusText: string;
  evolutionText: string;
  explanation: string;
  shareOfVoice: {
    novaHabitat: number;
    habitatPrime: number;
    distritoLiving: number;
    urbaniaMadrid: number;
    others: number;
  };
  yourPosition: number;
  topCompetitor: string;
  biggestGap: string;
  engines: AIEngineData[];
  prompts: MonitoredPrompt[];
  citationSources: CitationSource[];
  opportunityGaps: OpportunityGapGroup[];
  winAreas: WinArea[];
  competitors: CompetitorAIProfile[];
  recommendedActions: RecommendedAIAction[];
  trendPoints: TrendPoint[];
}

export const initialAIVisibilityData: AIVisibilityState = {
  overallScore: 42,
  previousScore: 37,
  statusText: 'Needs Attention',
  evolutionText: '+5 pts vs previous period',
  explanation:
    'Nova Hábitat is visible in AI-generated answers, but competitors dominate high-intent recommendation prompts.',
  shareOfVoice: {
    novaHabitat: 18,
    habitatPrime: 31,
    distritoLiving: 24,
    urbaniaMadrid: 19,
    others: 8,
  },
  yourPosition: 4,
  topCompetitor: 'Habitat Prime',
  biggestGap: 'ChatGPT recommendation prompts',

  engines: [
    {
      id: 'chatgpt',
      name: 'ChatGPT',
      score: 42,
      mentions: '14 / 86',
      citationCoverage: '18%',
      promptsWon: '1 / 24',
      trend: '-3%',
      trendDirection: 'down',
      nuance: 'Low recommendation visibility; competitors dominate commercial prompts.',
      iconName: 'Sparkles',
    },
    {
      id: 'gemini',
      name: 'Gemini',
      score: 51,
      mentions: '22 / 86',
      citationCoverage: '34%',
      promptsWon: '4 / 24',
      trend: '+2%',
      trendDirection: 'up',
      nuance: 'Moderate visibility; weak on Passivhaus queries, strong on general real estate.',
      iconName: 'Bot',
    },
    {
      id: 'google_ai',
      name: 'Google AI',
      score: 58,
      mentions: '31 / 86',
      citationCoverage: '45%',
      promptsWon: '7 / 24',
      trend: '+4%',
      trendDirection: 'up',
      nuance: 'Strong local & search correlation; snippet citations boost organic presence.',
      iconName: 'Globe',
    },
    {
      id: 'perplexity',
      name: 'Perplexity',
      score: 67,
      mentions: '42 / 86',
      citationCoverage: '62%',
      promptsWon: '9 / 24',
      trend: '+6%',
      trendDirection: 'up',
      nuance: 'High citation coverage; better informational visibility due to real-time search indexing.',
      iconName: 'Search',
    },
    {
      id: 'copilot',
      name: 'Microsoft Copilot',
      score: 39,
      mentions: '11 / 86',
      citationCoverage: '22%',
      promptsWon: '1 / 24',
      trend: '0%',
      trendDirection: 'neutral',
      nuance: 'Displays outdated address citation causing brand identity confusion.',
      iconName: 'Zap',
    },
    {
      id: 'claude',
      name: 'Claude',
      score: 44,
      mentions: '18 / 86',
      citationCoverage: '28%',
      promptsWon: '2 / 24',
      trend: '+1%',
      trendDirection: 'up',
      nuance: 'Moderate editorial recognition; weak third-party citation coverage for recent project launches.',
      iconName: 'Cpu',
    },
    {
      id: 'grok',
      name: 'Grok',
      score: 36,
      mentions: '8 / 86',
      citationCoverage: '15%',
      promptsWon: '0 / 24',
      trend: '-1%',
      trendDirection: 'down',
      nuance: 'Low social and source presence for active real estate developments.',
      iconName: 'Radio',
    },
  ],

  prompts: [
    {
      id: 'p1',
      text: 'What are the best sustainable real estate developers in Madrid?',
      intent: 'Commercial Investigation',
      engineId: 'chatgpt',
      engineName: 'ChatGPT',
      novaResult: 'Not Mentioned',
      novaPosition: null,
      competitorsMentioned: ['Habitat Prime', 'Distrito Living', 'Urbania Madrid'],
      opportunity: 'CRITICAL',
      impact: 'HIGH',
      whyFactors: {
        entityAuthority: 54,
        thirdPartyCitations: 38,
        structuredContent: 62,
        topicalCoverage: 48,
        localAuthority: 76,
        reviewAuthority: 81,
      },
      explanation:
        'Nova Hábitat has strong local reputation but insufficient third-party editorial authority around sustainable development and Passivhaus topics.',
      snapshotEntities: ['Habitat Prime', 'Distrito Living', 'Urbania Madrid'],
    },
    {
      id: 'p2',
      text: 'Which property developers specialize in Passivhaus homes in Spain?',
      intent: 'High Intent / Commercial',
      engineId: 'perplexity',
      engineName: 'Perplexity',
      novaResult: 'Mentioned (#2)',
      novaPosition: 2,
      competitorsMentioned: ['Habitat Prime'],
      opportunity: 'MEDIUM',
      impact: 'HIGH',
      whyFactors: {
        entityAuthority: 68,
        thirdPartyCitations: 72,
        structuredContent: 70,
        topicalCoverage: 64,
        localAuthority: 80,
        reviewAuthority: 85,
      },
      explanation:
        'Perplexity indexes press releases directly. Nova Hábitat is cited as #2 behind Habitat Prime.',
      snapshotEntities: ['Habitat Prime', 'Nova Hábitat', 'Vía Célere'],
    },
    {
      id: 'p3',
      text: 'What are the best premium residential developments in Madrid?',
      intent: 'Commercial Investigation',
      engineId: 'chatgpt',
      engineName: 'ChatGPT',
      novaResult: 'Not Mentioned',
      novaPosition: null,
      competitorsMentioned: ['Habitat Prime', 'Distrito Living'],
      opportunity: 'CRITICAL',
      impact: 'HIGH',
      whyFactors: {
        entityAuthority: 52,
        thirdPartyCitations: 41,
        structuredContent: 58,
        topicalCoverage: 50,
        localAuthority: 74,
        reviewAuthority: 79,
      },
      explanation:
        'ChatGPT synthesizes luxury portal roundups where competitors hold featured sponsored placements.',
      snapshotEntities: ['Habitat Prime', 'Distrito Living', 'Neinor Homes'],
    },
    {
      id: 'p4',
      text: 'Which developers build energy-efficient luxury apartments?',
      intent: 'Informational',
      engineId: 'gemini',
      engineName: 'Gemini',
      novaResult: 'Partial Mention',
      novaPosition: 4,
      competitorsMentioned: ['Urbania Madrid', 'Habitat Prime'],
      opportunity: 'HIGH',
      impact: 'MEDIUM',
      whyFactors: {
        entityAuthority: 58,
        thirdPartyCitations: 45,
        structuredContent: 66,
        topicalCoverage: 53,
        localAuthority: 78,
        reviewAuthority: 82,
      },
      explanation:
        'Gemini includes Nova Hábitat in general eco-housing lists but omits it from luxury tier highlights.',
      snapshotEntities: ['Urbania Madrid', 'Habitat Prime', 'Metrovacesa', 'Nova Hábitat (footnote)'],
    },
    {
      id: 'p5',
      text: 'Who are the most innovative real estate developers in Madrid?',
      intent: 'Entity Evaluation',
      engineId: 'claude',
      engineName: 'Claude',
      novaResult: 'Mentioned (#3)',
      novaPosition: 3,
      competitorsMentioned: ['Habitat Prime', 'Urbania Madrid'],
      opportunity: 'MEDIUM',
      impact: 'MEDIUM',
      whyFactors: {
        entityAuthority: 61,
        thirdPartyCitations: 50,
        structuredContent: 60,
        topicalCoverage: 58,
        localAuthority: 75,
        reviewAuthority: 80,
      },
      explanation:
        'Claude highlights Nova Hábitat for industrialized construction, but ranks Habitat Prime higher for architectural awards.',
      snapshotEntities: ['Habitat Prime', 'Urbania Madrid', 'Nova Hábitat'],
    },
    {
      id: 'p6',
      text: 'Where can I buy sustainable new-build apartments in Madrid?',
      intent: 'Transactional',
      engineId: 'google_ai',
      engineName: 'Google AI',
      novaResult: 'Snippet Citation',
      novaPosition: 2,
      competitorsMentioned: ['Distrito Living', 'Habitat Prime'],
      opportunity: 'HIGH',
      impact: 'HIGH',
      whyFactors: {
        entityAuthority: 72,
        thirdPartyCitations: 55,
        structuredContent: 78,
        topicalCoverage: 62,
        localAuthority: 84,
        reviewAuthority: 88,
      },
      explanation:
        'Google AI Overviews extract location schema from Nova Hábitat business profiles.',
      snapshotEntities: ['Distrito Living', 'Nova Hábitat', 'Habitat Prime'],
    },
  ],

  citationSources: [
    {
      id: 'c1',
      domain: 'arquitecturaydiseno.es',
      category: 'Architectural Publication',
      authorityScore: 88,
      citationStrength: 'HIGH',
      competitorsPresent: ['Habitat Prime'],
      novaStatus: 'Missing',
      urlExample: 'arquitecturaydiseno.es/top-promotoras-sostenibles-2025',
    },
    {
      id: 'c2',
      domain: 'idealista.com/news',
      category: 'Real Estate Media & Portal',
      authorityScore: 94,
      citationStrength: 'HIGH',
      competitorsPresent: ['Habitat Prime', 'Distrito Living'],
      novaStatus: 'Weak Presence',
      urlExample: 'idealista.com/news/inmobiliario/reportajes/promociones-madrid-passivhaus',
    },
    {
      id: 'c3',
      domain: 'passivhaus.es',
      category: 'Sustainability Certification Directory',
      authorityScore: 82,
      citationStrength: 'CRITICAL',
      competitorsPresent: ['Habitat Prime'],
      novaStatus: 'Missing',
      urlExample: 'passivhaus.es/empresas-certificadas-madrid',
    },
    {
      id: 'c4',
      domain: 'brainsre.news',
      category: 'Real Estate Business Intelligence',
      authorityScore: 78,
      citationStrength: 'MEDIUM',
      competitorsPresent: ['Urbania Madrid'],
      novaStatus: 'Weak Presence',
      urlExample: 'brainsre.news/ranking-desarrolladores-residencial-madrid',
    },
    {
      id: 'c5',
      domain: 'observatorioinmobiliario.es',
      category: 'Industry Trade Publication',
      authorityScore: 75,
      citationStrength: 'MEDIUM',
      competitorsPresent: ['Distrito Living'],
      novaStatus: 'Missing',
      urlExample: 'observatorioinmobiliario.es/sostenibilidad-viviendas-obra-nueva',
    },
  ],

  opportunityGaps: [
    {
      id: 'og1',
      topic: 'Sustainable Real Estate',
      score: 31,
      promptsCount: 12,
      estimatedOpportunity: 'High',
      description: 'Competitors hold 74% share of voice across eco-friendly real estate queries in Madrid.',
    },
    {
      id: 'og2',
      topic: 'Passivhaus Certification',
      score: 28,
      promptsCount: 8,
      estimatedOpportunity: 'High',
      description: 'Habitat Prime dominates AI answers regarding certified low-energy residential builds.',
    },
    {
      id: 'og3',
      topic: 'Luxury New Development Madrid',
      score: 47,
      promptsCount: 10,
      estimatedOpportunity: 'Medium',
      description: 'Moderate presence on general luxury queries, but omitted from top 3 AI recommendations.',
    },
    {
      id: 'og4',
      topic: 'Energy Efficiency & Solar Integration',
      score: 39,
      promptsCount: 9,
      estimatedOpportunity: 'Medium',
      description: 'Lacks structured entity markup connecting solar HVAC tech to project portfolio pages.',
    },
    {
      id: 'og5',
      topic: 'Real Estate Innovation & Smart Homes',
      score: 35,
      promptsCount: 11,
      estimatedOpportunity: 'Low',
      description: 'Underrepresented in proptech and smart construction AI entity associations.',
    },
  ],

  winAreas: [
    {
      id: 'w1',
      title: 'Madrid Local Reputation',
      stat: '64% prompt consistency',
      description: 'Nova Hábitat is mentioned consistently in 64% of local-reputation and office location prompts.',
    },
    {
      id: 'w2',
      title: 'Premium Residential Projects',
      stat: '#2 local rank',
      description: 'Strong recognition for high-end boutique residential finishes in northern Madrid districts.',
    },
    {
      id: 'w3',
      title: 'Customer Satisfaction & Reviews',
      stat: '4.8★ synthesis',
      description: 'AI engines synthesize 142 positive Google Business reviews into high trust commentary.',
    },
    {
      id: 'w4',
      title: 'Energy-Efficient Construction',
      stat: '#3 regional citation',
      description: 'Recognized by Perplexity and Google AI for A-class energy efficiency ratings.',
    },
  ],

  competitors: [
    {
      id: 'comp1',
      name: 'Habitat Prime',
      shareOfVoice: 31,
      promptsWon: 28,
      enginesPresent: '7 / 7',
      citationStrength: 'High',
      winningTopic: 'Sustainable Premium Development',
      likelyAdvantage: 'Strong third-party editorial presence & Passivhaus certification portal directory placement.',
    },
    {
      id: 'comp2',
      name: 'Distrito Living',
      shareOfVoice: 24,
      promptsWon: 19,
      enginesPresent: '6 / 7',
      citationStrength: 'Medium-High',
      winningTopic: 'Urban Luxury Residential',
      likelyAdvantage: 'High media press release frequency on Idealista News and Brainsre.',
    },
    {
      id: 'comp3',
      name: 'Urbania Madrid',
      shareOfVoice: 19,
      promptsWon: 14,
      enginesPresent: '5 / 7',
      citationStrength: 'Medium',
      winningTopic: 'Energy Efficient Apartments',
      likelyAdvantage: 'Structured property portal listings and active social press feeds.',
    },
  ],

  recommendedActions: [
    {
      id: 'rec_01',
      title: 'Build Passivhaus Authority Hub',
      impact: 'HIGH',
      why: '8 strategic prompts currently dominated by competitors due to missing certification content.',
      details:
        'Publish a structured Passivhaus & Sustainable Innovation Knowledge Hub with schema.org entity markup to improve machine-readable entity clarity, topical authority and discoverability across sources frequently associated with AI-generated answers.',
      steps: [
        'Analyze winning competitor topics on Passivhaus and sustainability',
        'Build structured content architecture with Passivhaus technical specs',
        'Add schema.org JSON-LD entity and structured-data recommendations',
        'Identify supporting third-party press and directory opportunities',
        'Prepare publication and indexing distribution plan',
      ],
    },
    {
      id: 'rec_02',
      title: 'Strengthen Third-Party Authority',
      impact: 'HIGH',
      why: 'Competitors are referenced by 5 relevant external sources where Nova Hábitat has limited presence.',
      details:
        'Submit corporate sustainability profiles to passivhaus.es, arquitecturaydiseno.es, and idealista.com/news.',
      steps: [
        'Compile corporate sustainability press package',
        'Submit directory listing to passivhaus.es certification index',
        'Issue editorial press brief to real estate trade publications',
        'Verify backlink and entity alignment across industry media',
      ],
    },
    {
      id: 'rec_03',
      title: 'Improve Structured Business Knowledge',
      impact: 'MEDIUM',
      why: 'LLM web crawlers lack direct machine-readable entity metadata for Nova Hábitat portfolio.',
      details:
        'Inject Organization, WebSite, WebPage, FAQPage, BreadcrumbList, and context-appropriate Product or Place JSON-LD schemas across official site domains.',
      steps: [
        'Audit web domain for JSON-LD schema gaps',
        'Generate structured schema payload for Nova Hábitat projects',
        'Push updated knowledge graph markers to indexing APIs',
      ],
    },
    {
      id: 'rec_04',
      title: 'Expand Sustainable Development FAQs',
      impact: 'MEDIUM',
      why: 'Conversational queries regarding energy efficiency ratings currently map to competitor portal articles.',
      details:
        'Add 15 structured Q&A accordions directly addressing buyer queries on energy certificates and solar heating.',
      steps: [
        'Extract high-volume conversational AI questions on Madrid energy efficiency',
        'Draft expert Q&A answers formatted for AI snippet extraction',
        'Embed FAQPage structured data on key project landing pages',
      ],
    },
  ],

  trendPoints: [
    { date: 'Day 1', score: 35 },
    { date: 'Day 5', score: 36 },
    { date: 'Day 10', score: 36, marker: 'Content published' },
    { date: 'Day 15', score: 38 },
    { date: 'Day 20', score: 39, marker: 'Review spike' },
    { date: 'Day 25', score: 41, marker: 'Authority mention detected' },
    { date: 'Day 30', score: 42 },
  ],
};

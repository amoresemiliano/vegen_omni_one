export type AutonomyLevel = 'AUTO' | 'APPROVAL_REQUIRED' | 'MANUAL';

export type ActionStatus =
  | 'Suggested'
  | 'Waiting Approval'
  | 'Approved'
  | 'Scheduled'
  | 'Executing'
  | 'Completed'
  | 'Failed'
  | 'Dismissed';

export type ActionCategory =
  | 'AI'
  | 'Social'
  | 'Local'
  | 'Search'
  | 'Reputation'
  | 'Content'
  | 'Website';

export type ActionSource =
  | 'AI Visibility'
  | 'Digital Presence Map'
  | 'Command Center'
  | 'Vegen Agent'
  | 'Local Presence'
  | 'Reputation';

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  source: ActionSource;
  category: ActionCategory;
  createdBy: 'Vegen Agent' | 'User' | 'System Monitoring';
  objective: string;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  confidence: 'High' | 'Medium-High' | 'Medium';
  autonomyLevel: AutonomyLevel;
  status: ActionStatus;
  steps: string[];
  signals: string[];
  expectedOutcome: string;
  observedOutcome: string;
  createdAt: string;
  updatedAt: string;
  executedAt?: string;
  isProactive?: boolean;
  targetChannel?: string;
  whyExplanation: {
    observed: string;
    competitiveEvidence: string;
    authorityGap: string;
    confidence: string;
    risks: string;
  };
  payload?: any;
}

export const initialUnifiedActions: ActionItem[] = [
  {
    id: 'act_01',
    title: 'Inconsistent Showroom Hours Sync',
    description:
      'Opening hours are inconsistent across 3 directory platforms (Bing Places, Apple Maps, TripAdvisor), causing lost showroom foot traffic in Madrid.',
    source: 'Digital Presence Map',
    category: 'Local',
    createdBy: 'Vegen Agent',
    objective: 'Eliminate brand identity friction and capture high-intent physical showroom traffic.',
    impact: 'HIGH',
    priority: 'CRITICAL',
    confidence: 'High',
    autonomyLevel: 'APPROVAL_REQUIRED',
    status: 'Waiting Approval',
    steps: [
      'Scan 12 active directory channel APIs',
      'Detect opening hour mismatch on Apple Maps & Bing Places',
      'Format Unified Master Hours payload: Mon-Fri 09:00-19:00 | Sat 10:00-14:00',
      'Dispatch direct sync API push to Apple Maps & Bing Places',
      'Verify sync verification status across listings',
    ],
    signals: [
      'Inconsistent weekend hours detected on Apple Maps',
      'TripAdvisor listing marked as permanently closed',
      'Foot-traffic intent drop of -18% on Saturdays',
    ],
    expectedOutcome: 'Sync 3 listings & restore 100% Brand Consistency score across local channels.',
    observedOutcome: 'Not yet measured',
    createdAt: 'Today, 08:30',
    updatedAt: 'Today, 08:30',
    isProactive: true,
    targetChannel: 'Apple Maps',
    whyExplanation: {
      observed: 'Vegen Omni One scanned 12 directory listings and detected weekend hours marked as Closed on Apple Maps while Google shows Open.',
      competitiveEvidence: 'Top regional rivals maintain 100% local profile consistency across Apple Maps and Bing.',
      authorityGap: 'Inconsistent operating hours signal reduced operational credibility to map search algorithms.',
      confidence: 'High',
      risks: 'None. Directly aligns public physical showroom schedule.',
    },
    payload: {
      affectedPlatforms: ['Bing Places', 'Apple Maps', 'TripAdvisor'],
      impactLevel: 'HIGH',
      estimatedGain: '+18% foot-traffic intent retention & +5 pts Brand Consistency',
      whyRecommends: 'Vegen Omni One scanned 12 directory listings and detected that weekend hours are listed as "Closed" on Apple Maps while Google shows "Open 10:00 - 14:00". Syncing all listings guarantees consistent customer experience.',
      currentValue: 'Inconsistent (Bing: Closed, Apple: 09:00-18:00, Google: 10:00-14:00)',
      proposedValue: 'Unified Master Hours: Mon-Fri 09:00 - 19:00 | Sat 10:00 - 14:00',
      previewContent: {
        type: 'hours_table',
        data: [
          { platform: 'Google Business', status: 'Correct', hours: 'Mon-Fri 09:00-19:00, Sat 10:00-14:00' },
          { platform: 'Apple Maps', status: 'Inconsistent', hours: 'Mon-Fri 09:00-18:00, Sat CLOSED' },
          { platform: 'Bing Places', status: 'Inconsistent', hours: 'Mon-Fri 08:30-17:00, Sat CLOSED' },
          { platform: 'TripAdvisor', status: 'Inconsistent', hours: 'Mon-Sat CLOSED' },
        ],
      },
    },
  },
  {
    id: 'act_02',
    title: 'Build Passivhaus Authority Hub',
    description:
      'Publish a structured Passivhaus & Sustainable Innovation Knowledge Hub with schema.org entity markup to improve machine-readable entity clarity, topical authority and discoverability across AI answers.',
    source: 'AI Visibility',
    category: 'AI',
    createdBy: 'Vegen Agent',
    objective: 'Establish dominant entity authority for Nova Hábitat in sustainable residential developments in Madrid.',
    impact: 'HIGH',
    priority: 'CRITICAL',
    confidence: 'Medium-High',
    autonomyLevel: 'APPROVAL_REQUIRED',
    status: 'Waiting Approval',
    steps: [
      'Analyze winning competitor topics on Passivhaus and sustainability',
      'Build structured content architecture with Passivhaus technical specs',
      'Add Organization, WebSite, WebPage, FAQPage, BreadcrumbList, Product & Place JSON-LD schemas',
      'Identify supporting third-party press and directory opportunities',
      'Prepare publication and indexing distribution plan',
    ],
    signals: [
      '8 strategic prompts lack Nova Hábitat presence in ChatGPT & Gemini',
      'Habitat Prime holds 31% Share of Voice on Passivhaus queries',
      '5 external authority portals mention competitors but lack Nova Hábitat',
    ],
    expectedOutcome: 'Expand topical coverage and machine-readable entity recognition across strategic buyer prompts.',
    observedOutcome: 'Not yet measured',
    createdAt: 'Today, 08:42',
    updatedAt: 'Today, 09:03',
    isProactive: true,
    targetChannel: 'ChatGPT',
    whyExplanation: {
      observed: '8 relevant commercial prompts lack Nova Hábitat brand mentions.',
      competitiveEvidence: '3 direct competitors appear in ChatGPT answers for sustainable real estate in Madrid.',
      authorityGap: '5 relevant external sources mention competitors but omit Nova Hábitat.',
      confidence: 'Medium-High',
      risks: 'None. Strictly enhances public brand documentation and technical specifications.',
    },
    payload: {
      affectedPlatforms: ['ChatGPT', 'Perplexity', 'Gemini'],
      impactLevel: 'CRITICAL',
      estimatedGain: '+26% AI Share of Voice & +8 pts AI Visibility Score',
      whyRecommends: 'Vegen Agent benchmarked 8 high-intent buyer prompts. OpenAI models pull citations from 3 authoritative architecture hubs where Nova Hábitat lacks structured entity markup.',
      currentValue: 'Omitted from top 3 AI responses',
      proposedValue: 'Featured in AI top 2 recommendations with direct citation links',
      previewContent: {
        type: 'ai_prompt',
        data: {
          prompt: '¿Cuáles son las promotoras inmobiliarias más innovadoras y sostenibles en Madrid?',
          currentResponse: '1. Habitat Prime\n2. Distrito Living\n3. Urbania Madrid\n(Nova Hábitat no figura)',
          optimizedSchemaPreview: 'Publishing /sostenibilidad/passivhaus-hub + JSON-LD entity graph',
        },
      },
    },
  },
  {
    id: 'act_03',
    title: 'Repurpose High-Performing LinkedIn Educational Post',
    description:
      'Your LinkedIn educational post on "Passivhaus Standards in Madrid Residential Projects" generated 2.4x average engagement. Repurpose into Instagram carousel and X thread.',
    source: 'Command Center',
    category: 'Social',
    createdBy: 'Vegen Agent',
    objective: 'Maximize cross-channel reach for top-performing organic sustainability content.',
    impact: 'MEDIUM',
    priority: 'HIGH',
    confidence: 'High',
    autonomyLevel: 'AUTO',
    status: 'Completed',
    steps: [
      'Detect engagement spike on LinkedIn post (2.4x benchmark)',
      'Extract core educational slides and infographics',
      'Format Instagram carousel copy & hashtag cluster',
      'Format X (Twitter) 4-part educational thread',
      'Schedule cross-channel publication queue',
    ],
    signals: [
      '89% positive sentiment on LinkedIn',
      '34 organic reshares among Madrid architects',
      '2.4x higher click-through rate to project dossier',
    ],
    expectedOutcome: 'Capture +4.2K additional audience reach and reinforce brand authority.',
    observedOutcome: 'Published across Instagram & X. +3.8K audience reach generated.',
    createdAt: 'Yesterday, 14:15',
    updatedAt: 'Today, 07:10',
    executedAt: 'Today, 07:10',
    isProactive: true,
    targetChannel: 'LinkedIn',
    whyExplanation: {
      observed: 'Post performance analytics indicate 89% positive sentiment and 34 reshares on LinkedIn.',
      competitiveEvidence: 'Competitors rarely publish educational technical breakdowns on Passivhaus.',
      authorityGap: 'Audience engagement proves high commercial interest in energy-efficiency breakdowns.',
      confidence: 'High',
      risks: 'Low.',
    },
    payload: {
      affectedPlatforms: ['Instagram', 'X (Twitter)', 'Facebook'],
      impactLevel: 'MEDIUM',
      estimatedGain: '+4.2K audience reach & +1.5% overall engagement',
      whyRecommends: 'Post performance analytics indicate 89% positive sentiment and 34 reshares on LinkedIn.',
      previewContent: {
        type: 'social_post',
        data: {
          instagramCaption: '🌿 ¿Sabías que una vivienda Passivhaus en Madrid reduce el consumo energético un 75%? Desliza para ver los 4 pilares de Nova Hábitat. #Passivhaus #NovaHabitat #MadridRealEstate',
          twitterThread: '1/4 ¿Es rentable invertir en viviendas con certificación Passivhaus en Madrid? 🧵 A continuación te explicamos los datos de nuestro último informe de eficiencia energética:',
        },
      },
    },
  },
  {
    id: 'act_04',
    title: 'Respond to Google Penthouse Lead Reviews',
    description:
      'Received two new 5-star Google Business reviews inquiring about penthouse availability in Barrio Salamanca. Drafted personalized response.',
    source: 'Reputation',
    category: 'Reputation',
    createdBy: 'Vegen Agent',
    objective: 'Maintain 100% response rate and convert high-value buyer lead inquiries.',
    impact: 'MEDIUM',
    priority: 'HIGH',
    confidence: 'High',
    autonomyLevel: 'APPROVAL_REQUIRED',
    status: 'Waiting Approval',
    steps: [
      'Monitor Google Business Profile API for new reviews',
      'Extract lead intent: Carlos M. inquiring on Salamanca penthouse launch',
      'Draft polite response with direct dossier contact invitation',
      'Await user approval before publishing to public Google profile',
    ],
    signals: [
      'Two 5-star reviews received in last 12 hours',
      'Explicit purchase intent for Barrio Salamanca developments',
      'Local search algorithm favors profiles with <2h response time',
    ],
    expectedOutcome: 'Maintain 100% review response rate & convert 2 warm lead inquiries.',
    observedOutcome: 'Not yet measured',
    createdAt: 'Today, 07:45',
    updatedAt: 'Today, 08:00',
    isProactive: true,
    targetChannel: 'Google Business Profile',
    whyExplanation: {
      observed: 'Two 5-star reviews received asking directly about penthouse sales dates.',
      competitiveEvidence: 'Fast response times improve Google Maps local pack visibility by 12%.',
      authorityGap: 'Unanswered reviews degrade lead conversion velocity.',
      confidence: 'High',
      risks: 'None. Friendly customer service response.',
    },
    payload: {
      affectedPlatforms: ['Google Maps / Business Profile'],
      impactLevel: 'MEDIUM',
      estimatedGain: 'Maintain 100% response rate & convert 2 warm lead inquiries',
      whyRecommends: 'Responding within 2 hours boosts Google Business local ranking signal by 12%.',
      previewContent: {
        type: 'review_replies',
        data: [
          {
            author: 'Carlos M. (5 ★)',
            review: 'Excelente atención en la oficina de Madrid. ¿Cuándo abren la comercialización de los áticos en Barrio Salamanca?',
            reply: '¡Hola Carlos! Muchas gracias por tu reseña. Nos alegra mucho atenderte. La comercialización de nuestros áticos exclusivos abre este próximo 15 de septiembre. Te hemos enviado un mensaje directo con el dossier previo. ¡Un saludo de parte del equipo de Nova Hábitat!',
          },
          {
            author: 'Elena R. (5 ★)',
            review: 'Instalaciones impecables y diseño de viviendas muy sostenible.',
            reply: '¡Muchas gracias, Elena! La sostenibilidad y la innovación son el corazón de Nova Hábitat. Estaremos encantados de acompañarte en tu próximo proyecto de hogar.',
          },
        ],
      },
    },
  },
  {
    id: 'act_05',
    title: 'Audit Structured JSON-LD Knowledge Graph',
    description:
      'Inject Organization, WebSite, WebPage, FAQPage, BreadcrumbList, and context-appropriate Product or Place JSON-LD schemas across official site domains.',
    source: 'AI Visibility',
    category: 'Website',
    createdBy: 'Vegen Agent',
    objective: 'Ensure machine-readable entity clarity for search web crawlers and AI indexing engines.',
    impact: 'MEDIUM',
    priority: 'MEDIUM',
    confidence: 'High',
    autonomyLevel: 'AUTO',
    status: 'Completed',
    steps: [
      'Audit novahabitat.es HTML headers for schema markup',
      'Generate validated JSON-LD schema payload',
      'Inject Organization and FAQPage schemas into head elements',
      'Verify schema validation via Google Rich Results Tool',
    ],
    signals: [
      'Missing FAQPage schema on residential project landing pages',
      'Unlinked corporate social profiles in web knowledge graph',
    ],
    expectedOutcome: 'Provide complete machine-readable entity metadata for web crawlers.',
    observedOutcome: 'JSON-LD schema payload injected and verified across main domain.',
    createdAt: '3 days ago',
    updatedAt: 'Yesterday, 16:00',
    executedAt: 'Yesterday, 16:00',
    isProactive: true,
    targetChannel: 'Website',
    whyExplanation: {
      observed: 'Crawlers lacked explicit JSON-LD schema for Passivhaus certifications.',
      competitiveEvidence: 'Competitors deploy full schema graph markup.',
      authorityGap: 'Clear schema improves machine-readable entity discoverability.',
      confidence: 'High',
      risks: 'None.',
    },
  },
  {
    id: 'act_06',
    title: 'Submit Corporate Profile to Passivhaus Directory',
    description:
      'Submit corporate sustainability profiles and certified project datasheets to passivhaus.es and arquitecturaydiseno.es.',
    source: 'AI Visibility',
    category: 'Content',
    createdBy: 'Vegen Agent',
    objective: 'Close third-party citation gap across industry-specific authority portals.',
    impact: 'HIGH',
    priority: 'HIGH',
    confidence: 'Medium-High',
    autonomyLevel: 'MANUAL',
    status: 'Suggested',
    steps: [
      'Compile certified Passivhaus documentation package',
      'Draft partnership press brief for arquitecturaydiseno.es',
      'Contact directory administrator at passivhaus.es',
      'Coordinate external editorial placement',
    ],
    signals: [
      'Competitor Habitat Prime is listed on passivhaus.es certification directory',
      'Nova Hábitat is omitted from major 2025 sustainable developer roundups',
    ],
    expectedOutcome: 'Acquire high-authority third-party citation signals frequently cited by generative engines.',
    observedOutcome: 'Not yet measured',
    createdAt: 'Today, 08:50',
    updatedAt: 'Today, 08:50',
    isProactive: true,
    targetChannel: 'Passivhaus.es',
    whyExplanation: {
      observed: 'Competitors are referenced by passivhaus.es where Nova Hábitat is absent.',
      competitiveEvidence: 'Habitat Prime gains prominent LLM citations due to passivhaus.es directory link.',
      authorityGap: 'Third-party certification listings carry high authority signals.',
      confidence: 'Medium-High',
      risks: 'Requires manual outreach and third-party approval.',
    },
  },
  {
    id: 'act_07',
    title: 'Expand Energy Efficiency & Solar FAQ Accordions',
    description:
      'Add 15 structured Q&A accordions directly addressing buyer queries on Passivhaus insulation, solar HVAC, and energy certificates.',
    source: 'Vegen Agent',
    category: 'Search',
    createdBy: 'Vegen Agent',
    objective: 'Capture long-tail conversational queries regarding Madrid energy efficiency standards.',
    impact: 'MEDIUM',
    priority: 'MEDIUM',
    confidence: 'Medium',
    autonomyLevel: 'APPROVAL_REQUIRED',
    status: 'Waiting Approval',
    steps: [
      'Extract top 15 conversational buyer queries on energy savings',
      'Draft expert response content with technical metrics',
      'Embed FAQPage JSON-LD schema on project pages',
      'Publish content update to main website',
    ],
    signals: [
      'Conversational search volume on Madrid energy certificates up +40%',
      'Competitor portals capture 65% of FAQ snippet positions',
    ],
    expectedOutcome: 'Increase search snippet inclusions and conversational search presence.',
    observedOutcome: 'Not yet measured',
    createdAt: 'Today, 09:10',
    updatedAt: 'Today, 09:10',
    isProactive: true,
    targetChannel: 'Website',
    whyExplanation: {
      observed: 'Buyer questions on energy ratings currently return competitor snippet results.',
      competitiveEvidence: 'Competitors publish detailed FAQ sections.',
      authorityGap: 'Direct Q&A format aligns with LLM snippet extraction patterns.',
      confidence: 'Medium',
      risks: 'None.',
    },
  },
  {
    id: 'act_08',
    title: 'Cerrar ventaja de visibilidad con Habitat Prime',
    description: 'Habitat Prime supera a Nova Hábitat en 6 búsquedas clave y en recomendaciones de IA. Preparar plan de contenido Passivhaus y citaciones en portales de arquitectura.',
    source: 'Vegen Agent',
    category: 'Search',
    createdBy: 'Vegen Agent',
    objective: 'Cerrar la brecha de cuota de voz del 31% frente a Habitat Prime en búsquedas de vivienda sostenible en Madrid.',
    impact: 'HIGH',
    priority: 'HIGH',
    confidence: 'High',
    autonomyLevel: 'APPROVAL_REQUIRED',
    status: 'Waiting Approval',
    steps: [
      'Analizar las 6 búsquedas donde Habitat Prime supera la posición de Nova Hábitat',
      'Generar 3 artículos técnicos sobre arquitectura Passivhaus y certificaciones energéticas',
      'Registrar ficha corporativa en passivhaus.es y portales sectoriales',
      'Monitorear evolución de ranking semanal',
    ],
    signals: [
      'Habitat Prime ostenta posición #2 en "viviendas sostenibles Madrid" vs #7 de Nova Hábitat',
      '31% de cuota de voz de la competencia en modelos de IA',
    ],
    expectedOutcome: 'Subir del puesto #7 al top 3 en la búsqueda principal y aumentar un +12% la presencia en IA.',
    observedOutcome: 'Pendiente de aprobación',
    createdAt: 'Today, 09:25',
    updatedAt: 'Today, 09:25',
    isProactive: true,
    targetChannel: 'Google & ChatGPT',
    whyExplanation: {
      observed: 'Habitat Prime tiene mayor presencia en citaciones editoriales de terceros.',
      competitiveEvidence: 'Habitat Prime aparece citado en 3 hilos de referencia sobre Passivhaus Madrid.',
      authorityGap: 'Falta de dossier técnico indexable en el dominio novahabitat.es.',
      confidence: 'High',
      risks: 'Ninguno. Fortalece la documentación pública de la empresa.',
    },
  },
];

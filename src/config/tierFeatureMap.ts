export type FeatureTier = 'BOTH' | 'PRO' | 'POSSIBLE_LITE_PREVIEW';

export interface FeatureTierDefinition {
  id: string;
  name: string;
  description: string;
  tierAvailability: FeatureTier;
  simpleViewLabel?: string;
  advancedViewLabel?: string;
}

export const tierFeatureMap: Record<string, FeatureTierDefinition> = {
  home_dashboard: {
    id: 'home_dashboard',
    name: 'Simple Home & Priorities',
    description: 'Resumen de salud digital y 3 prioridades principales para el dueño de negocio.',
    tierAvailability: 'BOTH',
    simpleViewLabel: '3 Prioridades de Negocio',
    advancedViewLabel: 'Puntuación Multicanal Ponderada',
  },
  vegen_agent_basic: {
    id: 'vegen_agent_basic',
    name: 'Vegen Agent (Recomendaciones Básicas)',
    description: 'Motor autónomo que detecta fallos de información y sugiere correcciones.',
    tierAvailability: 'BOTH',
    simpleViewLabel: 'Recomendaciones Directas de Vegen',
    advancedViewLabel: 'Matriz de Confianza y Señales de IA',
  },
  action_center_execution: {
    id: 'action_center_execution',
    name: 'Centro de Acción y Aprobación',
    description: 'Aprobación y ejecución con un clic de acciones digitales.',
    tierAvailability: 'BOTH',
    simpleViewLabel: 'Aprobar Acciones con un Clic',
    advancedViewLabel: 'Modelos de Autonomía (AUTO, APPROVAL, MANUAL)',
  },
  social_messages: {
    id: 'social_messages',
    name: 'Mensajería Unificada y Reseñas Básicas',
    description: 'Bandeja de mensajes unificada y respuestas inteligentes.',
    tierAvailability: 'BOTH',
    simpleViewLabel: 'Bandeja de Mensajes y Reseñas',
    advancedViewLabel: 'Sentimiento Multicanal y Menciones',
  },
  content_studio_basic: {
    id: 'content_studio_basic',
    name: 'Estudio de Contenidos Básicos',
    description: 'Creación y publicación guiada de posts para redes locales.',
    tierAvailability: 'BOTH',
    simpleViewLabel: 'Creación de Contenido',
    advancedViewLabel: 'Estrategias de Pilar y Distribución Omnicanal',
  },
  business_knowledge_truth: {
    id: 'business_knowledge_truth',
    name: 'Fuente Única de Verdad del Negocio',
    description: 'Perfil de datos unificado (NAP, horarios, catálogo) para unificación digital.',
    tierAvailability: 'BOTH',
    simpleViewLabel: 'Datos de tu Negocio',
    advancedViewLabel: 'Graph Entity Model & Consistency Index',
  },

  // PRO EXCLUSIVE FEATURES
  ai_visibility_deep: {
    id: 'ai_visibility_deep',
    name: 'AI Visibility Deep Analysis (ChatGPT & Perplexity)',
    description: 'Análisis profundo de citas, presencia y recomendación en modelos de IA generativa.',
    tierAvailability: 'PRO',
    simpleViewLabel: 'Visibilidad en Buscadores de IA',
    advancedViewLabel: 'Citas GEO/AEO, Inyección Schema & Prompt Benchmarking',
  },
  search_intelligence_deep: {
    id: 'search_intelligence_deep',
    name: 'Search Intelligence & SERP Gap',
    description: 'Identificación de brechas de posicionamiento SEO/AEO frente a competidores.',
    tierAvailability: 'PRO',
    simpleViewLabel: 'Oportunidades de Búsqueda',
    advancedViewLabel: 'Keyword Ranking Gap & Technical Schema Audit',
  },
  competitor_radar_pro: {
    id: 'competitor_radar_pro',
    name: 'Radar de Competidores en Tiempo Real',
    description: 'Monitoreo continuo de movimientos, reseñas y estrategias de la competencia local.',
    tierAvailability: 'PRO',
    simpleViewLabel: 'Comparativa de Competencia',
    advancedViewLabel: 'Share of Voice & Competitor Action Tracking',
  },
  website_health_advanced: {
    id: 'website_health_advanced',
    name: 'Auditoría de Salud Web & Core Web Vitals',
    description: 'Diagnóstico técnico de legibilidad para agentes de IA y velocidad de carga.',
    tierAvailability: 'PRO',
    simpleViewLabel: 'Estado de la Web',
    advancedViewLabel: 'Technical Readability for AI Crawlers & LCP',
  },
  cross_analytics_attribution: {
    id: 'cross_analytics_attribution',
    name: 'Cross-Channel Impact & Atribución Avanzada',
    description: 'Atribución de impacto digital a resultados comerciales y leads.',
    tierAvailability: 'PRO',
    simpleViewLabel: 'Progreso e Impacto Digital',
    advancedViewLabel: 'Modelos de Atribución Observada vs Asociada',
  },
};

export interface SubScore {
  id: string;
  label: string;
  score: number;
  maxScore: number;
  trend: 'up' | 'down' | 'neutral';
  change: string;
  status: 'optimal' | 'good' | 'warning' | 'critical';
  detail: string;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtext: string;
  iconName: string;
}

export type ActionPriority = 'URGENT' | 'HIGH' | 'MEDIUM';
export type ActionType = 'ALERT' | 'AI OPPORTUNITY' | 'CONTENT' | 'REPUTATION';
export type ActionStatus = 'Waiting Approval' | 'Executing' | 'Completed';

export interface ActionPayload {
  affectedPlatforms: string[];
  impactLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  estimatedGain: string;
  whyRecommends: string;
  currentValue?: string;
  proposedValue?: string;
  previewContent?: {
    type: 'hours_table' | 'ai_prompt' | 'social_post' | 'review_replies';
    data: any;
  };
}

export interface ActionItem {
  id: string;
  type: ActionType;
  title: string;
  summary: string;
  platform: string;
  priority: ActionPriority;
  status: ActionStatus;
  badgeColor: string;
  payload: ActionPayload;
  completedAt?: string;
}

export interface CommandCenterData {
  overallScore: number;
  previousScore: number;
  activeChannels: number;
  totalChannels: number;
  subScores: SubScore[];
  kpiMetrics: KpiMetric[];
  intelligenceSummary: {
    signalsAnalyzed: number;
    pendingCount: number;
    highImpactCount: number;
    message: string;
  };
  actions: ActionItem[];
}

export const initialCommandCenterData: CommandCenterData = {
  overallScore: 72,
  previousScore: 68,
  activeChannels: 18,
  totalChannels: 42,
  subScores: [
    {
      id: 'search',
      label: 'Search Visibility',
      score: 64,
      maxScore: 100,
      trend: 'up',
      change: '+3%',
      status: 'good',
      detail: 'Ranked #3 in Madrid Real Estate searches',
    },
    {
      id: 'local',
      label: 'Local Presence',
      score: 81,
      maxScore: 100,
      trend: 'neutral',
      change: '0%',
      status: 'optimal',
      detail: 'Google Business profile active',
    },
    {
      id: 'social',
      label: 'Social Presence',
      score: 78,
      maxScore: 100,
      trend: 'up',
      change: '+5%',
      status: 'good',
      detail: 'High engagement on LinkedIn',
    },
    {
      id: 'reputation',
      label: 'Reputation',
      score: 88,
      maxScore: 100,
      trend: 'up',
      change: '+2%',
      status: 'optimal',
      detail: '4.8★ across 142 reviews',
    },
    {
      id: 'ai_visibility',
      label: 'AI Visibility',
      score: 42,
      maxScore: 100,
      trend: 'down',
      change: '-4%',
      status: 'critical',
      detail: 'Missing from 5/8 strategic ChatGPT & Gemini prompts',
    },
    {
      id: 'web_health',
      label: 'Website Health',
      score: 75,
      maxScore: 100,
      trend: 'up',
      change: '+1%',
      status: 'good',
      detail: 'Fast LCP on novahabitat.es',
    },
    {
      id: 'consistency',
      label: 'Brand Consistency',
      score: 60,
      maxScore: 100,
      trend: 'down',
      change: '-6%',
      status: 'warning',
      detail: 'Inconsistent showroom hours on Apple & Bing Maps',
    },
  ],
  kpiMetrics: [
    {
      id: 'reach',
      label: 'Digital Reach',
      value: '148.5K',
      change: '+12.4%',
      isPositive: true,
      subtext: 'vs previous 30 days',
      iconName: 'Globe',
    },
    {
      id: 'audience',
      label: 'Total Audience',
      value: '24.2K',
      change: '+8.1%',
      isPositive: true,
      subtext: 'across 18 channels',
      iconName: 'Users',
    },
    {
      id: 'engagement',
      label: 'Engagement Rate',
      value: '4.6%',
      change: '+1.2%',
      isPositive: true,
      subtext: '2.4x industry benchmark',
      iconName: 'TrendingUp',
    },
    {
      id: 'reviews',
      label: 'Total Reviews',
      value: '142',
      change: '+6 new',
      isPositive: true,
      subtext: 'Google, Facebook & Yelp',
      iconName: 'MessageSquare',
    },
    {
      id: 'rating',
      label: 'Average Rating',
      value: '4.8 ★',
      change: '96% pos',
      isPositive: true,
      subtext: 'Customer sentiment index',
      iconName: 'Star',
    },
    {
      id: 'search_vis',
      label: 'Search Visibility',
      value: '64%',
      change: '+4.2%',
      isPositive: true,
      subtext: 'Top 5 local SERP share',
      iconName: 'Search',
    },
    {
      id: 'ai_sov',
      label: 'AI Share of Voice',
      value: '18%',
      change: '-2.0%',
      isPositive: false,
      subtext: '3 of 8 monitored prompts',
      iconName: 'Bot',
    },
    {
      id: 'leads',
      label: 'Leads Generated',
      value: '38',
      change: '+22.0%',
      isPositive: true,
      subtext: 'Direct web & map contacts',
      iconName: 'Target',
    },
  ],
  intelligenceSummary: {
    signalsAnalyzed: 1248,
    pendingCount: 4,
    highImpactCount: 1,
    message: '4 actions require your attention. 1 could materially improve your visibility this week.',
  },
  actions: [
    {
      id: 'act_01',
      type: 'ALERT',
      title: 'Inconsistent Showroom Hours Detected',
      summary: 'Your opening hours are inconsistent across 3 platforms (Bing Places, Apple Maps, TripAdvisor), causing lost showroom foot traffic in Madrid.',
      platform: 'Bing Maps • Apple Maps • TripAdvisor',
      priority: 'URGENT',
      status: 'Waiting Approval',
      badgeColor: 'rose',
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
          ]
        }
      }
    },
    {
      id: 'act_02',
      type: 'AI OPPORTUNITY',
      title: 'Missing in Strategic ChatGPT Prompts',
      summary: 'Three direct competitors appear in ChatGPT answers for 8 strategic prompts (e.g. "Best sustainable real estate developers in Madrid") where Nova Hábitat is omitted.',
      platform: 'ChatGPT • Perplexity • Gemini',
      priority: 'HIGH',
      status: 'Waiting Approval',
      badgeColor: 'indigo',
      payload: {
        affectedPlatforms: ['ChatGPT', 'Perplexity', 'Gemini'],
        impactLevel: 'CRITICAL',
        estimatedGain: '+26% AI Share of Voice & +8 pts AI Visibility Score',
        whyRecommends: 'Vegen Agent benchmarked 8 high-intent buyer prompts. OpenAI models pull citations from 3 authoritative architecture hubs where Nova Hábitat lacks structured entity markup. Publishing our AI-Optimized Entity Page & press citations will index Nova Hábitat in future LLM vector caches.',
        currentValue: 'Omitted from top 3 AI responses',
        proposedValue: 'Featured in AI top 2 recommendations with direct citation links',
        previewContent: {
          type: 'ai_prompt',
          data: {
            prompt: '¿Cuáles son las promotoras inmobiliarias más innovadoras y sostenibles en Madrid?',
            currentResponse: '1. Promociones EcoMadrid\n2. Habitatia Futuro\n3. Grupo Urbano Sostenible\n(Nova Hábitat no figura)',
            optimizedSchemaPreview: 'Publishing /ai-presence/nova-habitat-sustainability.jsonld + 3 citation feeds'
          }
        }
      }
    },
    {
      id: 'act_03',
      type: 'CONTENT',
      title: 'Repurpose High-Performing Educational Post',
      summary: 'Your LinkedIn educational post on "Passivhaus Standards in Madrid Residential Projects" generated 2.4x your average engagement.',
      platform: 'LinkedIn → Instagram • X (Twitter)',
      priority: 'MEDIUM',
      status: 'Waiting Approval',
      badgeColor: 'cyan',
      payload: {
        affectedPlatforms: ['Instagram', 'X (Twitter)', 'Facebook'],
        impactLevel: 'MEDIUM',
        estimatedGain: '+4.2K audience reach & +1.5% overall engagement',
        whyRecommends: 'Post performance analytics indicate 89% positive sentiment and 34 reshares on LinkedIn. Vegen Agent formatted tailored variants for Instagram carousel slides and a concise X thread.',
        previewContent: {
          type: 'social_post',
          data: {
            instagramCaption: '🌿 ¿Sabías que una vivienda Passivhaus en Madrid reduce el consumo energético un 75%? Desliza para ver los 4 pilares de Nova Hábitat. #Passivhaus #NovaHabitat #MadridRealEstate',
            twitterThread: '1/4 ¿Es rentable invertir en viviendas con certificación Passivhaus en Madrid? 🧵 A continuación te explicamos los datos de nuestro último informe de eficiencia energética:'
          }
        }
      }
    },
    {
      id: 'act_04',
      type: 'REPUTATION',
      title: 'Respond to 2 New Google Penthouse Reviews',
      summary: 'Received two new 5-star Google Business reviews inquiring about penthouse availability in Barrio Salamanca.',
      platform: 'Google Business Profile',
      priority: 'MEDIUM',
      status: 'Waiting Approval',
      badgeColor: 'amber',
      payload: {
        affectedPlatforms: ['Google Maps / Business Profile'],
        impactLevel: 'MEDIUM',
        estimatedGain: 'Maintain 100% response rate & convert 2 warm lead inquiries',
        whyRecommends: 'Responding within 2 hours boosts Google Business local ranking signal by 12%. Vegen Agent drafted personalized, friendly responses inviting reviewers to view the digital showroom brochure.',
        previewContent: {
          type: 'review_replies',
          data: [
            {
              author: 'Carlos M. (5 ★)',
              review: 'Excelente atención en la oficina de Madrid. ¿Cuándo abren la comercialización de los áticos en Barrio Salamanca?',
              reply: '¡Hola Carlos! Muchas gracias por tu reseña. Nos alegra mucho atenderte. La comercialización de nuestros áticos exclusivos abre este próximo 15 de septiembre. Te hemos enviado un mensaje directo con el dossier previo. ¡Un saludo de parte del equipo de Nova Hábitat!'
            },
            {
              author: 'Elena R. (5 ★)',
              review: 'Instalaciones impecables y diseño de viviendas muy sostenible.',
              reply: '¡Muchas gracias, Elena! La sostenibilidad y la innovación son el corazón de Nova Hábitat. Estaremos encantados de acompañarte en tu próximo proyecto de hogar.'
            }
          ]
        }
      }
    }
  ]
};

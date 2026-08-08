export interface SocialMessage {
  id: string;
  channel: 'LinkedIn' | 'Instagram' | 'X (Twitter)' | 'Google Reviews' | 'YouTube';
  author: string;
  authorHandle: string;
  avatarUrl?: string;
  content: string;
  timestamp: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  status: 'UNREAD' | 'PENDING' | 'RESOLVED';
  suggestedReply: string;
  reach: string;
  engagement: string;
}

export interface SocialChannelPerformance {
  channel: string;
  iconName: string;
  followers: string;
  followerGrowth: string;
  engagementRate: string;
  reachMonthly: string;
  topFormat: string;
  healthScore: number;
}

export interface SocialIntelligenceInsight {
  id: string;
  type: 'VIRAL_TREND' | 'AUDIENCE_QUERY' | 'COMPETITOR_BENCHMARK' | 'REPUTATION_ALERT';
  title: string;
  description: string;
  suggestedAction: string;
  impactScore: string;
  channel: string;
}

export const mockSocialMessages: SocialMessage[] = [
  {
    id: 'msg_1',
    channel: 'LinkedIn',
    author: 'Carlos Mendoza',
    authorHandle: 'carlos-mendoza-arch',
    content: 'Very impressed by Nova Hábitat’s recent Passivhaus residential project in Pozuelo. Does Nova offer white-label architectural consulting for urban developers in Madrid?',
    timestamp: '15 mins ago',
    sentiment: 'POSITIVE',
    status: 'UNREAD',
    suggestedReply: 'Thank you Carlos! Nova Hábitat actively collaborates with tier-1 urban developers across Madrid on certified Passivhaus standards. I will send you our developer brief via direct message.',
    reach: '14,200 connections',
    engagement: 'High Investor Signal',
  },
  {
    id: 'msg_2',
    channel: 'Google Reviews',
    author: 'Elena Rostova',
    authorHandle: 'Verified Buyer',
    content: 'Visited the Nova Hábitat Madrid showroom last Thursday. Extraordinary energy efficiency demonstration, but showroom hours listed online showed open until 8 PM when doors locked at 7 PM.',
    timestamp: '1 hour ago',
    sentiment: 'NEGATIVE',
    status: 'PENDING',
    suggestedReply: 'Dear Elena, thank you for visiting us and for pointing this out. We have updated our Google Business and Apple Maps hours to reflect our 7 PM closing time. We would love to invite you back for a private consultation with our Chief Architect.',
    reach: '3,800 monthly views',
    engagement: 'Rating Impact 4.2 → 4.8',
  },
  {
    id: 'msg_3',
    channel: 'Instagram',
    author: 'Design & Eco Living ES',
    authorHandle: '@ecoliving_spain',
    content: 'Tagged @NovaHabitat in our roundup: "Top 5 Sustainable Architecture Projects Transforming Spain in 2026". Check out frame 3!',
    timestamp: '3 hours ago',
    sentiment: 'POSITIVE',
    status: 'UNREAD',
    suggestedReply: 'Honored to be featured among Spain’s leaders in sustainable architecture! Thank you @ecoliving_spain for highlighting our Passivhaus envelope design.',
    reach: '48.5K followers',
    engagement: '+320 profile visits',
  },
  {
    id: 'msg_4',
    channel: 'X (Twitter)',
    author: 'Javier Gomez',
    authorHandle: '@jgomez_proptech',
    content: 'Are European ESG regulations in 2026 going to mandate Passivhaus certifications for all new residential builds in Madrid? CC @NovaHabitat',
    timestamp: '5 hours ago',
    sentiment: 'NEUTRAL',
    status: 'RESOLVED',
    suggestedReply: 'While the EU Energy Performance of Buildings Directive (EPBD) mandates zero-emission buildings by 2030, Madrid municipalities are already prioritizing Passivhaus standard developments for tax rebates.',
    reach: '18.9K impressions',
    engagement: '14 retweets',
  },
  {
    id: 'msg_5',
    channel: 'YouTube',
    author: 'Urban Planning Quarterly',
    authorHandle: '@UrbanPlanningQ',
    content: 'Left a comment on video "Passivhaus Acoustic Insulation Test": "Can you share the full thermal bridge analysis data for the Pozuelo project?"',
    timestamp: '1 day ago',
    sentiment: 'POSITIVE',
    status: 'UNREAD',
    suggestedReply: 'Thanks for watching! You can download our full thermal bridge technical whitepaper directly from our website resource portal.',
    reach: '9.2K views',
    engagement: 'High Authority Backlink',
  },
];

export const mockSocialPerformance: SocialChannelPerformance[] = [
  {
    channel: 'LinkedIn',
    iconName: 'Linkedin',
    followers: '28,400',
    followerGrowth: '+12.4%',
    engagementRate: '4.8%',
    reachMonthly: '184.5K',
    topFormat: 'Executive Thought Leadership',
    healthScore: 94,
  },
  {
    channel: 'Instagram',
    iconName: 'Instagram',
    followers: '42,100',
    followerGrowth: '+8.2%',
    engagementRate: '3.6%',
    reachMonthly: '240.0K',
    topFormat: 'Architectural Reels & Carousels',
    healthScore: 88,
  },
  {
    channel: 'X (Twitter)',
    iconName: 'Twitter',
    followers: '14,800',
    followerGrowth: '+5.1%',
    engagementRate: '2.9%',
    reachMonthly: '98.2K',
    topFormat: 'Policy & PropTech Threads',
    healthScore: 82,
  },
  {
    channel: 'Google Reviews',
    iconName: 'Star',
    followers: '142 Reviews',
    followerGrowth: '+18 this month',
    engagementRate: '4.8 ⭐ Avg',
    reachMonthly: '52.0K',
    topFormat: 'Verified Buyer Testimonials',
    healthScore: 91,
  },
  {
    channel: 'YouTube',
    iconName: 'Youtube',
    followers: '9,350',
    followerGrowth: '+15.8%',
    engagementRate: '6.2%',
    reachMonthly: '64.0K',
    topFormat: 'Virtual Showroom Tours',
    healthScore: 85,
  },
];

export const mockSocialInsights: SocialIntelligenceInsight[] = [
  {
    id: 'si_1',
    type: 'VIRAL_TREND',
    title: 'High-Demand Topic: "Passivhaus Madrid Tax Rebates 2026"',
    description: 'Searches and discussions regarding Madrid municipal tax incentives for net-zero homes spiked +180% this week across LinkedIn & X.',
    suggestedAction: 'Generate an executive LinkedIn carousel explaining tax savings for luxury residential buyers.',
    impactScore: '+14% Engagement',
    channel: 'LinkedIn & X',
  },
  {
    id: 'si_2',
    type: 'REPUTATION_ALERT',
    title: 'Unanswered Google Reviews in Madrid Showroom',
    description: '2 recent Google reviews mention weekend consultation hours. Fast reply recommended to protect local search ranking.',
    suggestedAction: 'Auto-publish Vegen Agent verified responses to 2 pending Google reviews.',
    impactScore: '+0.2 Rating Boost',
    channel: 'Google Business',
  },
  {
    id: 'si_3',
    type: 'AUDIENCE_QUERY',
    title: 'Frequent Question: "Showroom Thermal Insulation Demonstration"',
    description: '4 direct messages on Instagram asked if prospective home buyers can book live thermal camera demonstrations at the Pozuelo showroom.',
    suggestedAction: 'Create a 30-second Instagram Reel showcasing the thermal camera demo at Pozuelo.',
    impactScore: '+25 Showroom Bookings',
    channel: 'Instagram',
  },
];

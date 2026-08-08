export type ChannelCategory =
  | 'Social'
  | 'Search'
  | 'Local'
  | 'AI'
  | 'Reviews'
  | 'Directories'
  | 'Marketplaces';

export type ChannelStatus =
  | 'OPTIMIZED'
  | 'CONNECTED'
  | 'DETECTED'
  | 'ISSUE'
  | 'MISSING'
  | 'OPPORTUNITY';

export type StrategicImportance = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'MONITOR';

// Distinct State Dimensions
export type ConnectionState = 'Connected' | 'Detected' | 'Not Connected';
export type HealthState = 'Optimized' | 'Healthy' | 'Issue' | 'Missing';
export type OpportunityState = 'Opportunity' | 'No Opportunity';

export interface ChannelNode {
  id: string;
  name: string;
  category: ChannelCategory;
  status: ChannelStatus; // Legacy unified status for backward compatibility
  connectionState?: ConnectionState;
  healthState?: HealthState;
  opportunityState?: OpportunityState;
  importance: StrategicImportance;
  score: number; // 0 to 100
  isProminent?: boolean; // Higher visual weight in map
  hasOpportunityOverlay?: boolean; // Flag for opportunity potential
  details: {
    description: string;
    whyItMatters: string;
    observedMetrics: string;
    potentialImpact: string;
    issueDetails?: string;
    opportunityDetails?: string;
  };
  linkedActionId?: string; // Links to ActionDrawer item
}

export const initialChannels: ChannelNode[] = [
  // --- AI (7 Channels) ---
  {
    id: 'ai_chatgpt',
    name: 'ChatGPT',
    category: 'AI',
    status: 'OPPORTUNITY',
    importance: 'CRITICAL',
    score: 42,
    isProminent: true,
    hasOpportunityOverlay: true,
    details: {
      description: 'OpenAI conversational assistant widely used by high-net-worth home buyers for regional real estate comparisons.',
      whyItMatters: 'ChatGPT currently mentions 3 competitors for strategic real estate prompts in Madrid where Nova Hábitat is omitted.',
      observedMetrics: '8 prompts monitored • 3 competitor mentions • 0 Nova Hábitat mentions',
      potentialImpact: '+26% AI Share of Voice & +8 pts AI Visibility Score',
      opportunityDetails: 'Creating a specialized AI entity page will cache Nova Hábitat in future ChatGPT vector lookups.',
    },
    linkedActionId: 'act_02',
  },
  {
    id: 'ai_perplexity',
    name: 'Perplexity AI',
    category: 'AI',
    status: 'OPTIMIZED',
    importance: 'CRITICAL',
    score: 83,
    isProminent: true,
    hasOpportunityOverlay: true,
    details: {
      description: 'Real-time search-backed AI engine popular among tech-savvy property investors.',
      whyItMatters: 'Perplexity cites Nova Hábitat press releases directly for sustainable development queries.',
      observedMetrics: '12 citations indexed • #1 cited Madrid Passivhaus developer',
      potentialImpact: 'Sustain top citation authority across Iberian real estate queries.',
    },
  },
  {
    id: 'ai_gemini',
    name: 'Gemini',
    category: 'AI',
    status: 'OPPORTUNITY',
    importance: 'CRITICAL',
    score: 52,
    isProminent: true,
    hasOpportunityOverlay: true,
    details: {
      description: 'Google multimodal model deeply integrated into Android, Workspace, and Search Generative Experience.',
      whyItMatters: 'Omitted from top 3 recommendations for "Luxury residential developments in Madrid".',
      observedMetrics: '6 prompts monitored • 1 partial mention',
      potentialImpact: '+18% visibility in Google ecosystem AI snapshots.',
    },
    linkedActionId: 'act_02',
  },
  {
    id: 'ai_google_ai',
    name: 'Google AI Overviews',
    category: 'AI',
    status: 'CONNECTED',
    importance: 'CRITICAL',
    score: 64,
    isProminent: true,
    hasOpportunityOverlay: true,
    details: {
      description: 'Automated AI search snapshots displayed at the top of Google SERPs.',
      whyItMatters: 'Appears in 4 out of 10 search queries for sustainable architecture in Madrid.',
      observedMetrics: '4/10 SERP AI Overviews feature Nova Hábitat snippet',
      potentialImpact: 'Expand to 8/10 via structured schema injection.',
    },
  },
  {
    id: 'ai_copilot',
    name: 'Microsoft Copilot',
    category: 'AI',
    status: 'ISSUE',
    importance: 'HIGH',
    score: 41,
    hasOpportunityOverlay: true,
    details: {
      description: 'Enterprise AI integrated into Bing and Windows 11 context menus.',
      whyItMatters: 'Displays outdated corporate address for Nova Hábitat HQ from old Bing profile.',
      observedMetrics: 'Address conflict flagged in Copilot synthesis',
      potentialImpact: 'Eliminate confusion for executive investor inquiries.',
      issueDetails: 'Address listed as "Calle Alcalá 42" instead of new HQ "Paseo de la Castellana 95".',
    },
    linkedActionId: 'act_01',
  },
  {
    id: 'ai_claude',
    name: 'Claude',
    category: 'AI',
    status: 'DETECTED',
    connectionState: 'Detected',
    healthState: 'Issue',
    opportunityState: 'Opportunity',
    importance: 'HIGH',
    score: 48,
    hasOpportunityOverlay: true,
    details: {
      description: 'Anthropic reasoning model utilized in corporate advisory and financial due diligence.',
      whyItMatters: 'Recognizes Nova Hábitat brand name but lacks recent 2025/2026 project launches.',
      observedMetrics: 'Brand recognized • Portfolio data 18 months stale',
      potentialImpact: 'Publish structured press kit feeds to refresh LLM knowledge.',
    },
  },
  {
    id: 'ai_grok',
    name: 'Grok (xAI)',
    category: 'AI',
    status: 'MISSING',
    importance: 'MEDIUM',
    score: 37,
    hasOpportunityOverlay: true,
    details: {
      description: 'Real-time X/Twitter data backed AI assistant.',
      whyItMatters: 'Zero entity presence due to unverified X handle metadata.',
      observedMetrics: '0 mentions in real-time luxury property feeds',
      potentialImpact: '+5% early adoption visibility among tech executives.',
    },
  },

  // --- LOCAL (7 Channels) ---
  {
    id: 'loc_google_maps',
    name: 'Google Maps / GBP',
    category: 'Local',
    status: 'OPTIMIZED',
    importance: 'CRITICAL',
    score: 92,
    isProminent: true,
    details: {
      description: 'Primary local discovery portal for showroom visits, directions, and direct calls.',
      whyItMatters: 'Drives 68% of all physical showroom inquiry calls in Madrid.',
      observedMetrics: '14.2K monthly map views • 142 reviews (4.8★)',
      potentialImpact: 'Maintain #1 Local Pack position in Barrio Salamanca & Chamartín.',
    },
    linkedActionId: 'act_04',
  },
  {
    id: 'loc_apple_maps',
    name: 'Apple Maps',
    category: 'Local',
    status: 'ISSUE',
    importance: 'CRITICAL',
    score: 58,
    isProminent: true,
    hasOpportunityOverlay: true,
    details: {
      description: 'Default map navigation for iOS, Apple CarPlay, and Siri users.',
      whyItMatters: 'Inconsistent weekend showroom hours cause lost foot traffic on Saturdays.',
      observedMetrics: 'Saturday hours listed as CLOSED (Master data: Open 10:00-14:00)',
      potentialImpact: '+18% foot-traffic retention from affluent iPhone users.',
      issueDetails: 'Weekend hours mismatched against Google Business Profile.',
    },
    linkedActionId: 'act_01',
  },
  {
    id: 'loc_bing_places',
    name: 'Bing Places',
    category: 'Local',
    status: 'ISSUE',
    importance: 'HIGH',
    score: 51,
    hasOpportunityOverlay: true,
    details: {
      description: 'Local directory powering Microsoft Windows desktop and Copilot map cards.',
      whyItMatters: 'Outdated showroom phone number listed on Bing Places.',
      observedMetrics: 'Phone call bounce rate 34% higher on Bing',
      potentialImpact: '+10% corporate lead capture.',
      issueDetails: 'Shows old landline number from 2024.',
    },
    linkedActionId: 'act_01',
  },
  {
    id: 'loc_tomtom',
    name: 'TomTom Navigation',
    category: 'Local',
    status: 'MISSING',
    importance: 'MEDIUM',
    score: 0,
    hasOpportunityOverlay: true,
    details: {
      description: 'In-vehicle navigation systems used by Mercedes, BMW, and Audi cars.',
      whyItMatters: 'Nova Hábitat Madrid showroom is missing from TomTom POI index.',
      observedMetrics: 'Not indexed in automotive POI database',
      potentialImpact: '+5% premium drive-by showroom visits.',
    },
  },
  {
    id: 'loc_here',
    name: 'HERE Technologies',
    category: 'Local',
    status: 'DETECTED',
    importance: 'MEDIUM',
    score: 40,
    details: {
      description: 'Enterprise automotive mapping data provider for European vehicles.',
      whyItMatters: 'Basic pin exists without official business category verification.',
      observedMetrics: 'Unverified POI entry',
      potentialImpact: 'Claim and verify ownership for embedded car navigation.',
    },
  },
  {
    id: 'loc_waze',
    name: 'Waze',
    category: 'Local',
    status: 'CONNECTED',
    importance: 'HIGH',
    score: 76,
    details: {
      description: 'Community-driven navigation app popular among commuter buyers in Madrid suburbs.',
      whyItMatters: 'Custom branded pin active for "Residencial Nova Salamanca" development site.',
      observedMetrics: '1.8K monthly navigation destination pins',
      potentialImpact: 'High direct navigation conversion rate.',
    },
  },
  {
    id: 'loc_foursquare',
    name: 'Foursquare Data',
    category: 'Local',
    status: 'MISSING',
    importance: 'MEDIUM',
    score: 0,
    hasOpportunityOverlay: true,
    details: {
      description: 'Master B2B location data engine feeding Uber, Twitter, and third-party apps.',
      whyItMatters: 'Missing master listing leads to location drop failures in ride-hailing apps.',
      observedMetrics: '0 API venue match',
      potentialImpact: 'Seamless Uber/Cabify drop-off destination naming.',
    },
  },

  // --- SOCIAL (10 Channels) ---
  {
    id: 'soc_linkedin',
    name: 'LinkedIn',
    category: 'Social',
    status: 'OPTIMIZED',
    importance: 'CRITICAL',
    score: 94,
    isProminent: true,
    details: {
      description: 'Primary B2B channel for corporate announcements, investor relations, and executive talent.',
      whyItMatters: 'Recent educational post on Passivhaus standards generated 2.4x average engagement.',
      observedMetrics: '8.4K followers • 4.8% engagement rate • 34 C-level lead inquiries',
      potentialImpact: 'Drives top-tier institutional investor trust.',
    },
    linkedActionId: 'act_03',
  },
  {
    id: 'soc_instagram',
    name: 'Instagram',
    category: 'Social',
    status: 'CONNECTED',
    importance: 'CRITICAL',
    score: 79,
    isProminent: true,
    hasOpportunityOverlay: true,
    details: {
      description: 'Visual portfolio showcasing architectural renderings, interior finishes, and lifestyle reels.',
      whyItMatters: 'High engagement on architectural virtual tours, but carousel posts under-utilized.',
      observedMetrics: '11.2K followers • 3.2% engagement • 120 DM inquiries monthly',
      potentialImpact: '+20% lead inquiries via AI repurposed carousels.',
    },
    linkedActionId: 'act_03',
  },
  {
    id: 'soc_facebook',
    name: 'Facebook',
    category: 'Social',
    status: 'CONNECTED',
    importance: 'HIGH',
    score: 71,
    details: {
      description: 'Secondary demographic engagement channel for mature family buyers in Madrid region.',
      whyItMatters: 'Steady organic traffic to development brochures and open house events.',
      observedMetrics: '4.1K likes • 4.8★ rating across 38 reviews',
      potentialImpact: 'Convert local event attendees into active sales prospects.',
    },
  },
  {
    id: 'soc_tiktok',
    name: 'TikTok',
    category: 'Social',
    status: 'OPPORTUNITY',
    importance: 'HIGH',
    score: 45,
    hasOpportunityOverlay: true,
    details: {
      description: 'Fast-growing channel for young high-earner first-time home buyers in Spain.',
      whyItMatters: 'Competitors producing short "Behind the construction" clips receive 100K+ organic views.',
      observedMetrics: 'Account reserved • 2 posts published',
      potentialImpact: '+15K Gen-Z & Millennial buyer audience reach.',
    },
  },
  {
    id: 'soc_youtube',
    name: 'YouTube',
    category: 'Social',
    status: 'CONNECTED',
    importance: 'HIGH',
    score: 68,
    hasOpportunityOverlay: true,
    details: {
      description: 'Host for 4K video walkthroughs of luxury penthouse developments.',
      whyItMatters: '4K video tours drive long watch times and high trust from international buyers.',
      observedMetrics: '1.2K subscribers • 45K total views',
      potentialImpact: 'Rank #1 on YouTube for "Áticos de lujo en Madrid".',
    },
  },
  {
    id: 'soc_x',
    name: 'X (Twitter)',
    category: 'Social',
    status: 'CONNECTED',
    importance: 'MEDIUM',
    score: 62,
    details: {
      description: 'Real-time news and proptech innovation discussion handle.',
      whyItMatters: 'Active commentary on urban development policy in Madrid.',
      observedMetrics: '2.1K followers • 1.1% engagement',
      potentialImpact: 'Strengthen industry thought-leadership presence.',
    },
    linkedActionId: 'act_03',
  },
  {
    id: 'soc_threads',
    name: 'Threads',
    category: 'Social',
    status: 'DETECTED',
    importance: 'MEDIUM',
    score: 38,
    details: {
      description: 'Meta micro-blogging app cross-linked with Instagram profile.',
      whyItMatters: 'Basic account auto-linked from Instagram without active content strategy.',
      observedMetrics: '850 auto-synced followers',
      potentialImpact: 'Automate weekly thread syndication from LinkedIn.',
    },
  },
  {
    id: 'soc_pinterest',
    name: 'Pinterest',
    category: 'Social',
    status: 'OPPORTUNITY',
    importance: 'MEDIUM',
    score: 42,
    hasOpportunityOverlay: true,
    details: {
      description: 'Interior design inspiration visual search engine.',
      whyItMatters: 'Home buyers save 500+ daily pins of modern Madrid kitchen & terrace designs.',
      observedMetrics: 'High organic search volume for "Passivhaus interior design"',
      potentialImpact: '+8K monthly visual moodboard traffic.',
    },
  },
  {
    id: 'soc_reddit',
    name: 'Reddit',
    category: 'Social',
    status: 'DETECTED',
    importance: 'MONITOR',
    score: 30,
    details: {
      description: 'Community forum for unvarnished buyer discussions and neighborhood reviews.',
      whyItMatters: 'Mentioned positively in 2 threads regarding construction quality.',
      observedMetrics: '2 positive user mentions in past 90 days',
      potentialImpact: 'Monitor sentiment without invasive corporate posting.',
    },
  },
  {
    id: 'soc_bluesky',
    name: 'Bluesky',
    category: 'Social',
    status: 'MISSING',
    importance: 'MONITOR',
    score: 0,
    details: {
      description: 'Decentralized social network popular among tech and journalism circles.',
      whyItMatters: 'Handle @novahabitat.es not claimed.',
      observedMetrics: 'Handle unclaimed',
      potentialImpact: 'Claim official domain handle for brand protection.',
    },
  },

  // --- SEARCH (4 Channels) ---
  {
    id: 'sch_google',
    name: 'Google Search',
    category: 'Search',
    status: 'OPTIMIZED',
    importance: 'CRITICAL',
    score: 88,
    isProminent: true,
    details: {
      description: 'Core web search engine for high-intent property buyer traffic in Spain.',
      whyItMatters: 'Ranks #3 organically for "Promotoras inmobiliarias innovadoras Madrid".',
      observedMetrics: '18.4K organic impressions/mo • Average position #4.2',
      potentialImpact: 'Capture #1 organic position for sustainable luxury developments.',
    },
  },
  {
    id: 'sch_bing',
    name: 'Bing Search',
    category: 'Search',
    status: 'CONNECTED',
    importance: 'HIGH',
    score: 66,
    hasOpportunityOverlay: true,
    details: {
      description: 'Microsoft search engine integrated with Windows Edge browser.',
      whyItMatters: 'Strong corporate desktop demographics during working hours.',
      observedMetrics: '2.1K impressions/mo • Average position #6.1',
      potentialImpact: 'Improve technical indexation via Bing Webmaster tools.',
    },
  },
  {
    id: 'sch_brave',
    name: 'Brave Search',
    category: 'Search',
    status: 'CONNECTED',
    importance: 'MEDIUM',
    score: 60,
    details: {
      description: 'Privacy-focused independent search engine powering AI crawlers.',
      whyItMatters: 'High indexation rate across privacy-conscious tech buyers.',
      observedMetrics: 'Indexed cleanly across 45 site URLs',
      potentialImpact: 'Guarantees clean AI crawler data scraping.',
    },
  },
  {
    id: 'sch_duckduckgo',
    name: 'DuckDuckGo',
    category: 'Search',
    status: 'CONNECTED',
    importance: 'MEDIUM',
    score: 62,
    details: {
      description: 'Privacy search engine pulling indexation from Bing and Apple Maps.',
      whyItMatters: 'Brings privacy-focused international executive inquiries.',
      observedMetrics: '850 monthly search visits',
      potentialImpact: 'Fix Bing Maps listing to improve DuckDuckGo map card.',
    },
  },

  // --- REVIEWS (4 Channels) ---
  {
    id: 'rev_google_reviews',
    name: 'Google Reviews',
    category: 'Reviews',
    status: 'OPTIMIZED',
    importance: 'CRITICAL',
    score: 95,
    isProminent: true,
    details: {
      description: 'Primary customer trust benchmark visible on Google SERP and Maps.',
      whyItMatters: '4.8★ average across 142 verified home buyer reviews.',
      observedMetrics: '142 reviews • 96% positive sentiment • 98% response rate',
      potentialImpact: 'Convert 2 new pending inquiries into showroom visits.',
    },
    linkedActionId: 'act_04',
  },
  {
    id: 'rev_trustpilot',
    name: 'Trustpilot',
    category: 'Reviews',
    status: 'OPPORTUNITY',
    importance: 'HIGH',
    score: 55,
    hasOpportunityOverlay: true,
    details: {
      description: 'Independent international review platform trusted by foreign investors.',
      whyItMatters: 'Unclaimed business profile with 3 unverified customer reviews.',
      observedMetrics: '3 reviews (4.0★) • Profile unclaimed',
      potentialImpact: '+12% trust rating among non-resident buyers.',
    },
  },
  {
    id: 'rev_tripadvisor',
    name: 'TripAdvisor',
    category: 'Reviews',
    status: 'ISSUE',
    importance: 'MEDIUM',
    score: 44,
    hasOpportunityOverlay: true,
    details: {
      description: 'Travel & commercial venue review portal indexing Madrid corporate showrooms.',
      whyItMatters: 'Listed with outdated showroom hours and zero official responses.',
      observedMetrics: '2 reviews • Inconsistent opening hours listed',
      potentialImpact: 'Sync business hours to eliminate customer confusion.',
    },
    linkedActionId: 'act_01',
  },
  {
    id: 'rev_facebook_reviews',
    name: 'Facebook Reviews',
    category: 'Reviews',
    status: 'CONNECTED',
    importance: 'HIGH',
    score: 78,
    details: {
      description: 'Peer-to-peer social recommendations on Facebook page.',
      whyItMatters: '38 recommendations praising architectural finishing and customer care.',
      observedMetrics: '38 recommendations • 100% positive sentiment',
      potentialImpact: 'Highlight top reviews in Instagram carousel ads.',
    },
  },

  // --- MARKETPLACES (4 Real Estate Channels) ---
  {
    id: 'mkt_idealista',
    name: 'Idealista',
    category: 'Marketplaces',
    status: 'OPTIMIZED',
    importance: 'CRITICAL',
    score: 96,
    isProminent: true,
    details: {
      description: '#1 real estate marketplace portal in Spain for new development promotions.',
      whyItMatters: 'Promotional microsite for "Residencial Nova Salamanca" driving 45% of total sales leads.',
      observedMetrics: '28.5K monthly promotion views • 124 brochure downloads',
      potentialImpact: 'Maintain premier developer badge status.',
    },
  },
  {
    id: 'mkt_fotocasa',
    name: 'Fotocasa',
    category: 'Marketplaces',
    status: 'CONNECTED',
    importance: 'CRITICAL',
    score: 82,
    isProminent: true,
    details: {
      description: 'Major secondary residential portal in Spain with strong 3D virtual tour support.',
      whyItMatters: 'All 4 active residential projects syndicated with 3D Matterport tours.',
      observedMetrics: '14.1K monthly promotion views • 82 leads generated',
      potentialImpact: 'High conversion rate on virtual walkthroughs.',
    },
  },
  {
    id: 'mkt_habitaclia',
    name: 'Habitaclia',
    category: 'Marketplaces',
    status: 'CONNECTED',
    importance: 'HIGH',
    score: 74,
    details: {
      description: 'Leading eastern and central Spain property marketplace.',
      whyItMatters: 'Syndicates active developments seamlessly from master CRM.',
      observedMetrics: '6.2K monthly promotion views',
      potentialImpact: 'Steady secondary buyer lead funnel.',
    },
  },
  {
    id: 'mkt_pisos_com',
    name: 'Pisos.com',
    category: 'Marketplaces',
    status: 'OPPORTUNITY',
    importance: 'MEDIUM',
    score: 50,
    hasOpportunityOverlay: true,
    details: {
      description: 'Popular national portal with dedicated new development sections.',
      whyItMatters: 'Missing 1 of 4 new project listings ("Nova Chamartín Penthouse Collection").',
      observedMetrics: '3 of 4 promotions listed',
      potentialImpact: '+15% additional lead reach for Chamartín project.',
    },
  },

  // --- DIRECTORIES (6 Channels) ---
  {
    id: 'dir_paginas_amarillas',
    name: 'Páginas Amarillas',
    category: 'Directories',
    status: 'CONNECTED',
    importance: 'MEDIUM',
    score: 60,
    details: {
      description: 'Traditional Spanish business directory indexing corporate entities.',
      whyItMatters: 'Provides valuable legacy backlink for domain authority.',
      observedMetrics: 'Verified corporate listing',
      potentialImpact: 'Sustains baseline local directory citation signals.',
    },
  },
  {
    id: 'dir_yelp',
    name: 'Yelp Spain',
    category: 'Directories',
    status: 'MISSING',
    importance: 'MEDIUM',
    score: 0,
    hasOpportunityOverlay: true,
    details: {
      description: 'Local business guide popular among international expats in Madrid.',
      whyItMatters: 'Unclaimed venue profile for Madrid showroom.',
      observedMetrics: '0 claimed profile',
      potentialImpact: '+5% expat buyer inquiry reach.',
    },
  },
  {
    id: 'dir_cylex',
    name: 'Cylex España',
    category: 'Directories',
    status: 'ISSUE',
    importance: 'MONITOR',
    score: 40,
    hasOpportunityOverlay: true,
    details: {
      description: 'Secondary online business directory indexing local services.',
      whyItMatters: 'Displays outdated landline contact number.',
      observedMetrics: 'Contact phone mismatch',
      potentialImpact: 'Clean up directory citations.',
      issueDetails: 'Landline number mismatch.',
    },
  },
  {
    id: 'dir_einforma',
    name: 'eInforma Registry',
    category: 'Directories',
    status: 'OPTIMIZED',
    importance: 'HIGH',
    score: 90,
    details: {
      description: 'Official corporate database used by banks and institutional investors.',
      whyItMatters: 'Fully verified corporate solvency and fiscal address metadata.',
      observedMetrics: 'Verified AAA credit rating badge',
      potentialImpact: 'Critical trust signal for B2B land acquisition deals.',
    },
  },
  {
    id: 'dir_axesor',
    name: 'Axesor Data',
    category: 'Directories',
    status: 'OPTIMIZED',
    importance: 'HIGH',
    score: 88,
    details: {
      description: 'Leading Spanish business intelligence and risk directory.',
      whyItMatters: 'Verified commercial registry listing matching master corporate records.',
      observedMetrics: 'Verified corporate profile',
      potentialImpact: 'High B2B investor credibility.',
    },
  },
  {
    id: 'dir_kompass',
    name: 'Kompass Directory',
    category: 'Directories',
    status: 'MISSING',
    importance: 'MONITOR',
    score: 0,
    hasOpportunityOverlay: true,
    details: {
      description: 'Global B2B commercial directory indexing construction and developer firms.',
      whyItMatters: 'Missing corporate profile for international institutional investors.',
      observedMetrics: '0 listing registered',
      potentialImpact: 'Improve global B2B corporate visibility.',
    },
  },
];

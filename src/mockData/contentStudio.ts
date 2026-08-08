export interface ContentVariant {
  channel: 'LinkedIn' | 'Instagram' | 'X (Twitter)' | 'Google Business' | 'YouTube Shorts';
  format: string;
  tone: string;
  content: string;
  hashtags: string[];
  characterCount: number;
  characterLimit: number;
  recommendedPublishTime: string;
  estimatedReachMultiplier: string;
}

export interface ContentDraft {
  id: string;
  topicTitle: string;
  coreMessage: string;
  targetAudience: string;
  tone: 'Executive' | 'Thought Leadership' | 'Promotional' | 'Technical';
  keywords: string[];
  variants: ContentVariant[];
  createdDate: string;
  status: 'DRAFT' | 'READY_TO_SCHEDULE' | 'SCHEDULED';
}

export const mockContentDrafts: ContentDraft[] = [
  {
    id: 'cd_1',
    topicTitle: 'Passivhaus Certification & 80% Energy Reduction in Pozuelo Luxury Residential',
    coreMessage: 'Nova Hábitat achieves official Passivhaus Plus certification for Pozuelo residential development, reducing occupant heating and cooling energy expenditure by 82% guaranteed.',
    targetAudience: 'Luxury Home Buyers & ESG Real Estate Investors in Spain',
    tone: 'Thought Leadership',
    keywords: ['Passivhaus Madrid', 'Luxury Sustainable Homes', 'ESG Real Estate', 'Pozuelo Residence', 'Net-Zero Architecture'],
    createdDate: '2026-08-08',
    status: 'READY_TO_SCHEDULE',
    variants: [
      {
        channel: 'LinkedIn',
        format: 'Executive Article / Long-form',
        tone: 'Executive & Strategic',
        content: `Building future-proof luxury residential assets requires looking beyond aesthetics into structural performance.\n\nToday, Nova Hábitat officially announces Passivhaus Plus certification for our flagship Pozuelo de Alarcón residential development in Madrid.\n\nKey performance benchmarks verified by independent auditors:\n- 82% annual reduction in heating & cooling energy load\n- Triple-glazed acoustic envelope reducing urban noise pollution to <25dB\n- 100% solar PV rooftop integration with grid battery storage\n\nFor institutional investors and homebuyers in Spain, high-efficiency building envelopes are no longer a luxury feature — they are the primary defense against volatile energy markets and regulatory devaluation.`,
        hashtags: ['#Passivhaus', '#SustainableRealEstate', '#MadridPropTech', '#NovaHabitat', '#ESG'],
        characterCount: 840,
        characterLimit: 3000,
        recommendedPublishTime: 'Tuesday, 09:30 AM CET',
        estimatedReachMultiplier: '2.4x Engagement',
      },
      {
        channel: 'Instagram',
        format: 'Carousel & Visual Reel Caption',
        tone: 'Aesthetic & Inspiring',
        content: `What does true comfort feel like? Zero drafts, dead silence, and an 82% lower electricity bill. 🌿✨\n\nInside our newly certified Passivhaus Plus residence in Pozuelo, Madrid. Every wall is engineered to maintain perfect 21°C indoor climate year-round without traditional HVAC units.\n\nSwipe to see the thermal camera comparison before & after sealing! 📸`,
        hashtags: ['#PassivhausMadrid', '#LuxuryLivingSpain', '#ArchitectureDigest', '#PozueloLuxury', '#EcoHome'],
        characterCount: 420,
        characterLimit: 2200,
        recommendedPublishTime: 'Wednesday, 07:15 PM CET',
        estimatedReachMultiplier: '3.1x Saves & Shares',
      },
      {
        channel: 'X (Twitter)',
        format: 'Multi-tweet Thread (3 Posts)',
        tone: 'Concise & Data-Driven',
        content: `1/3 Why is Passivhaus certification becoming the gold standard for luxury homes in Madrid?\n\nOur Pozuelo project just achieved Passivhaus Plus status. Here is what the thermal data shows 🧵👇\n\n2/3 1. Energy: 82% reduction in heating/cooling loads.\n2. Acoustic: Indoor ambient noise stays under 25dB even near major avenues.\n3. Air Quality: HEPA filtration cycles fresh air every 2 hours.\n\n3/3 In 2026, European ESG directives reward high-efficiency homes with tax advantages. Learn how Nova Hábitat builds zero-emission luxury in Madrid: novahabitat.es/pozuelo`,
        hashtags: ['#Passivhaus', '#RealEstate', '#Madrid'],
        characterCount: 560,
        characterLimit: 800,
        recommendedPublishTime: 'Thursday, 01:00 PM CET',
        estimatedReachMultiplier: '1.8x Retweets',
      },
      {
        channel: 'Google Business',
        format: 'Update & Offer Listing',
        tone: 'Informative & Direct Action',
        content: `Nova Hábitat Pozuelo Showroom is officially Passivhaus Certified! Visit our Madrid innovation center to experience zero-energy living firsthand. Book your private walkthrough with our sustainable architecture team today.`,
        hashtags: ['#MadridRealEstate', '#PassivhausShowroom'],
        characterCount: 240,
        characterLimit: 1500,
        recommendedPublishTime: 'Monday, 10:00 AM CET',
        estimatedReachMultiplier: '+35 Walk-ins',
      },
    ],
  },
];

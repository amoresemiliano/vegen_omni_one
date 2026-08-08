export interface BusinessProfile {
  id: string;
  name: string;
  brand: string;
  productName: string;
  descriptor: string;
  tagline: string;
  industry: string;
  location: string;
  country: string;
  website: string;
  activeChannelsCount: number;
  totalChannelsCount: number;
  lastUpdated: string;
}

export const mockBusinessProfile: BusinessProfile = {
  id: 'biz_nova_habitat_01',
  name: 'Nova Hábitat',
  brand: 'Vegen Digital',
  productName: 'VEGEN OMNI ONE',
  descriptor: 'AI Digital Presence OS',
  tagline: 'Your entire digital presence. Understood, prioritized and ready to act.',
  industry: 'Real Estate Development & PropTech',
  location: 'Madrid',
  country: 'Spain',
  website: 'https://novahabitat.es',
  activeChannelsCount: 18,
  totalChannelsCount: 42,
  lastUpdated: 'Just now (1,248 signals analyzed)',
};

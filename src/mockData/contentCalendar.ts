export interface ScheduledPost {
  id: string;
  title: string;
  channel: 'LinkedIn' | 'Instagram' | 'X (Twitter)' | 'Google Business' | 'YouTube';
  channelIcon: string;
  scheduledDate: string; // YYYY-MM-DD
  scheduledTime: string; // HH:MM
  status: 'DRAFT' | 'SCHEDULED' | 'PUBLISHED' | 'NEEDS_APPROVAL';
  campaignName: string;
  contentSnippet: string;
  bestTimeBadge?: string;
  author: string;
}

export const mockScheduledPosts: ScheduledPost[] = [
  {
    id: 'post_1',
    title: 'Passivhaus Pozuelo Certification Announcement',
    channel: 'LinkedIn',
    channelIcon: 'Linkedin',
    scheduledDate: '2026-08-11',
    scheduledTime: '09:30',
    status: 'SCHEDULED',
    campaignName: 'Pozuelo Passivhaus Launch',
    contentSnippet: 'Building future-proof luxury residential assets requires looking beyond aesthetics into structural performance. Today Nova Hábitat announces...',
    bestTimeBadge: '🔥 Best Time (94% Audience Online)',
    author: 'Chief Architect',
  },
  {
    id: 'post_2',
    title: 'Thermal Camera Before & After Carousel',
    channel: 'Instagram',
    channelIcon: 'Instagram',
    scheduledDate: '2026-08-12',
    scheduledTime: '19:15',
    status: 'SCHEDULED',
    campaignName: 'Pozuelo Passivhaus Launch',
    contentSnippet: 'What does true comfort feel like? Zero drafts, dead silence, and an 82% lower electricity bill. Inside our newly certified residence...',
    bestTimeBadge: '🔥 Best Time (88% Engagement Peak)',
    author: 'Marketing Lead',
  },
  {
    id: 'post_3',
    title: 'EPBD 2026 ESG Directive Policy Breakdown',
    channel: 'X (Twitter)',
    channelIcon: 'Twitter',
    scheduledDate: '2026-08-13',
    scheduledTime: '13:00',
    status: 'SCHEDULED',
    campaignName: 'ESG Leadership Series',
    contentSnippet: 'Why is Passivhaus certification becoming the gold standard for luxury homes in Madrid? 1/3 Here is what the thermal data shows 🧵...',
    bestTimeBadge: 'Optimal Window',
    author: 'Vegen Agent',
  },
  {
    id: 'post_4',
    title: 'Madrid Showroom Updated Hours & Private Tours',
    channel: 'Google Business',
    channelIcon: 'MapPin',
    scheduledDate: '2026-08-10',
    scheduledTime: '10:00',
    status: 'PUBLISHED',
    campaignName: 'Local Presence Sync',
    contentSnippet: 'Nova Hábitat Pozuelo Showroom is officially Passivhaus Certified! Visit our Madrid innovation center to experience zero-energy living...',
    author: 'Vegen Auto-Sync',
  },
  {
    id: 'post_5',
    title: 'Acoustic Test in Pozuelo Passivhaus Home',
    channel: 'YouTube',
    channelIcon: 'Youtube',
    scheduledDate: '2026-08-15',
    scheduledTime: '16:00',
    status: 'NEEDS_APPROVAL',
    campaignName: 'Pozuelo Passivhaus Launch',
    contentSnippet: 'Watch our 3-minute acoustic dB meter test standing next to Madrid urban traffic inside a double-envelope wall structure.',
    bestTimeBadge: 'Recommended Weekend Peak',
    author: 'Video Producer',
  },
  {
    id: 'post_6',
    title: 'Q3 Investor Briefing: Sustainable Yields',
    channel: 'LinkedIn',
    channelIcon: 'Linkedin',
    scheduledDate: '2026-08-18',
    scheduledTime: '08:45',
    status: 'DRAFT',
    campaignName: 'Q3 Investor Update',
    contentSnippet: 'Highlights from Nova Hábitat Q3 investor briefing: +28% YoY growth in eco-certified luxury orders in Madrid & Marbella.',
    author: 'Executive Office',
  },
];

export const mockCampaigns = [
  { id: 'camp_1', name: 'Pozuelo Passivhaus Launch', postCount: 4, color: 'bg-cyan-500' },
  { id: 'camp_2', name: 'ESG Leadership Series', postCount: 2, color: 'bg-indigo-500' },
  { id: 'camp_3', name: 'Local Presence Sync', postCount: 3, color: 'bg-emerald-500' },
  { id: 'camp_4', name: 'Q3 Investor Update', postCount: 1, color: 'bg-purple-500' },
];

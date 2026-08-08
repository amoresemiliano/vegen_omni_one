import React from 'react';
import { useLocation } from 'react-router-dom';
import { PhasePlaceholderScreen } from '../components/placeholders/PhasePlaceholderScreen';
import {
  Network,
  Sparkles,
  Bot,
  Zap,
  Share2,
  PenTool,
  Calendar,
  Search,
  MapPin,
  MessageSquare,
  Globe,
  Users,
  Database,
  BarChart3,
  Plug
} from 'lucide-react';

interface RouteInfo {
  title: string;
  description: string;
  phaseNumber: number;
  phaseName: string;
  features: string[];
  icon: React.ElementType;
}

const routeMap: Record<string, RouteInfo> = {
  '/presence-map': {
    title: 'Digital Presence Map',
    description: 'Visual matrix displaying Nova Hábitat at the center, surrounded by all 42 digital channels categorized by Social, Search, Local, AI, Reviews, Directories and Marketplaces.',
    phaseNumber: 2,
    phaseName: 'Ecosystem Discovery',
    features: ['42 Channel Visual Orbit Matrix', 'Connected, Missing & Issue Filter', 'Ecosystem Health Index', 'Channel Sync Triggers'],
    icon: Network,
  },
  '/ai-visibility': {
    title: 'AI Visibility & LLM Share of Voice',
    description: 'Monitor how Nova Hábitat appears when prospective home buyers query ChatGPT, Gemini, Perplexity, Claude, Copilot and Grok.',
    phaseNumber: 3,
    phaseName: 'LLM Intelligence',
    features: ['7 AI Engine Visibility Scores', 'Monitored Buyer Prompts Matrix', 'AI Share of Voice Benchmark', 'Competitor Citation Gap Analysis'],
    icon: Sparkles,
  },
  '/vegen-agent': {
    title: 'Vegen Agent — Conversational OS',
    description: 'Direct conversational interface with your dedicated AI Digital Strategy Agent observing 1,248 signals daily.',
    phaseNumber: 4,
    phaseName: 'Agentic Core',
    features: ['Autonomous Signal Digest', 'Interactive In-Chat Action Cards', 'Multi-step Reasoning Logs', 'One-Click Execution Approvals'],
    icon: Bot,
  },
  '/action-center': {
    title: 'Action Center & Queue',
    description: 'Unified queue of all AI-suggested actions categorized by state: Suggested, Waiting Approval, Scheduled, Executing and Completed.',
    phaseNumber: 4,
    phaseName: 'Action Engine',
    features: ['Bulk Approval Engine', 'Automated Execution Logs', 'Rollback & Verification', 'Impact Attribution Tracker'],
    icon: Zap,
  },
  '/social': {
    title: 'Social Command Center',
    description: 'Unified social analytics and cross-channel inbox for Instagram, LinkedIn, Facebook, TikTok, YouTube and X.',
    phaseNumber: 5,
    phaseName: 'Social Studio',
    features: ['Cross-Channel Audience Metrics', 'Unified Engagement Stream', 'Post Performance Heatmaps', 'Unified DM & Comment Inbox'],
    icon: Share2,
  },
  '/content-studio': {
    title: 'Content Studio & AI Composer',
    description: 'AI-powered content generator that converts single concepts into platform-optimized variants for Instagram, LinkedIn, X and Facebook.',
    phaseNumber: 5,
    phaseName: 'Content Studio',
    features: ['Single-Input Multi-Platform AI Adaptor', 'Brand Tone Alignment', 'Visual Asset Preview', 'Smart Best-Time Scheduler'],
    icon: PenTool,
  },
  '/content-calendar': {
    title: 'Content Calendar',
    description: 'Interactive publishing calendar showing scheduled, published, and AI-suggested content across all connected channels.',
    phaseNumber: 5,
    phaseName: 'Content Studio',
    features: ['Monthly/Weekly Visual Grid', 'Drag & Drop Scheduling', 'Channel Filter Views', 'Vegen Agent Auto-Drafts'],
    icon: Calendar,
  },
  '/search-intelligence': {
    title: 'Search Intelligence & SERP Rank',
    description: 'Comprehensive keyword positioning, Google Local Pack presence, and SERP feature coverage.',
    phaseNumber: 6,
    phaseName: 'Presence Intelligence',
    features: ['Google & Bing Rank Tracking', 'Local Pack SERP Coverage', 'Competitor Rank Overlap', 'SEO Opportunity Recommendations'],
    icon: Search,
  },
  '/local-presence': {
    title: 'Local Presence & Directory Sync',
    description: 'Manage master location data across Google Business Profile, Apple Maps, Bing Places, TomTom and TripAdvisor.',
    phaseNumber: 6,
    phaseName: 'Presence Intelligence',
    features: ['Master Hours & Address Ledger', '1-Click Multi-Directory Sync', 'Location Accuracy Heatmap', 'Local Review Telemetry'],
    icon: MapPin,
  },
  '/reputation': {
    title: 'Reputation & Review Intelligence',
    description: 'Aggregated review stream with AI sentiment analysis and automated response generation.',
    phaseNumber: 6,
    phaseName: 'Presence Intelligence',
    features: ['Multi-Platform Review Inbox', 'AI Sentiment Analysis (-28% to +84%)', 'Instant AI Draft Responses', 'Review Volume Trends'],
    icon: MessageSquare,
  },
  '/web-health': {
    title: 'Website & Digital Health',
    description: 'Technical SEO, LCP performance, Schema markup, indexability and AI readiness score for novahabitat.es.',
    phaseNumber: 6,
    phaseName: 'Presence Intelligence',
    features: ['Core Web Vitals Telemetry', 'Schema.org JSON-LD Verifier', 'AI Crawler Indexability Test', 'Security & SSL Audit'],
    icon: Globe,
  },
  '/competitors': {
    title: 'Competitor Intelligence Radar',
    description: 'Benchmark Nova Hábitat against 3 leading real estate developers in Madrid across search, social, AI and reputation.',
    phaseNumber: 6,
    phaseName: 'Presence Intelligence',
    features: ['Competitor Radar Overlay', 'Where They Are Winning Analysis', 'Where You Can Win Opportunities', 'Market Share of Voice'],
    icon: Users,
  },
  '/business-knowledge': {
    title: 'Business Knowledge Graph',
    description: 'Single source of truth containing brand identity, locations, team, offerings, FAQs and official descriptions.',
    phaseNumber: 7,
    phaseName: 'Knowledge Graph',
    features: ['Unified Master Entity Repository', 'Structured JSON-LD Export', 'Multi-Language Descriptions', 'Brand Guardrails Setup'],
    icon: Database,
  },
  '/analytics': {
    title: 'Cross-Channel Executive Analytics',
    description: 'Holistic analytics connecting visibility, audience reach, engagement, review sentiment and qualified leads.',
    phaseNumber: 7,
    phaseName: 'Executive Reporting',
    features: ['Custom Date Range Comparatives', 'ROI & Lead Attribution', 'AI Generated Executive PDF Digest', 'Channel Growth Curves'],
    icon: BarChart3,
  },
  '/integrations': {
    title: 'Integrations Directory (42 Channels)',
    description: 'Connect and manage credentials across Social, Search, Local, AI, Reviews, Messaging and Ad platforms.',
    phaseNumber: 7,
    phaseName: 'Ecosystem Connectors',
    features: ['42 Connector Status Cards', '1-Click Sandbox Connect', 'OAuth Token Telemetry', 'API Health Monitoring'],
    icon: Plug,
  },
};

export const GenericPlaceholderScreen: React.FC = () => {
  const location = useLocation();
  const routeInfo = routeMap[location.pathname] || routeMap['/presence-map'];

  return (
    <PhasePlaceholderScreen
      title={routeInfo.title}
      description={routeInfo.description}
      phaseNumber={routeInfo.phaseNumber}
      phaseName={routeInfo.phaseName}
      features={routeInfo.features}
      icon={routeInfo.icon}
    />
  );
};

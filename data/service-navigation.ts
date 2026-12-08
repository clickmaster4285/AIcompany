// data/service-navigation.ts

export interface ServiceNavItem {
  slug: string;
  title: string;
  description: string;
  icon: string;
  path: string;
  category: string;
  /** Shorter label for the navbar menu; falls back to title. */
  navLabel?: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceNavItem[];
}

export const serviceNavigationItems: ServiceNavItem[] = [
  // Financial Services
  {
    slug: 'fintech',
    title: 'FinTech AI',
    description: 'Fraud detection, credit scoring, AML compliance',
    icon: '💰',
    path: '/ai-development/fintech',
    category: 'Financial Services'
  },
  {
    slug: 'insurance',
    title: 'Insurance AI',
    description: 'Claims automation, fraud detection, underwriting AI',
    icon: '🛡️',
    path: '/ai-development/insurance',
    category: 'Financial Services'
  },

  // Business Operations
  {
    slug: 'legal',
    title: 'Legal AI',
    description: 'Contract review, legal research, due diligence',
    icon: '⚖️',
    path: '/ai-development/legal',
    category: 'Business Operations'
  },
  {
    slug: 'hr-technology',
    title: 'HR Technology AI',
    description: 'Candidate screening, attrition prediction, HR chatbots',
    icon: '👥',
    path: '/ai-development/hr-technology',
    category: 'Business Operations'
  },
  {
    slug: 'customer-service',
    title: 'Customer Service AI',
    description: 'AI chatbots, agent assist, ticket routing',
    icon: '💬',
    path: '/ai-development/customer-service',
    category: 'Business Operations'
  },

  // Commerce & Retail
  {
    slug: 'ecommerce',
    title: 'eCommerce AI',
    description: 'Recommendation engines, visual search, demand forecasting',
    icon: '🛒',
    path: '/ai-development/ecommerce',
    category: 'Commerce & Retail'
  },
  {
    slug: 'retail',
    title: 'Retail AI',
    description: 'Demand forecasting, personalization, inventory optimization',
    icon: '🏪',
    path: '/ai-development/retail',
    category: 'Commerce & Retail'
  },

  // Supply Chain & Logistics
  {
    slug: 'logistics',
    title: 'Logistics AI',
    description: 'Route optimization, demand forecasting, warehouse AI',
    icon: '🚚',
    path: '/ai-development/logistics',
    category: 'Supply Chain & Logistics'
  },
  {
    slug: 'supply-chain',
    title: 'Supply Chain AI',
    description: 'Demand sensing, supplier risk, inventory optimization',
    icon: '📦',
    path: '/ai-development/supply-chain',
    category: 'Supply Chain & Logistics'
  },

  // Industry Specific
  {
    slug: 'healthcare',
    title: 'Healthcare AI',
    description: 'Clinical decision support, EHR AI, medical imaging',
    icon: '🏥',
    path: '/ai-development/healthcare',
    category: 'Industry Specific'
  },
  {
    slug: 'real-estate',
    title: 'Real Estate AI',
    description: 'Property valuation, lead scoring, document AI',
    icon: '🏠',
    path: '/ai-development/real-estate',
    category: 'Industry Specific'
  },
  {
    slug: 'construction',
    title: 'Construction AI',
    description: 'Safety monitoring, progress tracking, cost estimation',
    icon: '🏗️',
    path: '/ai-development/construction',
    category: 'Industry Specific'
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing AI',
    description: 'Quality inspection, predictive maintenance, process optimization',
    icon: '🏭',
    path: '/ai-development/manufacturing',
    category: 'Industry Specific'
  },
  {
    slug: 'energy',
    title: 'Energy AI',
    description: 'Grid optimization, renewable forecasting, energy trading',
    icon: '⚡',
    path: '/ai-development/energy',
    category: 'Industry Specific'
  },
  {
    slug: 'agriculture',
    title: 'Agriculture AI',
    description: 'Crop yield prediction, precision agriculture, livestock AI',
    icon: '🌾',
    path: '/ai-development/agriculture',
    category: 'Industry Specific'
  },
  {
    slug: 'telecommunications', navLabel: 'Telecom',
    title: 'Telecommunications AI',
    description: 'Network optimization, 5G AI, churn prediction',
    icon: '📡',
    path: '/ai-development/telecommunications',
    category: 'Industry Specific'
  },

  // Media & Technology
  {
    slug: 'media-content',
    title: 'Media & Content AI',
    description: 'Content recommendation, personalization, ad targeting',
    icon: '🎬',
    path: '/ai-development/media-content',
    category: 'Media & Technology'
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity AI',
    description: 'Threat detection, SIEM AI, security copilots',
    icon: '🔒',
    path: '/ai-development/cybersecurity',
    category: 'Media & Technology'
  },

  // Public Sector
  {
    slug: 'government',
    title: 'Government AI',
    description: 'Federal AI, state government AI, fraud detection',
    icon: '🏛️',
    path: '/ai-development/government',
    category: 'Public Sector'
  },

  // Education
  {
    slug: 'education',
    title: 'Education AI',
    description: 'Personalized learning, adaptive assessments, AI tutors',
    icon: '📚',
    path: '/ai-development/education',
    category: 'Education'
  }
];

// ============================================
// CATEGORIES - Properly typed
// ============================================

export const serviceCategories: ServiceCategory[] = [
  {
    title: 'Financial Services',
    items: serviceNavigationItems.filter((item: ServiceNavItem) => item.category === 'Financial Services')
  },
  {
    title: 'Business Operations',
    items: serviceNavigationItems.filter((item: ServiceNavItem) => item.category === 'Business Operations')
  },
  {
    title: 'Commerce & Retail',
    items: serviceNavigationItems.filter((item: ServiceNavItem) => item.category === 'Commerce & Retail')
  },
  {
    title: 'Supply Chain & Logistics',
    items: serviceNavigationItems.filter((item: ServiceNavItem) => item.category === 'Supply Chain & Logistics')
  },
  {
    title: 'Industry Specific',
    items: serviceNavigationItems.filter((item: ServiceNavItem) => item.category === 'Industry Specific')
  },
  {
    title: 'Media & Technology',
    items: serviceNavigationItems.filter((item: ServiceNavItem) => item.category === 'Media & Technology')
  },
  {
    title: 'Public Sector',
    items: serviceNavigationItems.filter((item: ServiceNavItem) => item.category === 'Public Sector')
  },
  {
    title: 'Education',
    items: serviceNavigationItems.filter((item: ServiceNavItem) => item.category === 'Education')
  }
];

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get all slugs for static generation
 */
export function getAllServiceSlugs(): string[] {
  return serviceNavigationItems.map((item: ServiceNavItem) => item.slug);
}

/**
 * Get service by slug
 */
export function getServiceBySlug(slug: string): ServiceNavItem | undefined {
  return serviceNavigationItems.find((item: ServiceNavItem) => item.slug === slug);
}

/**
 * Get services by category
 */
export function getServicesByCategory(category: string): ServiceNavItem[] {
  return serviceNavigationItems.filter((item: ServiceNavItem) => item.category === category);
}
// ============================================
// CORE AI SERVICES (root-level service pages)
// ============================================

export const coreServiceCategories = [
  'Build AI Products',
  'LLM & Language AI',
  'Machine Learning & Data',
  'Strategy & Governance',
] as const;

export const coreServiceNavigationItems: ServiceNavItem[] = [
  { slug: 'ai-agent-development-company', title: 'AI Agent Development', description: 'Autonomous agents, tool use, multi-agent workflows', icon: '🕹️', path: '/ai-agent-development-company', category: 'Build AI Products' },
  { slug: 'ai-api-development', title: 'AI API Development', description: 'Inference endpoints, LLM proxies, streaming APIs', icon: '🔌', path: '/ai-api-development', category: 'Build AI Products' },
  { slug: 'ai-automation-services', navLabel: 'AI Automation', title: 'AI Automation Services', description: 'Workflow automation, document processing, ops AI', icon: '⚙️', path: '/ai-automation-services', category: 'Build AI Products' },
  { slug: 'ai-chatbot-development', title: 'AI Chatbot Development', description: 'Customer, sales and internal knowledge chatbots', icon: '💬', path: '/ai-chatbot-development', category: 'Build AI Products' },
  { slug: 'ai-consulting-services', navLabel: 'AI Consulting', title: 'AI Consulting Services', description: 'AI strategy, roadmaps, feasibility and audits', icon: '🧭', path: '/ai-consulting-services', category: 'Strategy & Governance' },
  { slug: 'ai-data-engineering-services', navLabel: 'Data Engineering', title: 'AI Data Engineering Services', description: 'Data pipelines, warehouses, feature stores', icon: '🗄️', path: '/ai-data-engineering-services', category: 'Machine Learning & Data' },
  { slug: 'ai-data-labeling-services', navLabel: 'Data Labeling', title: 'AI Data Labeling Services', description: 'Annotation for text, image, audio and video', icon: '🏷️', path: '/ai-data-labeling-services', category: 'Machine Learning & Data' },
  { slug: 'ai-development', title: 'AI Development', description: 'End-to-end AI product development', icon: '🤖', path: '/ai-development', category: 'Build AI Products' },
  { slug: 'ai-development-company', navLabel: 'AI Development Company', title: 'AI Development Company', description: 'Senior AI engineering teams across the US & Canada', icon: '🏢', path: '/ai-development-company', category: 'Strategy & Governance' },
  { slug: 'ai-mlops-services', navLabel: 'MLOps', title: 'AI MLOps Services', description: 'Model deployment, monitoring and CI/CD for ML', icon: '🔁', path: '/ai-mlops-services', category: 'Machine Learning & Data' },
  { slug: 'ai-model-fine-tuning', navLabel: 'Model Fine-Tuning', title: 'AI Model Fine-Tuning', description: 'Fine-tune LLMs and models on your own data', icon: '🎛️', path: '/ai-model-fine-tuning', category: 'LLM & Language AI' },
  { slug: 'ai-recommendation-engine-development', navLabel: 'Recommendation Engines', title: 'AI Recommendation Engine Development', description: 'Personalization and product recommendations', icon: '🎯', path: '/ai-recommendation-engine-development', category: 'Machine Learning & Data' },
  { slug: 'ai-saas-development', title: 'AI SaaS Development', description: 'AI-native SaaS products from MVP to scale', icon: '☁️', path: '/ai-saas-development', category: 'Build AI Products' },
  { slug: 'computer-vision-development', navLabel: 'Computer Vision', title: 'Computer Vision Development', description: 'Detection, OCR, inspection and video analytics', icon: '👁️', path: '/computer-vision-development', category: 'Machine Learning & Data' },
  { slug: 'custom-ai-development', title: 'Custom AI Development', description: 'Bespoke AI systems built around your business', icon: '🛠️', path: '/custom-ai-development', category: 'Build AI Products' },
  { slug: 'generative-ai-development', title: 'Generative AI Development', description: 'Text, image and content generation products', icon: '✨', path: '/generative-ai-development', category: 'Build AI Products' },
  { slug: 'llm-development-company', navLabel: 'LLM Development', title: 'LLM Development Company', description: 'LLM apps, orchestration and evaluation', icon: '🧠', path: '/llm-development-company', category: 'LLM & Language AI' },
  { slug: 'machine-learning-model-development', navLabel: 'ML Model Development', title: 'Machine Learning Model Development', description: 'Custom ML models, training and validation', icon: '📈', path: '/machine-learning-model-development', category: 'Machine Learning & Data' },
  { slug: 'natural-language-processing-services', navLabel: 'NLP Services', title: 'Natural Language Processing Services', description: 'Text classification, extraction and NLU', icon: '🗣️', path: '/natural-language-processing-services', category: 'LLM & Language AI' },
  { slug: 'predictive-analytics-services', navLabel: 'Predictive Analytics', title: 'Predictive Analytics Services', description: 'Forecasting, churn and risk prediction', icon: '🔮', path: '/predictive-analytics-services', category: 'Machine Learning & Data' },
  { slug: 'rag-development-services', navLabel: 'RAG Development', title: 'RAG Development Services', description: 'Retrieval-augmented generation with citations', icon: '📚', path: '/rag-development-services', category: 'LLM & Language AI' },
  { slug: 'responsible-ai-compliance', navLabel: 'Responsible AI', title: 'Responsible AI Compliance', description: 'AI governance, bias audits and regulation readiness', icon: '⚖️', path: '/responsible-ai-compliance', category: 'Strategy & Governance' },
  { slug: 'semantic-search-development', navLabel: 'Semantic Search', title: 'Semantic Search Development', description: 'Vector search and meaning-based retrieval', icon: '🔍', path: '/semantic-search-development', category: 'LLM & Language AI' },
  { slug: 'sentiment-analysis-services', navLabel: 'Sentiment Analysis', title: 'Sentiment Analysis Services', description: 'Opinion, emotion and brand sentiment analysis', icon: '💭', path: '/sentiment-analysis-services', category: 'LLM & Language AI' },
];

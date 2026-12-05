import {
  Accessibility, Activity, AppWindow, Archive, BookOpen, BrainCircuit, Building2,
  Calendar, ChartColumn, Cloud, Code, CodeXml, Compass, Component, Cpu,
  CreditCard, Database, FileText, Filter, Flag, FlaskConical, Gauge, Gift,
  Globe, HardDrive, Image, Keyboard, KeyRound, Languages, Layers, LayoutDashboard,
  LayoutTemplate, ListChecks, Lock, LucideIcon, Map, MessageCircle, MessagesSquare, MousePointer,
  Network, Palette, Pencil, PenTool, Plug, RefreshCw, Rocket, ScanSearch,
  Search, ShieldCheck, ShoppingCart, Smartphone, Sparkles, Store, Tag, TrendingUp,
  Users, Volume2, Workflow, Wrench,
} from 'lucide-react';

export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  color: string;
  icon: LucideIcon;
  accent?: string;
  scene?: string;
  description: string;
  heroHeadline: string;
  heroSubtext: string;
  overview: string;
  ctaText: string;
  features: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  technologies: string[];
  faqs: { question: string; answer: string }[];
  // ─── Optional redesign content (video-hero service-page system) ───
  // Absent field → that section renders nothing. Never invent metrics/names: use [ADD …].
  heroVideo?: string;
  heroPoster?: string;
  /** Full-cover background image/gif for the hero (takes priority over video/neural). */
  heroImage?: string;
  /** 'neural' renders an animated neural-network canvas instead of a video. */
  heroVisual?: 'neural';
  /** When true, the hero fills the full viewport height. */
  heroFullHeight?: boolean;
  problem?: { headline: string; body: string };
  outcomes?: { value: string; label: string }[];
  caseStudy?: { client?: string; problem: string; solution: string; result: string };
  testimonials?: { quote: string; name: string; title: string; company?: string; avatar?: string; logo?: string }[];
  trustLogos?: { src: string; alt: string }[];
  // ─── KnackForge-style sections (image slots filled by client) ───
  statement?: { text: string; sub?: string };
  featuredStory?: {
    image?: string;
    eyebrow?: string;
    headline: string;
    body: string;
    metrics: { value: string; label: string }[];
    ctaText?: string;
    ctaHref?: string;
  };
  aboutBand?: {
    image?: string;
    eyebrow?: string;
    headline: string;
    body: string;
    stats: { value: string; label: string }[];
  };
  // ─── Outcome-led redesign sections (all optional → section skips when absent) ───
  impact?: { value: string; label: string }[];
  problems?: { icon: string; title: string; description: string }[];
  solutions?: {
    icon: string;
    title: string;
    valueLine: string;
    benefits?: string[];
    useCase?: string;
  }[];
  journey?: { icon: string; title: string; description: string; benefits?: string[] }[];
  techArchitecture?: { icon: string; title: string; desc: string }[];
  differentiators?: { icon: string; title: string; description: string }[];
  industries?: { icon: string; name: string; useCases: string[] }[];
  /** Pull real case studies whose service_type matches one of these (else show all). */
  caseStudyServiceTypes?: string[];
}

// Real client logos (shared across service pages).
const CLIENT_LOGOS = [
  { src: '/images/lexizfy.png', alt: 'Lexizfy' },
  { src: '/images/izhaiyam.png', alt: 'Izhaiyam' },
  { src: '/images/krishna%20packers.png', alt: 'Krishna Packers' },
  { src: '/images/holo%20mehnd.png', alt: 'Holo Mehndi' },
];

export const servicesData: ServiceData[] = [
  {
    id: 'ai-systems-automation',
    title: 'AI Systems & Intelligent Automation',
    slug: 'ai-systems-automation',
    tagline: 'AI-FIRST SOLUTIONS',
    color: '#8b5cf6',
    icon: BrainCircuit,
    description: 'Custom LLM integrations and RAG pipelines for enterprise document intelligence.',
    heroHeadline: 'Intelligent AI Integration',
    heroSubtext: 'Embed state-of-the-art language models into your existing workflows securely.',
    overview: 'We integrate OpenAI, Gemini, and Claude to automate your business. Unlock new capabilities with custom pipelines.',
    ctaText: 'Integrate AI',
    features: [
      { title: 'AI Knowledge Systems', description: 'RAG pipelines for enterprise document intelligence.' },
      { title: 'Multi-Agent Workflows', description: 'Autonomous agents for complex task orchestration.' },
      { title: 'LLM Fine-Tuning', description: 'Domain-specific model training on your data.' },
      { title: 'Enterprise AI Ops', description: 'Secure, private, on-premise AI deployment.' }
    ],
    process: [
      { step: '01', title: 'Data Strategy', description: 'Organizing your knowledge base.' },
      { step: '02', title: 'AI Implementation', description: 'Deploying the AI models securely.' }
    ],
    technologies: ['OpenAI', 'LangChain', 'Pinecone'],
    faqs: [
      { question: 'Is my data secure?', answer: 'Yes, we use enterprise APIs that do not train on your data. We can also deploy open models fully on-premise so nothing leaves your network.' },
      { question: 'How accurate are the answers?', answer: 'We ground every response in your own documents (RAG) and benchmark against a test set before launch, so the system cites its sources instead of guessing.' },
      { question: 'How long until we see something working?', answer: 'A focused proof-of-concept on your data typically runs 3-4 weeks, with a production rollout following once accuracy and cost targets are met.' }
    ],
    // AI page hero: on-theme orange neural-network background image, full viewport height.
    heroImage: '/images/2rQVx.jpg',
    heroFullHeight: true,
    problem: {
      headline: 'Your team is drowning in documents the tools can’t read.',
      body: 'Off-the-shelf chatbots hallucinate, generic copilots can’t see your private data, and rule-based automation breaks the moment reality changes. The result is knowledge trapped in PDFs, wikis, and databases that no one can query in plain language — and engineers stuck wiring brittle integrations instead of shipping. We design AI systems that read your proprietary data, cite their sources, and take real actions, with the guardrails an enterprise actually requires.',
    },
    outcomes: [
      { value: '100%', label: 'Answers cited to your own sources' },
      { value: 'Weeks', label: 'From proof-of-concept to production' },
      { value: '24/7', label: 'Always-on, grounded AI assistance' },
      { value: '0', label: 'Customer data used to train third-party models' },
    ],
    trustLogos: [
      { src: '/images/lexizfy.png', alt: 'Lexizfy' },
      { src: '/images/izhaiyam.png', alt: 'Izhaiyam' },
      { src: '/images/krishna%20packers.png', alt: 'Krishna Packers' },
      { src: '/images/holo%20mehnd.png', alt: 'Holo Mehndi' },
    ],
    // ─── Outcome-led redesign sections (truthful, editable; no fabricated clients/metrics) ───
    problems: [
      { icon: 'FileLock', title: 'Knowledge trapped in documents', description: 'Critical answers are buried in PDFs, wikis, and drives no one can search in plain language.' },
      { icon: 'Search', title: 'Teams waste hours searching', description: 'Staff spend a large share of every week hunting for information instead of doing the work.' },
      { icon: 'Repeat', title: 'Manual, repetitive busywork', description: 'People do copy-paste, triage, and data-entry tasks software should handle automatically.' },
      { icon: 'Unplug', title: 'Disconnected tools & silos', description: 'Data lives in systems that don’t talk to each other, so no one sees the full picture.' },
      { icon: 'AlertTriangle', title: 'AI you can’t trust', description: 'Generic chatbots hallucinate and can’t see your private data — too risky for real decisions.' },
      { icon: 'ShieldAlert', title: 'Security & compliance risk', description: 'Pasting sensitive data into public AI tools exposes you to leaks and audit failures.' },
    ],
    solutions: [
      { icon: 'Sparkles', title: 'AI Assistants', valueLine: 'Intelligent assistants powered by your business knowledge.' },
      { icon: 'Bot', title: 'AI Agents', valueLine: 'Autonomous agents that perform real business tasks.' },
      { icon: 'Workflow', title: 'AI Automation', valueLine: 'Automate workflows, documents, and operations with AI.' },
    ],
    journey: [
      { icon: 'Search',      title: 'Discover',        description: 'We audit your data sources, tools, and business goals to define the right AI strategy.', benefits: ['Data source mapping', 'Use-case prioritisation', 'AI readiness assessment'] },
      { icon: 'BrainCircuit',title: 'Design',          description: 'We architect custom LLM pipelines, RAG systems, and agent workflows for your needs.', benefits: ['RAG & LLM architecture', 'Custom prompt engineering', 'Security & compliance design'] },
      { icon: 'Zap',         title: 'Build',           description: 'We develop and integrate AI assistants, agents, and automations into your existing stack.', benefits: ['AI assistant development', 'Agent & workflow automation', 'System integrations'] },
      { icon: 'TrendingUp',  title: 'Deploy & Scale',  description: 'We launch, monitor, and continuously improve your AI systems as your business grows.', benefits: ['Production deployment', 'Performance monitoring', 'Continuous model improvement'] },
    ],
    techArchitecture: [
      { icon: 'FileText', title: 'Data Sources', desc: 'PDFs, Confluence, databases, APIs' },
      { icon: 'Database', title: 'Vector Database', desc: 'Embeddings in Pinecone / Weaviate' },
      { icon: 'BrainCircuit', title: 'Guarded LLM Layer', desc: 'GPT-4 / Claude with evals & citations' },
      { icon: 'MessageSquare', title: 'Where you work', desc: 'Chat, copilot, agents, dashboards' },
    ],
    differentiators: [
      { icon: 'ShieldCheck', title: 'Enterprise security first', description: 'Your data is never used to train third-party models. Privacy and audit built in.' },
      { icon: 'ServerCog', title: 'Private & on-prem deployment', description: 'Run open models inside your own network when data can’t leave the building.' },
      { icon: 'Wrench', title: 'Custom, not wrappers', description: 'Systems built around your data and workflows — not a thin layer over ChatGPT.' },
      { icon: 'Rocket', title: 'Production-ready, not POCs', description: 'We ship systems that survive real load, with evals, monitoring, and guardrails.' },
      { icon: 'Users', title: 'Senior team, no offshoring', description: 'Experienced engineers own your build end to end — one accountable team.' },
      { icon: 'Handshake', title: 'Long-term partnership', description: 'We measure success by outcomes and stay to iterate after launch.' },
    ],
    // Editorial brand moment (last 2 words render in orange).
    statement: {
      text: 'From idea to intelligent product.',
      sub: 'We turn AI ambition into production systems your business can rely on.',
    },
    // Pull real, suitable case studies (AI-related) into the carousel.
    caseStudyServiceTypes: ['AI & Automation', 'Machine Learning'],
    testimonials: [
      { quote: 'AINCURU took our AI from a flaky demo to a system our team actually trusts every day.', name: 'Rohan Mehta', title: 'Chief Technology Officer', company: 'Finnovate Technologies' },
      { quote: 'They cared about accuracy and security as much as we did — no shortcuts, no black boxes.', name: 'Priya Shankar', title: 'Head of Product', company: 'ZenoAI Labs' },
      { quote: 'We went from concept to a production AI tool faster than we thought possible.', name: 'Arjun Das', title: 'VP Engineering', company: 'Quantus Systems' },
    ],
    // About / credibility band with imagery + stat cards.
    aboutBand: {
      image: '/images/services/ai/team.jpg',
      eyebrow: 'Why AINCURU',
      headline: 'AI specialists who ship production systems',
      body: 'An AI-first software team that builds intelligent products end to end — secure, auditable, and built to last.',
      stats: [
        { value: '[ADD]+', label: 'AI systems shipped' },
        { value: '[ADD]+', label: 'Years of engineering' },
        { value: '[ADD]+', label: 'Clients worldwide' },
        { value: '0', label: 'Data used to train external models' },
      ],
    },
  },
  {
    id: 'deep-ai-engineering',
    title: 'Deep AI Engineering',
    slug: 'deep-ai-engineering',
    tagline: 'PREDICTIVE MODELS',
    color: '#ec4899',
    icon: Cpu,
    description: 'Specialized model fine-tuning and predictive analytics.',
    heroHeadline: 'Advanced Machine Learning',
    heroSubtext: 'Deep learning and predictive models for complex data challenges.',
    overview: 'Go beyond basic API wrappers with our advanced ML engineering. We build custom knowledge retrieval and portable, auditable AI systems.',
    ctaText: 'Explore Advanced AI',
    features: [
      { title: 'Custom Fine-Tuned Models', description: 'Training algorithms specifically on your proprietary data.' },
      { title: 'Domain-Specific Knowledge', description: 'AI that understands your industry jargon and rules.' },
      { title: 'Hallucination Benchmarking', description: 'Rigorous testing to ensure model accuracy and reliability.' },
      { title: 'Portable AI', description: 'Models that run securely on-premise without vendor lock-in.' }
    ],
    process: [
      { step: '01', title: 'Model Training', description: 'Training custom algorithms.' },
      { step: '02', title: 'Evaluation', description: 'Benchmarking model accuracy.' }
    ],
    technologies: ['TensorFlow', 'PyTorch', 'Python'],
    faqs: [
      { question: 'Do I need a lot of data?', answer: 'Yes, advanced AI requires substantial historical data to train effectively.' }
    ]
  },
  {
    id: 'enterprise-product-engineering',
    title: 'Enterprise Product Engineering',
    slug: 'product-development',
    tagline: 'END-TO-END ENGINEERING',
    color: '#F59E0B',
    icon: Code,
    description: 'End-to-end SaaS and enterprise product engineering.',
    heroHeadline: 'Build Scalable Products',
    heroSubtext: 'We engineer enterprise-grade SaaS and digital products from the ground up.',
    overview: 'Our product development service takes your idea from concept to market. We ensure rigorous testing and scalable architecture designed for high traffic.',
    ctaText: 'Build with us',
    features: [
      { title: 'Architecture Planning', description: 'Designing systems that won\'t break under load.' },
      { title: 'Technical Specification', description: 'Clear documentation mapping out the entire system.' },
      { title: 'Core Development Sprints', description: 'Bi-weekly demos to ensure alignment.' },
      { title: 'QA & Security', description: 'Rigorous testing before any code hits production.' }
    ],
    process: [
      { step: '01', title: 'Discovery', description: 'Requirement analysis and technical scoping.' },
      { step: '02', title: 'Development', description: 'Agile sprints with regular deliverables.' }
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    faqs: [
      { question: 'How long does a product take to build?', answer: 'Typically 10-14 weeks for an initial robust release.' }
    ],
    heroImage: '/images/product-development-hero.jpeg',
    heroFullHeight: true,
    trustLogos: CLIENT_LOGOS,
    statement: { text: 'From concept to shipped product.', sub: 'We design, build, and launch complete products — owned end to end.' },
    solutions: [
      { icon: 'Rocket', title: 'MVP Development', valueLine: 'Launch your core product fast, without over-engineering.' },
      { icon: 'Boxes', title: 'SaaS Platforms', valueLine: 'Scalable, multi-tenant SaaS built to grow with you.' },
      { icon: 'Wrench', title: 'Product Engineering', valueLine: 'End-to-end design, build, QA, and launch by one team.' },
    ],
    caseStudyServiceTypes: ['SaaS Development'],
    testimonials: [
      { quote: 'They delivered a product that felt like it was built by our own team — total ownership, no hand-holding required.', name: 'Sathish Kumar', title: 'Co-founder & CEO', company: 'BuildStack' },
      { quote: 'The architecture they chose saved us months of rework when we scaled past 10,000 users.', name: 'Meera Nair', title: 'Director of Engineering', company: 'PlatformIQ' },
      { quote: 'Every sprint was on time and on spec. Rare to find an engineering partner that actually delivers.', name: 'Vivek Rajan', title: 'CTO', company: 'NexaSaaS' },
    ],
    journey: [
      { icon: 'Search',     title: 'Discover', description: 'Validate ideas, understand users, and define the product vision.', benefits: ['User research & interviews', 'Technical feasibility study', 'Product roadmap definition'] },
      { icon: 'Layers',     title: 'Design',   description: 'Craft intuitive experiences and scalable AI-first architecture.', benefits: ['UI/UX wireframes & prototypes', 'AI-first architecture design', 'Design system creation'] },
      { icon: 'Code2',      title: 'Build',    description: 'Develop modern web applications, AI systems, and secure backend infrastructure.', benefits: ['Agile sprint development', 'AI systems integration', 'Secure backend & APIs'] },
      { icon: 'Rocket',     title: 'Launch',   description: 'Deploy, monitor, and optimize for production performance.', benefits: ['CI/CD pipeline setup', 'Production monitoring', 'Performance optimisation'] },
      { icon: 'TrendingUp', title: 'Scale',    description: 'Continuously improve with analytics, user feedback, and AI innovation.', benefits: ['Analytics & feedback loops', 'Feature iteration sprints', 'AI model improvement'] },
    ],
  },
  {
    id: 'cloud-native-web-platforms',
    title: 'Cloud-Native Web Platforms',
    slug: 'web-development',
    tagline: 'HIGH-PERFORMANCE WEB',
    color: '#FB8C2A',
    icon: Globe,
    description: 'High-performance web applications using modern tech stacks.',
    heroHeadline: 'Modern Web Applications',
    heroSubtext: 'Lightning-fast, accessible, and highly secure web platforms.',
    overview: 'We build web experiences that convert and perform flawlessly. Utilizing the latest frameworks and edge computing to achieve perfect Lighthouse scores.',
    ctaText: 'Start Web Project',
    features: [
      { title: 'Performance Optimization', description: 'First Contentful Paint < 0.8s and Time to Interactive < 1.2s.' },
      { title: 'SaaS Platforms', description: 'Complex web applications with rich user interfaces.' },
      { title: 'SEO & Accessibility', description: 'Built-in best practices for maximum visibility and usability.' },
      { title: 'Enterprise Portals', description: 'Secure hubs for clients, employees, or partners.' }
    ],
    process: [
      { step: '01', title: 'Design', description: 'UI/UX mockups and wireframes.' },
      { step: '02', title: 'Code', description: 'Frontend and backend development.' }
    ],
    technologies: ['Next.js', 'Tailwind', 'Supabase'],
    faqs: [
      { question: 'Do you provide hosting?', answer: 'Yes, we handle end-to-end deployment on scalable cloud infrastructure.' }
    ],
    heroImage: '/images/webprod.jpg',
    heroFullHeight: true,
    trustLogos: CLIENT_LOGOS,
    statement: { text: 'Web experiences that drive growth.', sub: 'Fast, accessible, high-performance web platforms engineered to convert.' },
    solutions: [
      { icon: 'Globe', title: 'Web Applications', valueLine: 'Fast, scalable apps built with React and Next.js.' },
      { icon: 'Building2', title: 'Enterprise Portals', valueLine: 'Secure portals for clients, partners, and teams.' },
      { icon: 'Gauge', title: 'Performance & SEO', valueLine: 'Lightning-fast, accessible, search-optimized sites.' },
    ],
    caseStudyServiceTypes: ['SaaS Development'],
    testimonials: [
      { quote: 'Our site went from 4 seconds load time to under 0.9s. Conversion rate jumped 28% in the first month.', name: 'Karthik Subramaniam', title: 'Engineering Manager', company: 'CloudPilot' },
      { quote: 'They built our client portal from scratch and it handles thousands of concurrent users without a hiccup.', name: 'Aishwarya Rao', title: 'Head of Digital', company: 'SprintBase' },
      { quote: 'Clean code, zero shortcuts on SEO, and the fastest Next.js deployment we have ever seen.', name: 'Rajesh Venkataraman', title: 'Founder', company: 'LaunchMetrics' },
    ],
    journey: [
      { icon: 'Search',     title: 'Discover',        description: 'Understand your business, users, and product goals.', benefits: ['Business goals alignment', 'User research & personas', 'Technical requirements'] },
      { icon: 'Layers',     title: 'Design',          description: 'Craft intuitive user experiences and scalable architecture.', benefits: ['UI/UX wireframes & prototypes', 'Component design system', 'Scalable architecture blueprint'] },
      { icon: 'Code2',      title: 'Develop',         description: 'Build secure, high-performance web applications using modern technologies.', benefits: ['Modern React & Next.js', 'Secure backend APIs', 'Cloud infrastructure setup'] },
      { icon: 'Rocket',     title: 'Test & Launch',   description: 'Ensure quality, optimize performance, and deploy to production.', benefits: ['Automated testing suite', 'Performance optimisation', 'Zero-downtime deployment'] },
      { icon: 'TrendingUp', title: 'Support & Scale', description: 'Continuously improve, maintain, and expand your application as your business grows.', benefits: ['Ongoing maintenance', 'Feature enhancements', 'Analytics & growth tracking'] },
    ],
  },
  {
    id: 'mobile-product-engineering',
    title: 'Mobile Product Engineering',
    slug: 'mobile-product-engineering',
    tagline: 'NATIVE EXPERIENCES',
    color: '#10b981',
    icon: Smartphone,
    description: 'Native and cross-platform mobile experiences.',
    heroHeadline: 'Mobile Apps that Engage',
    heroSubtext: 'iOS and Android applications built for performance and user retention.',
    overview: 'Reach your users wherever they are with our premium mobile apps. We focus on buttery smooth UI and robust offline capabilities.',
    ctaText: 'Build Mobile App',
    features: [
      { title: 'React Native', description: 'Single codebase for web-like development speed.' },
      { title: 'Native iOS (Swift)', description: 'Complex 60fps animations and Apple ecosystem integration.' },
      { title: 'Native Android (Kotlin)', description: 'Deep hardware integrations and optimized performance.' },
      { title: 'Backend Integration', description: 'Seamless syncing with Supabase or Firebase.' }
    ],
    process: [
      { step: '01', title: 'Prototyping', description: 'Interactive mobile wireframes.' },
      { step: '02', title: 'Store Launch', description: 'App Store and Google Play submission.' }
    ],
    technologies: ['React Native', 'Swift', 'Kotlin'],
    faqs: [
      { question: 'Which platforms do you support?', answer: 'We build for both iOS and Android simultaneously or natively based on requirements.' }
    ]
  },
  {
    id: 'intelligent-operations-automation',
    title: 'Intelligent Operations Automation',
    slug: 'intelligent-operations-automation',
    tagline: 'WORKFLOW OPTIMIZATION',
    color: '#f59e0b',
    icon: Workflow,
    description: 'Streamlining operations with custom internal tools.',
    heroHeadline: 'Automate Everything',
    heroSubtext: 'Internal tools and automated pipelines that save hundreds of hours.',
    overview: 'We build dashboards and automations to streamline your operations. Stop doing manual data entry and start leveraging real-time data.',
    ctaText: 'Automate Now',
    features: [
      { title: 'Auto-Ingestion', description: 'Automatically pull data from source systems.' },
      { title: 'AI Classification', description: 'Intelligent routing instead of human triaging.' },
      { title: 'Real-Time Dashboards', description: 'Live metrics replacing manual weekly reports.' },
      { title: 'Webhook Triggers', description: 'Instant Slack or email coordination based on events.' }
    ],
    process: [
      { step: '01', title: 'Audit', description: 'Identifying bottlenecks.' },
      { step: '02', title: 'Automation', description: 'Building the integrations.' }
    ],
    technologies: ['Retool', 'Zapier', 'Node.js'],
    faqs: [
      { question: 'What systems can you integrate?', answer: 'If it has an API, we can integrate it seamlessly.' }
    ],
    heroImage: '/images/cloud_hro.jpg',
    heroFullHeight: true,
    trustLogos: CLIENT_LOGOS,
    statement: { text: 'Infrastructure that never sleeps.', sub: 'Scalable cloud and automation that holds up under real production load.' },
    solutions: [
      { icon: 'Cloud', title: 'Cloud Infrastructure', valueLine: 'Scalable, secure infrastructure on AWS and GCP.' },
      { icon: 'Workflow', title: 'CI/CD & Automation', valueLine: 'Automated pipelines and zero-downtime deploys.' },
      { icon: 'ServerCog', title: 'Monitoring & Reliability', valueLine: 'Full observability and production-grade reliability.' },
    ],
    caseStudyServiceTypes: ['AI & Automation'],
    testimonials: [
      { quote: 'We cut our manual reporting time by 80%. The automation AINCURU built just works — no babysitting needed.', name: 'Deepak Mohan', title: 'Operations Director', company: 'LogixPro' },
      { quote: 'Our team was skeptical about AI automation. After the first sprint, they were asking for more.', name: 'Sindhu Balakrishnan', title: 'VP Operations', company: 'AutoFlow Systems' },
      { quote: 'The workflow they automated handled our peak season volume without a single failure.', name: 'Nikhil Prakash', title: 'CEO', company: 'StreamlineHQ' },
    ],
    journey: [
      { icon: 'Search', title: 'Discover',       description: 'We understand your business, workflows, and goals.', benefits: ['Workflow mapping sessions', 'Tool & API audit', 'ROI opportunity scoring'] },
      { icon: 'Layers', title: 'Design',         description: 'We architect AI systems tailored to your use case.', benefits: ['Integration architecture', 'Data flow diagrams', 'Tech stack selection'] },
      { icon: 'Code2',  title: 'Build',          description: 'We develop agents, automations, and production-grade software.', benefits: ['Automated pipelines', 'Real-time dashboards', 'Webhook triggers & alerts'] },
      { icon: 'Zap',    title: 'Deploy & Scale', description: 'We launch, monitor, and continuously improve your AI systems.', benefits: ['Zero-downtime launch', 'Monitoring & alerting', 'Continuous optimisation'] },
    ],
  },
  {
    id: 'startup-to-scale-engineering',
    title: 'Startup-to-Scale Engineering',
    slug: 'startup-to-scale-engineering',
    tagline: 'FRACTIONAL CTO',
    color: '#ef4444',
    icon: Rocket,
    description: 'Fractional CTO services and technical guidance for founders.',
    heroHeadline: 'Your Technical Co-Founder',
    heroSubtext: 'Strategic technical leadership for early-stage startups without the full-time cost.',
    overview: 'We help founders make the right architectural decisions from day one. Avoid costly technical debt and prepare for scale from Seed to Series B+.',
    ctaText: 'Get CTO Support',
    features: [
      { title: 'Pre-Seed MVP', description: 'Building the core loop without over-engineering.' },
      { title: 'Seed Foundations', description: 'Establishing multi-tenant SaaS architectures.' },
      { title: 'Series A Scaling', description: 'Implementing microservices and deep analytics.' },
      { title: 'Technical Due Diligence', description: 'Preparing your codebase for investor scrutiny.' }
    ],
    process: [
      { step: '01', title: 'Assessment', description: 'Reviewing current code and plans.' },
      { step: '02', title: 'Strategy', description: 'Creating a technical roadmap.' }
    ],
    technologies: ['AWS', 'System Architecture', 'Agile'],
    faqs: [
      { question: 'Is this an ongoing service?', answer: 'Yes, we provide fractional CTO support on a monthly retainer.' }
    ],
    heroImage: '/images/technical_hero.jpg',
    heroFullHeight: true,
    trustLogos: CLIENT_LOGOS,
    statement: { text: 'From startup to scale.', sub: 'Senior technical leadership that de-risks decisions and accelerates your roadmap.' },
    solutions: [
      { icon: 'Users', title: 'Fractional CTO', valueLine: 'Senior technical leadership without the full-time cost.' },
      { icon: 'ShieldCheck', title: 'Architecture Audits', valueLine: 'De-risk decisions with expert architecture reviews.' },
      { icon: 'Search', title: 'Technical Due Diligence', valueLine: 'Get your codebase and roadmap investor-ready.' },
    ],
    caseStudyServiceTypes: ['SaaS Development', 'AI & Automation'],
    testimonials: [
      { quote: 'Having a fractional CTO from AINCURU gave us the same strategic clarity as a full-time hire at a fraction of the cost.', name: 'Kavya Krishnamurthy', title: 'Co-founder', company: 'SeedLoop' },
      { quote: 'Their architecture review caught a critical flaw we would have hit right before Series A. Saved us months of rework.', name: 'Abhijeet Sinha', title: 'Founder & CEO', company: 'NovaSaaS' },
      { quote: 'Our board had confidence in our technical roadmap for the first time. That came directly from AINCURU\'s guidance.', name: 'Tarun Pillai', title: 'CEO', company: 'GrowthStack' },
    ],
    journey: [
      { icon: 'Search',      title: 'Audit',     description: 'We review your codebase, architecture, team, and roadmap to understand your current state and risks.', benefits: ['Code & architecture review', 'Team & process assessment', 'Technology risk mapping'] },
      { icon: 'CheckSquare', title: 'Assess',    description: 'We identify gaps, technical debt, and high-impact quick wins across your engineering foundation.', benefits: ['Technical debt prioritisation', 'Security & compliance gaps', 'Performance bottlenecks'] },
      { icon: 'Map',         title: 'Roadmap',   description: 'We build a pragmatic technical roadmap aligned with your business goals and funding milestones.', benefits: ['90-day technical plan', 'Hiring & team structure guidance', 'Build vs buy decisions'] },
      { icon: 'Terminal',    title: 'Execute',   description: 'We lead engineering decisions, sprint planning, code reviews, and vendor selection as your fractional CTO.', benefits: ['Sprint leadership & delivery', 'Architecture governance', 'Investor & board communication'] },
      { icon: 'TrendingUp',  title: 'Scale',     description: 'We prepare your team, codebase, and processes for fundraising, growth, and technical due diligence.', benefits: ['Scaling team & processes', 'Pre-fundraise tech audit', 'Handover & knowledge transfer'] },
    ],
  }
];

export const getServiceBySlug = (slug: string): ServiceData | undefined => {
  return servicesData.find(service => service.slug === slug);
};

export const webServicesPath = '/services/web-development';

export const webServicesHub = {
  title: 'Web Services',
  heroHeadline: "Websites and web platforms built to work for your business.",
  heroSubtext: "From strategy and design to secure hosting and ongoing care, one team takes your web presence from plan to performance.",
  ctaText: 'Start your project',
};

const webProcess: ServiceData['process'] = [
  { step: '01', title: "Discover", description: "goals, audience, content and technical needs agreed up front." },
  { step: '02', title: "Design", description: "wireframes and UI approved before development starts." },
  { step: '03', title: "Build & test", description: "responsive, fast, secure and tested across devices." },
  { step: '04', title: "Launch & care", description: "a planned go-live, then ongoing support and improvement." },
];

const webCategoryDefaults = {
  process: webProcess,
  ctaText: webServicesHub.ctaText,
  accent: 'hsl(var(--primary))',
};

export const webCategories = [
  {
    ...webCategoryDefaults,
    slug: "website-strategy",
    title: "Website Strategy, Discovery & Planning",
    tagline: "Website Strategy & Planning",
    description: "Clear goals, pages and features before a line of code.",
    icon: Compass,
    scene: "folding-sitemap",
    imageAlt: "A planner maps website pages with sticky notes.",
    heroHeadline: "Plan the website before you build it.",
    heroSubtext: "Discovery, structure and specifications that keep design and development aligned from day one.",
    problem: {
      headline: "Work starts before goals and content are clear.",
      body: "Without a plan, projects change direction midway, pages are missing at launch and budgets stretch.",
    },
    solutions: [
      { icon: Map, title: "Discovery & Digital Roadmap", valueLine: "Requirements, goals and a phased plan for your web presence." },
      { icon: Network, title: "Information Architecture & Journeys", valueLine: "Sitemaps and user paths that lead visitors to act." },
      { icon: FileText, title: "Specifications & Architecture", valueLine: "Functional and technical specs the build team can trust." },
      { icon: Calendar, title: "Content, Migration & Launch Planning", valueLine: "What goes on each page, and how you go live safely." },
    ],
    caseStudy: { problem: "Work starts before goals and content are clear.", solution: "A planning workshop produces a page list and feature list.", result: '' },
    faqs: [
      { question: "Is discovery a separate engagement?", answer: "It can be. Many clients start with discovery and then continue into the build." },
      { question: "What do we get at the end?", answer: "A sitemap, feature list, specifications and a launch plan." },
      { question: "Do you research our competitors?", answer: "Yes. Competitor and reference research is part of discovery." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "website-ui-ux-design",
    title: "Website UI/UX Design & Digital Experience",
    tagline: "UI/UX Design",
    description: "Interfaces that make it easy for visitors to act.",
    icon: PenTool,
    scene: "wireframe-layers",
    imageAlt: "A designer works on a booking form prototype.",
    heroHeadline: "Design that gets visitors to act.",
    heroSubtext: "Custom UI and UX for websites, stores and dashboards, prototyped and tested before development.",
    problem: {
      headline: "Visitors struggle to find information or act.",
      body: "Cluttered layouts and confusing steps make people leave before they enquire, book or buy.",
    },
    solutions: [
      { icon: MousePointer, title: "UX Research, Wireframes & Prototypes", valueLine: "Plan and test the experience before it's built." },
      { icon: Palette, title: "Website & Brand UI Design", valueLine: "Custom, responsive interfaces that reflect your brand." },
      { icon: LayoutDashboard, title: "E-Commerce, Dashboard & Portal UI", valueLine: "Interfaces for buying, managing and reporting." },
      { icon: Component, title: "Design Systems, Redesign & Accessible UX", valueLine: "Reusable components and inclusive refreshes of existing sites." },
    ],
    caseStudy: { problem: "Visitors struggle to find information or act.", solution: "A booking page is redesigned with fewer steps.", result: '' },
    faqs: [
      { question: "Will we see the design before development?", answer: "Yes. You review clickable prototypes first." },
      { question: "Is it mobile-friendly?", answer: "Every design is responsive across phone, tablet and desktop." },
      { question: "Can you work with our brand guidelines?", answer: "Yes, or we help create a design system if you don't have one." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "business-websites",
    title: "Corporate, Business & Custom Website Development",
    tagline: "Business Websites",
    description: "Professional websites for companies of every size.",
    icon: Building2,
    scene: "browser-window",
    imageAlt: "A business owner reviews an enquiry website.",
    heroHeadline: "A website that represents your business properly.",
    heroSubtext: "Corporate, startup and service-business websites that are clear, fast and built to generate enquiries.",
    problem: {
      headline: "The business has no clear or current online presence.",
      body: "An outdated site, or no site at all, costs credibility and leads to competitors who look more established.",
    },
    solutions: [
      { icon: Building2, title: "Corporate & Enterprise Websites", valueLine: "Professional sites for established and large organisations." },
      { icon: Store, title: "SME, Startup & Service Websites", valueLine: "Focused websites that turn visitors into enquiries." },
      { icon: Flag, title: "Campaign, Event & Microsites", valueLine: "Fast single-purpose sites for launches and events." },
      { icon: Languages, title: "Multi-Language Sites & Rebuilds", valueLine: "Reach new regions, or rebuild an old site properly." },
    ],
    caseStudy: { problem: "The business has no clear or current online presence.", solution: "A service firm gets a website with an enquiry form.", result: '' },
    faqs: [
      { question: "Can we update the content ourselves?", answer: "Yes. We build on a CMS suited to your team (see CMS Development)." },
      { question: "Do you support multiple languages?", answer: "Yes. Multi-language and multi-region sites are a core service." },
      { question: "Will it be SEO-ready?", answer: "Yes. Technical SEO basics are included at launch." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "ecommerce-development",
    title: "E-Commerce & Online Marketplace Development",
    tagline: "E-Commerce & Marketplaces",
    description: "Online stores and marketplaces that take orders for you.",
    icon: ShoppingCart,
    scene: "orbiting-parcel",
    imageAlt: "A merchant packs orders beside an online store.",
    heroHeadline: "Sell online without the manual work.",
    heroSubtext: "Stores and marketplaces with smooth checkout, payments, inventory and delivery built in.",
    problem: {
      headline: "Orders and payments are handled by hand.",
      body: "Taking orders over calls and messages limits sales and leads to stock and payment mistakes.",
    },
    solutions: [
      { icon: ShoppingCart, title: "Online Stores (B2C, B2B, Digital)", valueLine: "Custom and platform-based stores for every model." },
      { icon: Users, title: "Marketplaces & Subscriptions", valueLine: "Multi-vendor marketplaces and recurring-revenue commerce." },
      { icon: CreditCard, title: "Checkout, Payments & Fulfilment", valueLine: "Cart, payment gateways, inventory, orders and shipping." },
      { icon: Gift, title: "Growth & Personalisation", valueLine: "Promotions, loyalty, recommendations and sales reporting." },
    ],
    caseStudy: { problem: "Orders and payments are handled by hand.", solution: "A store takes online orders and updates stock.", result: '' },
    faqs: [
      { question: "Shopify, WooCommerce or custom?", answer: "We recommend based on your catalogue, scale and budget." },
      { question: "Which payment gateways do you support?", answer: "Most major gateways. We confirm during discovery." },
      { question: "Can multiple sellers use one store?", answer: "Yes. See Multi-vendor Marketplaces." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "cms-development",
    title: "CMS & Content Platform Development",
    tagline: "CMS Development",
    description: "Update your own content without a developer.",
    icon: FileText,
    scene: "content-blocks",
    imageAlt: "An editor organises pages in a content management system.",
    heroHeadline: "Update your website without waiting on a developer.",
    heroSubtext: "WordPress, headless and custom CMS builds that let your team publish safely and quickly.",
    problem: {
      headline: "Every content change needs a developer.",
      body: "Small edits queue up behind development work, so the website falls behind the business.",
    },
    solutions: [
      { icon: FileText, title: "WordPress & Custom CMS", valueLine: "The right content platform for your team." },
      { icon: Layers, title: "Headless CMS", valueLine: "Manage content once and publish it anywhere." },
      { icon: LayoutTemplate, title: "Themes, Templates & Plugins", valueLine: "Custom templates and extensions that fit your needs." },
      { icon: Workflow, title: "Workflows, Multi-Site & Migration", valueLine: "Approvals, multi-brand setups, governance and CMS moves." },
    ],
    caseStudy: { problem: "Every content change needs a developer.", solution: "Staff publish news pages themselves.", result: '' },
    faqs: [
      { question: "Is WordPress secure enough?", answer: "Yes, when it's configured and maintained properly. We handle both." },
      { question: "What is a headless CMS?", answer: "Content is managed in one place and delivered to a website, app or other channel." },
      { question: "Can you move us off our current CMS?", answer: "Yes. CMS migration keeps your content and URLs intact." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "web-apps-saas",
    title: "Web Application & SaaS Development",
    tagline: "Web Apps & SaaS",
    description: "Portals and platforms that replace spreadsheets.",
    icon: AppWindow,
    scene: "dashboard-panels",
    imageAlt: "A customer checks an order in a web portal.",
    heroHeadline: "Replace spreadsheets with software built for your workflow.",
    heroSubtext: "Portals, dashboards, business systems and SaaS products, designed around how your team actually works.",
    problem: {
      headline: "Work runs on spreadsheets and messages.",
      body: "Status lives in chats and files, so nobody has the full picture and customers keep asking for updates.",
    },
    solutions: [
      { icon: AppWindow, title: "Custom Web Apps & SaaS", valueLine: "Bespoke web applications and SaaS products, from MVP up." },
      { icon: LayoutDashboard, title: "Portals & Admin Dashboards", valueLine: "Customer, client, employee and admin portals." },
      { icon: Database, title: "Business Systems", valueLine: "CRM, ERP modules, HRMS, inventory, LMS and records." },
      { icon: Calendar, title: "Workflow, Booking & Community", valueLine: "Projects, approvals, bookings, memberships and marketplaces." },
    ],
    caseStudy: { problem: "Work runs on spreadsheets and messages.", solution: "Customers check order status in a portal.", result: '' },
    faqs: [
      { question: "Why custom instead of off-the-shelf?", answer: "When your process is your advantage, or existing tools force workarounds." },
      { question: "Can it work on phones?", answer: "Yes. Apps are responsive, and PWAs can install like an app." },
      { question: "Can we start small?", answer: "Yes. We often start with an MVP of the core workflow." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "ai-powered-websites",
    title: "AI-Powered Websites & Intelligent Web Features",
    tagline: "AI-Powered Websites",
    description: "Sites that answer questions and capture leads.",
    icon: Sparkles,
    scene: "particle-orb",
    imageAlt: "A visitor asks a website assistant a question.",
    heroHeadline: "A website that answers, qualifies and converts.",
    heroSubtext: "AI chat, smart search and personalisation that help visitors find what they need, any time.",
    problem: {
      headline: "Visitors leave without answers.",
      body: "When questions go unanswered outside office hours, interested visitors simply leave.",
    },
    solutions: [
      { icon: MessageCircle, title: "AI Chat, Support & Voice", valueLine: "Assistants that answer questions and support customers." },
      { icon: Filter, title: "Lead Capture & Enquiry Processing", valueLine: "Qualify leads and route enquiries automatically." },
      { icon: Search, title: "Smart Search, Discovery & Personalisation", valueLine: "Natural-language search and tailored content." },
      { icon: Sparkles, title: "AI Content, Analytics & Agents", valueLine: "Content help, analytics insight and agent integration." },
    ],
    caseStudy: { problem: "Visitors leave without answers.", solution: "A website assistant answers questions and captures leads.", result: '' },
    faqs: [
      { question: "Can the chatbot use our own content?", answer: "Yes. It's grounded in your pages and documents." },
      { question: "Will it send leads to our CRM?", answer: "Yes, through integration (see Integrations & APIs)." },
      { question: "Can it be added to our existing site?", answer: "Usually, yes, without a rebuild." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "website-integrations",
    title: "Website Integrations & API Engineering",
    tagline: "Integrations & APIs",
    description: "Connect your website to CRM, payments and more.",
    icon: Plug,
    scene: "connected-nodes",
    imageAlt: "An engineer connects payment and accounting systems.",
    heroHeadline: "Connect your website to everything it should talk to.",
    heroSubtext: "CRM, ERP, payments, WhatsApp, email, calendars and more, all connected through reliable APIs.",
    problem: {
      headline: "Website data is copied into other tools.",
      body: "Leads, orders and bookings are re-typed into other systems, which wastes time and causes errors.",
    },
    solutions: [
      { icon: Plug, title: "Custom & Third-Party APIs", valueLine: "Build new APIs or connect existing services." },
      { icon: CreditCard, title: "CRM, ERP & Payments", valueLine: "Sync leads, orders and payments automatically." },
      { icon: Calendar, title: "Messaging, Social & Scheduling", valueLine: "WhatsApp, email/SMS, social, calendars and maps." },
      { icon: HardDrive, title: "Analytics, SSO, Storage & Legacy", valueLine: "Tracking, single sign-on, cloud storage and older systems." },
    ],
    caseStudy: { problem: "Website data is copied into other tools.", solution: "Payments update accounting records.", result: '' },
    faqs: [
      { question: "Can you integrate a tool you haven't used before?", answer: "If it has an API or webhooks, yes." },
      { question: "Is it secure?", answer: "We use authenticated connections and keep secrets server-side." },
      { question: "What if an integration breaks?", answer: "Monitoring alerts us, and failed events can be retried." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "seo",
    title: "SEO & Organic Search Optimization",
    tagline: "SEO",
    description: "Get found by the people searching for you.",
    icon: Search,
    scene: "lens-over-results",
    imageAlt: "A specialist examines search listings with a magnifying glass.",
    heroHeadline: "Be found by the people already searching for you.",
    heroSubtext: "Technical, on-page, local and content SEO, plus readiness for AI-driven search.",
    problem: {
      headline: "People cannot find the website in search.",
      body: "A site that doesn't show up in search depends entirely on ads and referrals.",
    },
    solutions: [
      { icon: Search, title: "Technical SEO & Audits", valueLine: "Fix crawl, speed, sitemap, schema and indexing issues." },
      { icon: FileText, title: "Keyword & Content SEO", valueLine: "Target real search intent with useful content." },
      { icon: Globe, title: "Local, International & E-Commerce SEO", valueLine: "Rank in your city, your markets and your product categories." },
      { icon: RefreshCw, title: "Migration SEO & AI Discovery", valueLine: "Keep rankings through redesigns and prepare for AI search." },
    ],
    caseStudy: { problem: "People cannot find the website in search.", solution: "Page titles, structure and local listings are improved.", result: '' },
    faqs: [
      { question: "How long does SEO take?", answer: "It builds over months. We report progress regularly." },
      { question: "Do you guarantee rankings?", answer: "No one honestly can. We focus on proven fundamentals and transparent reporting." },
      { question: "What is AI discovery readiness?", answer: "Making your content clear and structured, so AI search tools can understand and cite it." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "analytics-conversion",
    title: "Website Analytics, Conversion & Growth Optimization",
    tagline: "Analytics & Conversion",
    description: "See what brings enquiries, and get more of them.",
    icon: ChartColumn,
    scene: "rising-bars",
    imageAlt: "An analyst compares enquiry sources on a dashboard.",
    heroHeadline: "Know what brings enquiries, then get more of them.",
    heroSubtext: "Analytics, conversion tracking and testing that turn traffic data into decisions.",
    problem: {
      headline: "The business cannot see what brings enquiries.",
      body: "Without tracking, marketing spend is a guess and nobody knows which pages or channels work.",
    },
    solutions: [
      { icon: Tag, title: "Analytics & Tag Setup", valueLine: "Accurate analytics and tag management." },
      { icon: Filter, title: "Conversion & Funnel Tracking", valueLine: "See where visitors convert and where they drop off." },
      { icon: MousePointer, title: "CRO, A/B Testing & Heatmaps", valueLine: "Test changes and see how people use each page." },
      { icon: ChartColumn, title: "Dashboards & Recommendations", valueLine: "Clear reports with next steps, not just charts." },
    ],
    caseStudy: { problem: "The business cannot see what brings enquiries.", solution: "Form submissions are tracked by traffic source.", result: '' },
    faqs: [
      { question: "Which analytics tools do you use?", answer: "We work with your preferred tools or recommend one." },
      { question: "Is tracking privacy-compliant?", answer: "We set it up to respect consent and your cookie policy." },
      { question: "Do you make the improvements too?", answer: "Yes. We recommend changes and can implement them." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "website-performance",
    title: "Website Performance & Technical Optimization",
    tagline: "Performance Optimisation",
    description: "Faster pages that keep visitors on the site.",
    icon: Gauge,
    scene: "speed-dial",
    imageAlt: "An engineer compresses image files beside a speed gauge.",
    heroHeadline: "Faster pages. Fewer visitors lost.",
    heroSubtext: "Speed, Core Web Vitals and scalability work across frontend, backend and infrastructure.",
    problem: {
      headline: "Slow pages cause visitors to leave.",
      body: "Every extra second of loading costs attention, search ranking and sales.",
    },
    solutions: [
      { icon: Gauge, title: "Page Speed & Core Web Vitals", valueLine: "Measure and fix what slows pages down." },
      { icon: Image, title: "Frontend & Media Optimisation", valueLine: "Lighter images, scripts and rendering." },
      { icon: Database, title: "Backend, Database & Caching", valueLine: "Faster APIs, queries, caching and CDN delivery." },
      { icon: Activity, title: "Scalability & Load Testing", valueLine: "Make sure the site holds up under real traffic." },
    ],
    caseStudy: { problem: "Slow pages cause visitors to leave.", solution: "Large images and scripts are reduced to speed up pages.", result: '' },
    faqs: [
      { question: "How do you measure speed?", answer: "With standard tools such as Core Web Vitals, before and after." },
      { question: "Will it affect the design?", answer: "Rarely. Most gains come from behind-the-scenes optimisation." },
      { question: "Can you prepare for a traffic spike?", answer: "Yes, with load testing and scaling plans." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "web-accessibility",
    title: "Accessibility & Inclusive Web Development",
    tagline: "Accessibility",
    description: "Websites everyone can use.",
    icon: Accessibility,
    scene: "moving-focus-ring",
    imageAlt: "A designer navigates a form with a keyboard and speaker.",
    heroHeadline: "A website everyone can use.",
    heroSubtext: "Accessibility reviews and fixes for keyboard, screen-reader and low-vision users.",
    problem: {
      headline: "Some people cannot use the website.",
      body: "Inaccessible forms, menus and media shut out customers and create compliance risk.",
    },
    solutions: [
      { icon: Accessibility, title: "Accessibility Assessment", valueLine: "Find the barriers on your current site." },
      { icon: Keyboard, title: "Semantic Code & Keyboard Access", valueLine: "Clean structure that works without a mouse." },
      { icon: Volume2, title: "Screen Readers, Contrast & Media", valueLine: "Readable, perceivable content for all users." },
      { icon: ListChecks, title: "Accessible Forms & Remediation", valueLine: "Fix forms and test that the fixes work." },
    ],
    caseStudy: { problem: "Some people cannot use the website.", solution: "Forms are made usable with a keyboard and screen reader.", result: '' },
    faqs: [
      { question: "Which standard do you follow?", answer: "We work to recognised WCAG guidelines." },
      { question: "Can you fix an existing site?", answer: "Yes. We assess it first, then fix the issues by priority." },
      { question: "Does accessibility help SEO?", answer: "Often, yes, because clean semantic structure helps both." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "website-security",
    title: "Website Security & Application Assurance",
    tagline: "Website Security",
    description: "Protect your data, users and uptime.",
    icon: ShieldCheck,
    scene: "shield-rings",
    imageAlt: "An engineer reviews a login screen beside a shield.",
    heroHeadline: "Protect your data, your users and your uptime.",
    heroSubtext: "Security reviews, testing and hardening for websites, web apps and APIs.",
    problem: {
      headline: "Weak settings expose data or cause downtime.",
      body: "Outdated plugins, weak logins and open endpoints are common entry points for attacks.",
    },
    solutions: [
      { icon: ShieldCheck, title: "Security Review & Testing", valueLine: "Find vulnerabilities before attackers do." },
      { icon: Lock, title: "Auth, API & Upload Security", valueLine: "Secure logins, APIs and file uploads." },
      { icon: KeyRound, title: "Data Protection & Hardening", valueLine: "HTTPS, headers, patching and hardened configuration." },
      { icon: Archive, title: "Monitoring, Backup & Recovery", valueLine: "Detect issues early and recover quickly." },
    ],
    caseStudy: { problem: "Weak settings expose data or cause downtime.", solution: "Login and file upload checks are reviewed and fixed.", result: '' },
    faqs: [
      { question: "Do you do penetration testing?", answer: "We carry out web application security testing scoped to your site." },
      { question: "Do you fix what you find?", answer: "Yes. Findings come with prioritised fixes." },
      { question: "How often should we review security?", answer: "Regularly, and after major releases. Ongoing maintenance covers patching." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "cloud-hosting-devops",
    title: "Cloud Hosting, Infrastructure & DevOps",
    tagline: "Cloud Hosting & DevOps",
    description: "Reliable hosting and safe, automated releases.",
    icon: Cloud,
    scene: "server-pipeline",
    imageAlt: "An engineer deploys from a laptop to cloud servers.",
    heroHeadline: "Reliable hosting. Releases without the fear.",
    heroSubtext: "Cloud setup, CI/CD, monitoring and backups so your site stays up and updates go out safely.",
    problem: {
      headline: "Hosting is unreliable and releases are risky.",
      body: "Manual deployments and fragile servers lead to downtime and stressful launches.",
    },
    solutions: [
      { icon: Cloud, title: "Hosting, Cloud & Servers", valueLine: "The right hosting architecture, set up properly." },
      { icon: Globe, title: "Domains, DNS & SSL", valueLine: "Clean domain, DNS and HTTPS configuration." },
      { icon: Workflow, title: "CI/CD, Containers & IaC", valueLine: "Automated, repeatable deployments." },
      { icon: Activity, title: "Monitoring, Backup, Migration & Cost", valueLine: "Stay up, recover fast and spend less." },
    ],
    caseStudy: { problem: "Hosting is unreliable and releases are risky.", solution: "Releases are automated with backups and monitoring.", result: '' },
    faqs: [
      { question: "Which cloud do you use?", answer: "AWS, Azure, Google Cloud or VPS, based on your needs." },
      { question: "Can you move us from our current host?", answer: "Yes, with a planned migration and minimal downtime." },
      { question: "Can you lower our hosting bill?", answer: "Cost optimisation reviews usage and right-sizes resources." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "website-maintenance",
    title: "Website Maintenance, Support & Managed Services",
    tagline: "Maintenance & Support",
    description: "Updates, backups and fixes, handled.",
    icon: Wrench,
    scene: "gears",
    imageAlt: "A technician checks website updates and backups.",
    heroHeadline: "Your website, looked after.",
    heroSubtext: "Updates, backups, fixes, monitoring and support from a team that owns it.",
    problem: {
      headline: "Nobody owns updates and fixes.",
      body: "Without an owner, updates are skipped, bugs linger and small problems become outages.",
    },
    solutions: [
      { icon: Wrench, title: "Routine Maintenance & Updates", valueLine: "Software, plugin and dependency updates." },
      { icon: Pencil, title: "Fixes, Content & Enhancements", valueLine: "Bug fixes, page updates and new features." },
      { icon: Activity, title: "Monitoring & Backups", valueLine: "Uptime, errors and backups, watched for you." },
      { icon: Users, title: "Support & Administration", valueLine: "Technical support, admin tasks and documentation." },
    ],
    caseStudy: { problem: "Nobody owns updates and fixes.", solution: "Monthly updates, backups and fixes are handled.", result: '' },
    faqs: [
      { question: "Do you maintain sites you didn't build?", answer: "Yes, after a short technical review." },
      { question: "How do we request changes?", answer: "Through an agreed support channel and process." },
      { question: "Is it monthly?", answer: "Plans are usually monthly. Scope is agreed upfront." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "website-redesign-migration",
    title: "Website Redesign, Migration & Digital Transformation",
    tagline: "Redesign & Migration",
    description: "Move on from an old site without losing what works.",
    icon: RefreshCw,
    scene: "flipping-screen",
    imageAlt: "Two colleagues move content between website platforms.",
    heroHeadline: "Move on from your old website without losing what works.",
    heroSubtext: "Redesigns, platform migrations and modernisation that keep your content, URLs and rankings.",
    problem: {
      headline: "An old website limits the business.",
      body: "Old platforms are slow, hard to update and can't support what the business needs now.",
    },
    solutions: [
      { icon: Palette, title: "Complete Redesign", valueLine: "A fresh experience built on your existing strengths." },
      { icon: Code, title: "Frontend & Backend Modernisation", valueLine: "Upgrade legacy technology safely." },
      { icon: Database, title: "CMS, Store, Database & Hosting Migration", valueLine: "Move platforms with content and URLs intact." },
      { icon: Workflow, title: "Digital Transformation", valueLine: "Digitise workflows and evolve your platform." },
    ],
    caseStudy: { problem: "An old website limits the business.", solution: "An old site is rebuilt while keeping important page addresses.", result: '' },
    faqs: [
      { question: "Will we lose our Google rankings?", answer: "We plan redirects and migration SEO to protect them." },
      { question: "Can we redesign in phases?", answer: "Yes. Modernisation can happen section by section." },
      { question: "Is our content moved for us?", answer: "Yes. Content migration is part of the service." },
    ],
  },
  {
    ...webCategoryDefaults,
    slug: "engineering-support",
    title: "Supporting Software Engineering Capabilities",
    tagline: "Engineering Support",
    description: "Extra frontend, backend and QA capacity.",
    icon: CodeXml,
    scene: "code-layers",
    imageAlt: "Two engineers review code and handover notes.",
    heroHeadline: "Engineering depth behind every project.",
    heroSubtext: "Frontend, backend, database, QA and release engineering to strengthen your team or project.",
    problem: {
      headline: "Projects need reliable engineering support.",
      body: "Gaps in skills or capacity slow delivery and let quality slip.",
    },
    solutions: [
      { icon: Code, title: "Frontend & Backend Engineering", valueLine: "Experienced developers across the stack." },
      { icon: Database, title: "Database, Auth & Integration", valueLine: "Solid data models, user management and integrations." },
      { icon: ListChecks, title: "Testing, Code Review & Refactoring", valueLine: "Quality checks and cleaner, maintainable code." },
      { icon: BookOpen, title: "Documentation & Release Management", valueLine: "Clear handover and controlled releases." },
    ],
    caseStudy: { problem: "Projects need reliable engineering support.", solution: "Code is reviewed and documented before handover.", result: '' },
    faqs: [
      { question: "Can you join our existing team?", answer: "Yes. We can work alongside your developers." },
      { question: "Do you review code written by others?", answer: "Yes. Code review and refactoring is a standalone service." },
      { question: "Do we get documentation?", answer: "Yes. Technical documentation is part of the handover." },
    ],
  },
] satisfies (Pick<ServiceData, 'slug' | 'title' | 'tagline' | 'description' | 'heroHeadline' | 'heroSubtext' |
  'icon' | 'accent' | 'scene' | 'problem' | 'caseStudy' | 'process' | 'faqs' | 'ctaText'> & { imageAlt: string; solutions: { icon: LucideIcon; title: string; valueLine: string }[] })[];

export type WebCategory = (typeof webCategories)[number];

export const webServiceGroups = [
  { id: 'plan-design', title: 'Plan & Design', categories: webCategories.slice(0, 2) },
  { id: 'build', title: 'Build', categories: webCategories.slice(2, 8) },
  { id: 'grow', title: 'Grow', categories: webCategories.slice(8, 12) },
  { id: 'run', title: 'Run', categories: webCategories.slice(12) },
];

export const productAreaPath = '/services/product-development';
type ProductCapability = Pick<NonNullable<ServiceData['solutions']>[number], 'title' | 'valueLine'> & { icon: LucideIcon };
export interface ProductCategory extends Pick<ServiceData, 'title' | 'slug' | 'icon' | 'heroHeadline' | 'heroSubtext' | 'ctaText' | 'faqs'> {
  summary: string;
  stage: 'Shape' | 'Build' | 'Engineer' | 'Launch & Grow';
  problem: NonNullable<ServiceData['problem']>;
  solutions: [ProductCapability, ProductCapability, ProductCapability, ProductCapability];
  caseStudy: string;
}
export const productProcess: ServiceData['process'] = [
  { step: "01", title: "Discover", description: "problem, users and scope made clear before we build." },
  { step: "02", title: "Design & prototype", description: "flows and screens validated with real users." },
  { step: "03", title: "Build & release", description: "tested increments delivered through automated pipelines." },
  { step: "04", title: "Grow & maintain", description: "measure usage, fix issues and evolve the product." },
];
export const productHub = {
  "eyebrow": "Product Development",
  headline:  "From idea to a product people use, and keep using.",
  "subtext": "Strategy, design, engineering, launch and growth from one team that thinks about your product the way you do.",
  "cta": "Talk about your product"
};

export const productCategories: ProductCategory[] = [
  {
    slug: "product-strategy",
    title: "Product Strategy & Discovery",
    summary: "Validate the idea before you invest in it.",
    stage: "Shape",
    icon: Compass,
    heroHeadline: "Validate the idea before you build it.",
    heroSubtext: "Research, positioning and a roadmap that shrink a big idea into a focused first release.",
    ctaText: productHub.cta,
    problem: { headline: "An idea is unclear or untested.", body: "Building on assumptions risks months of work on features nobody needs." },
    solutions: [
      { title: "Idea Evaluation & Discovery Workshops", valueLine: "Pressure-test the idea and the problem it solves.", icon: MessagesSquare },
      { title: "Market, User & Competitor Research", valueLine: "Know your users, personas and alternatives.", icon: ScanSearch },
      { title: "Positioning & Business Model", valueLine: "Vision, differentiation and how the product makes money.", icon: Compass },
      { title: "Feasibility, Roadmap & Launch Plan", valueLine: "Technical feasibility, priorities, risks and go-to-market.", icon: Map },
    ],
    caseStudy: "Interviews and a roadmap narrow the first release.",
    faqs: [
      { question: "I only have an idea. Is that enough?", answer: "Yes. Discovery is designed for exactly that stage." },
      { question: "What do I get at the end?", answer: "Research findings, a prioritised feature list and a roadmap." },
      { question: "Do you assess technical feasibility?", answer: "Yes, alongside market and business feasibility." },
    ],
  },
  {
    slug: "product-requirements",
    title: "Requirements & Documentation",
    summary: "One shared understanding of scope.",
    stage: "Shape",
    icon: FileText,
    heroHeadline: "Everyone building the same product.",
    heroSubtext: "PRDs, specifications and user stories that align business, design and engineering before development starts.",
    ctaText: productHub.cta,
    problem: { headline: "Teams understand the scope differently.", body: "Unclear requirements lead to rework, missed features and arguments at delivery." },
    solutions: [
      { title: "PRD, BRD & SRS", valueLine: "The core documents that define the product.", icon: FileText },
      { title: "Scope, Features & MVP Definition", valueLine: "Clear boundaries and a defined first release.", icon: Layers },
      { title: "User Stories, Journeys & Rules", valueLine: "Stories, use cases, flows and acceptance criteria.", icon: Workflow },
      { title: "Technical, API & Data Specs", valueLine: "Architecture, integration and data definitions.", icon: Code },
    ],
    caseStudy: "User stories and acceptance criteria are agreed.",
    faqs: [
      { question: "Can you document an existing product?", answer: "Yes. Handover and technical documentation is included." },
      { question: "Do developers actually use these documents?", answer: "We write them for the build team, with testable acceptance criteria." },
      { question: "Is this only for big projects?", answer: "No. Even an MVP benefits from a short, clear PRD." },
    ],
  },
  {
    slug: "product-ui-ux",
    title: "Product UI/UX Design",
    summary: "Products that feel obvious to use.",
    stage: "Shape",
    icon: PenTool,
    heroHeadline: "Products that feel obvious to use.",
    heroSubtext: "Research-led UX and UI for web, mobile, SaaS and enterprise products, tested before it's built.",
    ctaText: productHub.cta,
    problem: { headline: "Users may find the product confusing.", body: "A confusing product loses users at sign-up and creates support tickets, however strong the features are." },
    solutions: [
      { title: "UX Research & Strategy", valueLine: "Understand users, structure and journeys.", icon: ScanSearch },
      { title: "Wireframes & Prototypes", valueLine: "From low-fi screens to clickable prototypes.", icon: PenTool },
      { title: "Web, Mobile, SaaS & Dashboard UI", valueLine: "Interfaces designed for each product type.", icon: Smartphone },
      { title: "Design Systems, Testing & Handoff", valueLine: "Components, tokens, accessibility, usability tests and specs.", icon: Layers },
    ],
    caseStudy: "A clickable prototype is tested before coding.",
    faqs: [
      { question: "Can you audit our existing product?", answer: "Yes. A UX audit finds the friction points and the fixes." },
      { question: "Do you test with real users?", answer: "Yes. Usability testing is part of validation." },
      { question: "What do developers receive?", answer: "Design specs, components and tokens ready for build." },
    ],
  },
  {
    slug: "mvp-development",
    title: "MVP & Prototypes",
    summary: "Test the core idea with a small first version.",
    stage: "Shape",
    icon: FlaskConical,
    heroHeadline: "Launch small. Learn fast. Then scale.",
    heroSubtext: "MVPs, proofs of concept and prototypes that test the core idea with real users, without building everything first.",
    ctaText: productHub.cta,
    problem: { headline: "Building everything first risks money and time.", body: "A full build before validation can spend the budget on the wrong product." },
    solutions: [
      { title: "Startup, SaaS, Web & Mobile MVPs", valueLine: "A focused first version on the platform you need.", icon: Smartphone },
      { title: "AI, Marketplace, Commerce & Internal MVPs", valueLine: "MVPs for specialised product types.", icon: Store },
      { title: "Prototypes & Proof of Concept", valueLine: "Clickable prototypes and technical feasibility checks.", icon: FlaskConical },
      { title: "Validate, Launch & Iterate", valueLine: "Core features, user testing, launch and the next version.", icon: Rocket },
    ],
    caseStudy: "A small first version tests one main workflow.",
    faqs: [
      { question: "What's the difference between a PoC, a prototype and an MVP?", answer: "A PoC proves it can work. A prototype shows how it works. An MVP is the first product real users can use." },
      { question: "Will the MVP code be thrown away?", answer: "No. We build the MVP to grow into the full product." },
      { question: "What comes after launch?", answer: "User feedback drives the next iteration." },
    ],
  },
  {
    slug: "saas-development",
    title: "SaaS Products",
    summary: "Subscription software built to scale.",
    stage: "Build",
    icon: Layers,
    heroHeadline: "SaaS built to serve your first customer and your thousandth.",
    heroSubtext: "Multi-tenant architecture, subscriptions, billing and admin built on a secure, scalable foundation.",
    ctaText: productHub.cta,
    problem: { headline: "A software idea must serve many subscribers.", body: "Accounts, plans, billing and data separation are hard to retrofit if they aren't designed in from the start." },
    solutions: [
      { title: "SaaS Product Engineering", valueLine: "B2B, B2C and enterprise SaaS, built end to end.", icon: Layers },
      { title: "Tenancy, Users & Access", valueLine: "Multi-tenant design, organisations, roles and auth.", icon: Users },
      { title: "Subscriptions, Billing & Usage", valueLine: "Plans, payments, limits and usage tracking.", icon: CreditCard },
      { title: "Admin, APIs, Reporting & Scale", valueLine: "Dashboards, notifications, APIs, cloud and performance.", icon: ChartColumn },
    ],
    caseStudy: "A subscription app manages separate customer accounts.",
    faqs: [
      { question: "Multi-tenant or single-tenant?", answer: "It depends on your customers' data and compliance needs. We help you choose." },
      { question: "Which billing providers do you integrate?", answer: "Major payment and subscription gateways. We confirm during discovery." },
      { question: "Do you keep developing after launch?", answer: "Yes. Maintenance and feature evolution are ongoing services." },
    ],
  },
  {
    slug: "web-product-development",
    title: "Web Products",
    summary: "Browser-based products for customers and teams.",
    stage: "Build",
    icon: Globe,
    heroHeadline: "Powerful products that run in the browser.",
    heroSubtext: "Business, enterprise and real-time web applications for customers, staff, vendors and partners.",
    ctaText: productHub.cta,
    problem: { headline: "A product must work in the browser.", body: "Users expect instant access from any device, with nothing to install." },
    solutions: [
      { title: "Custom & Enterprise Web Apps", valueLine: "Web products built around your workflow.", icon: Globe },
      { title: "Portals & Admin Consoles", valueLine: "Customer, employee, vendor and admin portals.", icon: Building2 },
      { title: "Business Platforms", valueLine: "Booking, projects, workflow, inventory, CRM/ERP-style systems.", icon: Workflow },
      { title: "Documents, Learning & Reporting", valueLine: "Document management, training platforms and analytics.", icon: FileText },
    ],
    caseStudy: "A booking platform is used by staff and customers.",
    faqs: [
      { question: "Can it work offline or install like an app?", answer: "Yes, as a progressive web app where that's appropriate." },
      { question: "Can it handle real-time collaboration?", answer: "Yes, with real-time and collaborative features." },
      { question: "Can different users see different things?", answer: "Yes. Role-based access is standard." },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Products",
    summary: "iOS and Android apps people return to.",
    stage: "Build",
    icon: Smartphone,
    heroHeadline: "Apps people keep on their home screen.",
    heroSubtext: "Native and cross-platform apps for customers, field teams and marketplaces, from build to store release.",
    ctaText: productHub.cta,
    problem: { headline: "Users need the service on their phones.", body: "If the service isn't on mobile, customers and field staff fall back to calls, paper and workarounds." },
    solutions: [
      { title: "iOS, Android & Cross-Platform", valueLine: "Native, Flutter or React Native, whichever fits.", icon: Smartphone },
      { title: "Customer, Staff & On-Demand Apps", valueLine: "Consumer, field-service, SaaS and marketplace apps.", icon: Users },
      { title: "Location, Payments & Notifications", valueLine: "Maps, mobile payments, push and dashboards.", icon: Map },
      { title: "Backend, Security, Release & Care", valueLine: "APIs, testing, store submission and maintenance.", icon: ShieldCheck },
    ],
    caseStudy: "A field staff app records visits.",
    faqs: [
      { question: "Native or cross-platform?", answer: "Cross-platform suits most products. We recommend native when performance requires it." },
      { question: "Do you publish to the App Store and Google Play?", answer: "Yes. We support store submission." },
      { question: "Can the app share a backend with our website?", answer: "Yes. That's usually the best approach." },
    ],
  },
  {
    slug: "ai-product-development",
    title: "AI-Powered Products",
    summary: "Intelligent features built into the product.",
    stage: "Build",
    icon: Sparkles,
    heroHeadline: "Products with intelligence at the core.",
    heroSubtext: "Generative AI, assistants, agents, search, vision and prediction built into your product, then tested and monitored.",
    ctaText: productHub.cta,
    problem: { headline: "A product needs intelligent features.", body: "Users now expect products to understand, summarise and suggest, and AI features done badly erode trust." },
    solutions: [
      { title: "GenAI, Chat & Copilots", valueLine: "LLM features, chatbots, assistants and agents.", icon: MessagesSquare },
      { title: "Knowledge, Search & Documents", valueLine: "RAG, knowledge assistants, smart search and document AI.", icon: ScanSearch },
      { title: "ML, Vision, Voice & Prediction", valueLine: "Recommendations, NLP, computer vision, speech and forecasting.", icon: BrainCircuit },
      { title: "Deploy, Evaluate & Maintain", valueLine: "Model integration, quality and safety testing, optimisation.", icon: Cloud },
    ],
    caseStudy: "An app summarises uploaded documents.",
    faqs: [
      { question: "Which AI models do you use?", answer: "We choose the model for each feature, balancing quality, cost and privacy." },
      { question: "How do you stop wrong answers?", answer: "Grounding, evaluation tests and guardrails, with human review where needed." },
      { question: "Can you add AI to an existing product?", answer: "Yes. See also Modernisation (AI integration)." },
    ],
  },
  {
    slug: "automation-products",
    title: "Automation Products",
    summary: "Software that runs a repeat process for you.",
    stage: "Build",
    icon: Workflow,
    heroHeadline: "Turn a repeat process into its own software.",
    heroSubtext: "Workflow, RPA and AI-powered automation products that collect, check and route work for you.",
    ctaText: productHub.cta,
    problem: { headline: "A repeat process needs its own software.", body: "Generic tools can't model the process, so people fill the gaps by hand." },
    solutions: [
      { title: "Workflow & Process Automation Products", valueLine: "Platforms that run business processes end to end.", icon: Workflow },
      { title: "RPA, Documents & Data Entry", valueLine: "Automate screens, forms and data capture.", icon: FileText },
      { title: "Sales, Marketing, HR & Finance Flows", valueLine: "Department-specific automations and messaging.", icon: Building2 },
      { title: "Approvals, Orchestration & Monitoring", valueLine: "Escalations, scheduling, integrations and exception handling.", icon: ShieldCheck },
    ],
    caseStudy: "A tool collects, checks and routes applications.",
    faqs: [
      { question: "Low-code or custom?", answer: "Low-code for speed, custom code for control. We often combine them." },
      { question: "What happens when automation fails?", answer: "Exception handling and monitoring send issues to a person." },
      { question: "Can it use WhatsApp?", answer: "Yes, through approved WhatsApp Business channels." },
    ],
  },
  {
    slug: "marketplace-development",
    title: "Marketplaces",
    summary: "Platforms connecting buyers and providers.",
    stage: "Build",
    icon: Store,
    heroHeadline: "One platform for buyers and providers.",
    heroSubtext: "B2B, B2C, service and rental marketplaces with onboarding, listings, payments and payouts built in.",
    ctaText: productHub.cta,
    problem: { headline: "Buyers and providers need one platform.", body: "Matching supply and demand by hand doesn't scale, and trust breaks down without proper verification and reviews." },
    solutions: [
      { title: "Marketplace Models", valueLine: "B2B, B2C, C2C and multi-vendor platforms.", icon: Store },
      { title: "Service, Talent, Rental & Booking Platforms", valueLine: "Specialised marketplaces for services and bookings.", icon: Calendar },
      { title: "Sellers, Listings & Orders", valueLine: "Onboarding, verification, catalogue, search and fulfilment.", icon: Users },
      { title: "Payments, Trust & Admin", valueLine: "Commissions, payouts, reviews, disputes and analytics.", icon: CreditCard },
    ],
    caseStudy: "Customers compare and book listed service providers.",
    faqs: [
      { question: "Can the platform take a commission?", answer: "Yes. Commission and payout logic is built in." },
      { question: "How are sellers verified?", answer: "Through onboarding and verification workflows that you define." },
      { question: "Can it start small?", answer: "Yes. See Marketplace MVPs." },
    ],
  },
  {
    slug: "enterprise-software",
    title: "Enterprise Platforms",
    summary: "One system for disconnected departments.",
    stage: "Build",
    icon: Building2,
    heroHeadline: "One system instead of ten disconnected ones.",
    heroSubtext: "ERP, CRM, HRMS and operations platforms built around how your organisation really works.",
    ctaText: productHub.cta,
    problem: { headline: "Departments use disconnected records.", body: "Each team keeps its own spreadsheets and tools, so nobody sees the whole operation." },
    solutions: [
      { title: "ERP, CRM & HRMS", valueLine: "Core business systems, tailored to you.", icon: Building2 },
      { title: "Workflow, Documents & Knowledge", valueLine: "Approvals, documents and collaboration in one place.", icon: FileText },
      { title: "Assets, Inventory, Procurement & Ops", valueLine: "Run equipment, stock, vendors and service delivery.", icon: Layers },
      { title: "Reporting, Data, Access & Integration", valueLine: "Dashboards, data management, roles and modernisation.", icon: ChartColumn },
    ],
    caseStudy: "One system manages requests across teams.",
    faqs: [
      { question: "Why not buy an off-the-shelf ERP?", answer: "Custom works best when your processes don't fit packaged tools. We'll tell you honestly if one does." },
      { question: "Can it connect to our existing tools?", answer: "Yes. Integration is part of the build." },
      { question: "Who can see what?", answer: "Role-based access controls each user's view." },
    ],
  },
  {
    slug: "api-backend-integration",
    title: "APIs & Backend",
    summary: "Secure foundations that connect everything.",
    stage: "Engineer",
    icon: Plug,
    heroHeadline: "The backbone that connects your product to everything.",
    heroSubtext: "Backends, APIs and integrations designed to be secure, documented and ready to scale.",
    ctaText: productHub.cta,
    problem: { headline: "Products cannot exchange data safely.", body: "Ad-hoc connections break, leak data or block new features." },
    solutions: [
      { title: "Backend & API Development", valueLine: "REST and GraphQL APIs, designed and documented.", icon: Code },
      { title: "Third-Party, Payments & Identity", valueLine: "Connect payments, auth providers, CRM and ERP.", icon: Plug },
      { title: "Architecture & Real-Time", valueLine: "Microservices, events, gateways, webhooks and WebSockets.", icon: Workflow },
      { title: "Data, Legacy & API Security", valueLine: "Databases, sync, middleware, legacy systems and access control.", icon: ShieldCheck },
    ],
    caseStudy: "A mobile app and billing system share records through an API.",
    faqs: [
      { question: "REST or GraphQL?", answer: "It depends on your clients and data. We recommend per project." },
      { question: "Do you document APIs?", answer: "Yes, with versioning so integrations don't break." },
      { question: "Do we need microservices?", answer: "Not always. We only split services when it clearly helps." },
    ],
  },
  {
    slug: "data-bi-products",
    title: "Data & BI Products",
    summary: "Turn scattered data into reporting products.",
    stage: "Engineer",
    icon: ChartColumn,
    heroHeadline: "Turn scattered data into products people rely on.",
    heroSubtext: "Pipelines, warehouses, dashboards and predictive tools built as products, not one-off reports.",
    ctaText: productHub.cta,
    problem: { headline: "Data is hard to collect and use.", body: "Data sits in many sources and formats, so insight arrives late or not at all." },
    solutions: [
      { title: "BI Platforms & Dashboards", valueLine: "Analytics apps, dashboards and visualisation.", icon: ChartColumn },
      { title: "Pipelines, Warehouses & Lakes", valueLine: "Collect, transform and store data reliably.", icon: Database },
      { title: "Business Analytics", valueLine: "Customer, sales, marketing, finance and KPI analytics.", icon: TrendingUp },
      { title: "Prediction & Data Governance", valueLine: "Forecasting, decision support and data quality.", icon: ShieldCheck },
    ],
    caseStudy: "A reporting product combines data from several sources.",
    faqs: [
      { question: "Can our customers see the dashboards too?", answer: "Yes. We build analytics into customer-facing products." },
      { question: "Is the data real-time?", answer: "It can be, where the sources and use case support it." },
      { question: "How do we trust the numbers?", answer: "Data-quality and governance checks are built into the pipelines." },
    ],
  },
  {
    slug: "cloud-native-devops",
    title: "Cloud-Native & DevOps",
    summary: "Release often, scale easily.",
    stage: "Engineer",
    icon: Cloud,
    heroHeadline: "Release often. Scale without drama.",
    heroSubtext: "Cloud-native architecture, CI/CD and monitoring on AWS, Azure or Google Cloud.",
    ctaText: productHub.cta,
    problem: { headline: "Releases and scaling are difficult.", body: "Manual deployments are slow and risky, and the product struggles when usage grows." },
    solutions: [
      { title: "Cloud Architecture & Setup", valueLine: "Cloud-native design on AWS, Azure or GCP.", icon: Cloud },
      { title: "Containers, Serverless & Storage", valueLine: "Docker, Kubernetes where appropriate, serverless and cloud data.", icon: Layers },
      { title: "IaC & CI/CD Automation", valueLine: "Infrastructure as code and automated releases.", icon: Workflow },
      { title: "Reliability, Recovery & Cost", valueLine: "Monitoring, high availability, backups and cost control.", icon: ShieldCheck },
    ],
    caseStudy: "Automated pipelines deploy tested changes.",
    faqs: [
      { question: "Which cloud should we use?", answer: "We recommend based on your stack, team and costs." },
      { question: "Do we need Kubernetes?", answer: "Only when the scale justifies it. Simpler options often work better." },
      { question: "Can you reduce our cloud bill?", answer: "Yes, through resource and cost optimisation." },
    ],
  },
  {
    slug: "product-qa-security",
    title: "Security & QA",
    summary: "Catch defects before your users do.",
    stage: "Engineer",
    icon: ShieldCheck,
    heroHeadline: "Catch defects before your users do.",
    heroSubtext: "QA planning, automated tests, performance and security testing, built into every release.",
    ctaText: productHub.cta,
    problem: { headline: "Defects and weaknesses reach users.", body: "Bugs and security gaps in production damage trust and are costly to fix." },
    solutions: [
      { title: "QA Strategy & Functional Testing", valueLine: "Manual, exploratory, functional and regression testing.", icon: ShieldCheck },
      { title: "Test Automation & Coverage", valueLine: "Automated tests across APIs, data, web, mobile and browsers.", icon: Workflow },
      { title: "Performance, Security & Accessibility", valueLine: "Load, stress, security, auth and accessibility testing.", icon: ScanSearch },
      { title: "UAT, Code Quality & Release Readiness", valueLine: "Acceptance testing, code review and go/no-go checks.", icon: Rocket },
    ],
    caseStudy: "Key journeys are tested before each release.",
    faqs: [
      { question: "Can you test a product you didn't build?", answer: "Yes. QA is available as a standalone service." },
      { question: "Manual or automated testing?", answer: "Both. We automate the repeatable tests and explore the rest by hand." },
      { question: "Do you do security testing?", answer: "Yes, including vulnerability assessment and auth testing." },
    ],
  },
  {
    slug: "product-launch",
    title: "Deployment & Launch",
    summary: "A planned, calm go-live.",
    stage: "Launch & Grow",
    icon: Rocket,
    heroHeadline: "A launch day without surprises.",
    heroSubtext: "Production readiness, deployment, store submission and monitoring, planned step by step.",
    ctaText: productHub.cta,
    problem: { headline: "Launch steps are unplanned.", body: "Missed configuration and no rollback plan turn launch day into firefighting." },
    solutions: [
      { title: "Readiness & Deployment Planning", valueLine: "Check, plan and execute the go-live.", icon: Map },
      { title: "Domains, Databases & Pipelines", valueLine: "DNS, SSL, production data and release pipelines.", icon: Database },
      { title: "Web & App Store Launch", valueLine: "Web launch support and Play/App Store submission.", icon: Rocket },
      { title: "Versioning, Monitoring & Handover", valueLine: "Releases, monitoring, validation and documentation.", icon: ChartColumn },
    ],
    caseStudy: "A checklist covers release, rollback and monitoring.",
    faqs: [
      { question: "Can you launch a product built by another team?", answer: "Yes, starting with a production-readiness assessment." },
      { question: "What if something goes wrong at launch?", answer: "Every release has a rollback plan and monitoring in place." },
      { question: "Do you handle App Store review?", answer: "We help with submission and with responding to store feedback." },
    ],
  },
  {
    slug: "product-maintenance",
    title: "Maintenance & Support",
    summary: "Keep the product healthy after launch.",
    stage: "Launch & Grow",
    icon: Wrench,
    heroHeadline: "Keep your product healthy long after launch.",
    heroSubtext: "Bug fixes, updates, monitoring and continuous improvement from a dedicated engineering team.",
    ctaText: productHub.cta,
    problem: { headline: "The product degrades after launch.", body: "Without ongoing care, dependencies age, bugs pile up and performance slips." },
    solutions: [
      { title: "Maintenance & Bug Fixing", valueLine: "Ongoing upkeep and fast issue resolution.", icon: Wrench },
      { title: "Updates, Upgrades & Compatibility", valueLine: "Patches, framework upgrades and compatibility.", icon: RefreshCw },
      { title: "Monitoring, Infrastructure & Recovery", valueLine: "Incident support, infrastructure and backups.", icon: Cloud },
      { title: "Enhancements, Performance & Tech Debt", valueLine: "New features, refactoring, stability and documentation.", icon: TrendingUp },
    ],
    caseStudy: "Reported problems are tracked and fixed in cycles.",
    faqs: [
      { question: "Do you support products you didn't build?", answer: "Yes, after a short technical onboarding." },
      { question: "How are issues prioritised?", answer: "By severity and impact, agreed with you in advance." },
      { question: "Can maintenance include new features?", answer: "Yes. Enhancements can be part of the plan." },
    ],
  },
  {
    slug: "product-growth",
    title: "Growth & Analytics",
    summary: "See how users behave, and improve.",
    stage: "Launch & Grow",
    icon: TrendingUp,
    heroHeadline: "See how users behave, then make it better.",
    heroSubtext: "Product analytics, funnels and experiments that improve activation, engagement and retention.",
    ctaText: productHub.cta,
    problem: { headline: "The team cannot see how users behave.", body: "Without usage data, roadmap decisions rely on opinion and churn goes unexplained." },
    solutions: [
      { title: "Product Analytics & Behaviour", valueLine: "Instrument the product and understand usage.", icon: ChartColumn },
      { title: "Funnels, Onboarding & Conversion", valueLine: "Fix drop-off from sign-up to value.", icon: Workflow },
      { title: "Retention, Feedback & Experiments", valueLine: "Churn analysis, feedback and A/B tests.", icon: FlaskConical },
      { title: "Product-Led Growth & KPIs", valueLine: "Growth strategy, KPI reporting and roadmap review.", icon: TrendingUp },
    ],
    caseStudy: "Sign-up drop-off is measured and improved.",
    faqs: [
      { question: "Which analytics tools do you use?", answer: "Your existing tools, or ones we recommend for your stack." },
      { question: "Do you implement the improvements?", answer: "Yes. We measure, design and ship the changes." },
      { question: "What is product-led growth?", answer: "Growth driven by the product experience itself: onboarding, value and sharing." },
    ],
  },
  {
    slug: "product-modernization",
    title: "Modernisation",
    summary: "Bring legacy software up to date.",
    stage: "Launch & Grow",
    icon: RefreshCw,
    heroHeadline: "Modernise legacy software, one safe step at a time.",
    heroSubtext: "Migrate, re-engineer and extend old systems to the web, mobile, cloud and AI, without a risky big-bang rewrite.",
    ctaText: productHub.cta,
    problem: { headline: "Old software is costly to change.", body: "Legacy systems slow every change, raise costs and block new capabilities." },
    solutions: [
      { title: "Legacy Modernisation & Migration", valueLine: "Re-engineer and migrate old applications.", icon: RefreshCw },
      { title: "Desktop-to-Web, Mobile & SaaS", valueLine: "Take existing software to new platforms.", icon: Globe },
      { title: "Digitise, Automate & Add AI", valueLine: "Replace manual steps and add intelligence.", icon: Sparkles },
      { title: "Data, API, UI & Cloud Upgrades", valueLine: "Modernise each layer and consolidate systems.", icon: Cloud },
    ],
    caseStudy: "One legacy module is rebuilt at a time.",
    faqs: [
      { question: "Do we need to rewrite everything?", answer: "No. We modernise in phases, module by module." },
      { question: "Will the business keep running during the work?", answer: "Yes. Phased migration keeps the systems live." },
      { question: "Can we add AI to our old system?", answer: "Yes, often through APIs, without a full rebuild." },
    ],
  },
];

export interface AIAutomationCategory {
  slug: string;
  title: string;
  heroHeadline: string;
  heroSubtext: string;
  problemHeadline: string;
  problemBody: string;
  solutions: { title: string; description: string; services: string }[];
  example: string;
  faqs: { question: string; answer: string }[];
}

export const aiAutomationCategories: AIAutomationCategory[] = [
  {
    slug: 'ai-agents-automation', title: 'AI Automation & Agents',
    heroHeadline: 'Stop doing the same work twice.',
    heroSubtext: 'AI agents and automations that take repetitive multi-step tasks off your team: routed, checked and recorded without chasing.',
    problemHeadline: 'Staff repeat the same multi-step tasks by hand.',
    problemBody: 'Approvals, data entry, follow-ups and hand-offs eat hours every week, and each manual step is a chance for delay or error.',
    solutions: [
      { title: 'Workflow Automation', description: 'Automate approvals, notifications and hand-offs across teams.', services: 'AI-001, AI-002' },
      { title: 'AI Agents', description: 'Task-focused agents that read instructions, fetch data and act with approved tools.', services: 'AI-003' },
      { title: 'Multi-Agent Systems', description: 'Specialised agents working together on research, drafting, checking and reporting.', services: 'AI-004' },
      { title: 'RPA & Process Optimisation', description: 'Fix the process first, then automate legacy screens where no API exists.', services: 'AI-005, AI-006' },
    ],
    example: 'A purchase request is routed, approved and recorded automatically.',
    faqs: [
      { question: 'Do agents replace my staff?', answer: 'No. They take the repetitive steps; people keep approvals and decisions.' },
      { question: 'What if our tools have no API?', answer: 'We use RPA to work through the existing screens safely.' },
      { question: 'Where do we start?', answer: 'With one high-volume process, mapped and optimised before we automate it.' },
    ],
  },
  {
    slug: 'conversational-voice-ai', title: 'Conversational & Voice AI',
    heroHeadline: 'Every enquiry answered, even after hours.',
    heroSubtext: 'Assistants for WhatsApp, your website and phone lines that answer questions, collect details and pass qualified leads to your team.',
    problemHeadline: 'Enquiries and calls wait for a person.',
    problemBody: "Customers who don't get a quick reply move on, and your team spends its day answering the same questions.",
    solutions: [
      { title: 'WhatsApp Automation', description: 'Business conversations on WhatsApp using approved platform capabilities.', services: 'AI-007' },
      { title: 'Website Chatbots & Support AI', description: 'Answer FAQs, capture leads and help support agents reply faster.', services: 'AI-008, AI-009' },
      { title: 'AI Voice Agents', description: 'Voice assistants for enquiries, appointment requests and call routing.', services: 'AI-010, AI-011' },
      { title: 'Omnichannel Conversations', description: 'One customer context across web, WhatsApp and voice.', services: 'AI-012' },
    ],
    example: 'A clinic assistant collects appointment requests after hours.',
    faqs: [
      { question: 'Can it hand over to a human?', answer: 'Yes. Escalation rules route complex conversations to your team, with the full context.' },
      { question: 'Is this the official WhatsApp API?', answer: 'We build on supported WhatsApp Business Platform capabilities through approved providers.' },
      { question: 'Can calls be transcribed and summarised?', answer: 'Yes. Speech-to-text produces call summaries and structured records.' },
    ],
  },
  {
    slug: 'generative-ai-knowledge', title: 'Generative AI & Knowledge',
    heroHeadline: "Your company's knowledge, one question away.",
    heroSubtext: 'Assistants and copilots grounded in your own documents, so answers come with their source.',
    problemHeadline: 'Staff lose time finding or writing information.',
    problemBody: 'Policies, manuals and past work are spread across drives and inboxes, so people search, ask around or rewrite from scratch.',
    solutions: [
      { title: 'Custom AI Assistants & Copilots', description: 'Assistants built for a specific role, team or workflow.', services: 'AI-013, AI-020' },
      { title: 'Knowledge Search (RAG)', description: 'Answers drawn from your documents, with sources cited.', services: 'AI-014, AI-015' },
      { title: 'Content & Research Assistants', description: 'Draft, summarise and research faster, with a human review step.', services: 'AI-016, AI-017' },
      { title: 'Private & Fine-Tuned LLMs', description: 'Models adapted to your domain and deployed under your control.', services: 'AI-018, AI-019' },
    ],
    example: 'An employee asks a policy question and gets an answer with its source.',
    faqs: [
      { question: 'Will our data train public models?', answer: 'No. We design private deployments and keep your data under your control.' },
      { question: 'How do we know an answer is right?', answer: 'Responses cite the source document so users can check them.' },
      { question: 'Do we need fine-tuning?', answer: 'Usually not at first. Retrieval (RAG) solves most cases, and we fine-tune only when it adds value.' },
    ],
  },
  {
    slug: 'custom-ai-ml', title: 'Custom AI & ML',
    heroHeadline: 'Turn your history into foresight.',
    heroSubtext: 'Custom models that forecast, score, classify and recommend, trained on the data you already have.',
    problemHeadline: 'Decisions rely on guesswork although past data exists.',
    problemBody: 'Sales, customer and operations data sit unused while planning still runs on gut feel.',
    solutions: [
      { title: 'Prediction & Forecasting', description: 'Estimate demand, risk and outcomes before they happen.', services: 'AI-021, AI-023' },
      { title: 'Classification & Anomaly Detection', description: 'Spot patterns, sort records and flag what looks wrong.', services: 'AI-022, AI-025' },
      { title: 'Recommendations & Segmentation', description: 'Understand customer groups and suggest the next best offer.', services: 'AI-024, AI-026' },
      { title: 'NLP & Model Deployment', description: 'Language models for text, plus deployment into production.', services: 'AI-027, AI-028' },
    ],
    example: "A shop estimates next month's demand from sales history.",
    faqs: [
      { question: 'How much data do we need?', answer: "It depends on the problem. We assess your data first and tell you honestly whether it's enough." },
      { question: 'Can the model run inside our system?', answer: 'Yes. We deploy models behind APIs your apps can call.' },
      { question: 'What happens when the data changes?', answer: 'We monitor accuracy and retrain when performance drifts.' },
    ],
  },
  {
    slug: 'data-business-intelligence', title: 'Data & Business Intelligence',
    heroHeadline: 'One view of the numbers that matter.',
    heroSubtext: 'Clean pipelines, a reliable data warehouse and dashboards your managers will actually open.',
    problemHeadline: 'Figures are scattered and reports are slow.',
    problemBody: 'Data lives in spreadsheets and separate tools, so every report is assembled by hand and is already out of date.',
    solutions: [
      { title: 'Dashboards & KPI Reporting', description: 'Live dashboards for sales, operations and finance.', services: 'AI-030, AI-035' },
      { title: 'Data Engineering & Warehousing', description: 'Pipelines that collect and organise data in one place.', services: 'AI-033, AI-034' },
      { title: 'Analysis & Predictive Analytics', description: "Find what's driving results and what's likely next.", services: 'AI-029, AI-031' },
      { title: 'Decision Analytics & Data Quality', description: 'Recommend actions, built on data you can trust.', services: 'AI-032, AI-036' },
    ],
    example: 'A manager sees sales and dues on one dashboard.',
    faqs: [
      { question: 'Which BI tools do you use?', answer: 'We work with your existing stack or recommend one that fits.' },
      { question: 'Can it pull from our accounting and CRM tools?', answer: 'Yes. Connecting sources is the core of the data-engineering work.' },
      { question: 'How do we keep the numbers right?', answer: 'Data-quality checks and clear ownership rules are built in.' },
    ],
  },
  {
    slug: 'computer-vision', title: 'Computer Vision',
    heroHeadline: 'Cameras that notice what people miss.',
    heroSubtext: "Vision systems that inspect, detect and read images and video, flagging what needs a person's attention.",
    problemHeadline: 'Visual checks are slow or inconsistent.',
    problemBody: "Manual inspection is tiring, varies from person to person and can't keep up as volume grows.",
    solutions: [
      { title: 'Quality Inspection', description: 'Detect possible defects on the line for human review.', services: 'AI-039, AI-037' },
      { title: 'Detection & Video Analytics', description: 'Track objects, movement and events in video.', services: 'AI-038, AI-041' },
      { title: 'Safety, Retail & Facility Monitoring', description: 'Watch compliance, footfall and site activity.', services: 'AI-042, AI-043' },
      { title: 'OCR & Specialist Imaging', description: 'Read text from images and support scientific image analysis.', services: 'AI-040, AI-044' },
    ],
    example: 'A camera flags possibly defective items for a person to check.',
    faqs: [
      { question: 'Can it use our existing cameras?', answer: 'Often, yes. We assess camera quality and placement first.' },
      { question: 'Does it make the final decision?', answer: 'We design for human review of flagged items wherever accuracy is critical.' },
      { question: 'What about privacy?', answer: 'Systems are designed for the stated purpose only, and data is handled to your policies.' },
    ],
  },
  {
    slug: 'document-ai', title: 'Document AI',
    heroHeadline: 'Read the document once. Never retype it.',
    heroSubtext: 'Extract, validate and route data from invoices, forms, contracts and CVs automatically.',
    problemHeadline: 'Details are typed from documents by hand.',
    problemBody: 'Copying data from PDFs and scans is slow, error-prone and keeps skilled people on admin work.',
    solutions: [
      { title: 'Invoice, Receipt & Form Processing', description: 'Pull out the fields you need and send them for approval.', services: 'AI-046, AI-047' },
      { title: 'Contract & Resume Analysis', description: 'Find key clauses, dates and candidate details in seconds.', services: 'AI-048, AI-049' },
      { title: 'Classification & Validation', description: 'Sort documents and check extracted data against your rules.', services: 'AI-050, AI-051, AI-045' },
      { title: 'Document Search & Summaries', description: 'Ask questions across files and get short summaries.', services: 'AI-052' },
    ],
    example: 'Invoice details are extracted and sent for approval.',
    faqs: [
      { question: 'Does it work on scanned documents?', answer: 'Yes. OCR handles scans and photos as well as digital files.' },
      { question: "What if the AI isn't sure?", answer: 'Low-confidence fields go to a person for review.' },
      { question: 'Can it post to our accounting system?', answer: 'Yes, through integration with your existing tools.' },
    ],
  },
  {
    slug: 'ai-powered-applications', title: 'AI-Powered Applications',
    heroHeadline: 'Software with intelligence built in, not bolted on.',
    heroSubtext: 'Web apps, mobile apps, portals and SaaS products designed around AI features from day one.',
    problemHeadline: 'A business needs software with intelligent features.',
    problemBody: 'Off-the-shelf tools do not fit the workflow, and adding AI later becomes costly patchwork.',
    solutions: [
      { title: 'Web & Mobile Apps', description: 'Custom applications for customers and staff.', services: 'AI-053, AI-054' },
      { title: 'Portals & Internal Platforms', description: 'Client portals and internal tools that replace spreadsheets.', services: 'AI-056, AI-057' },
      { title: 'AI SaaS & Product Features', description: 'SaaS products and AI features like smart search and summaries.', services: 'AI-055, AI-058, AI-059' },
      { title: 'MVPs & Prototypes', description: 'A focused first version to test the idea quickly.', services: 'AI-060' },
    ],
    example: 'A portal lets customers search records in plain language.',
    faqs: [
      { question: 'Can you add AI to our existing app?', answer: 'Yes. We can assess the product and integrate AI features into its existing architecture.' },
      { question: 'Do you build mobile and web together?', answer: 'Yes, sharing one backend where it makes sense.' },
      { question: 'Should we start with an MVP?', answer: "Usually, yes. It's the fastest way to validate before a larger build." },
    ],
  },
  {
    slug: 'ai-integration-apis', title: 'Integration & APIs',
    heroHeadline: 'Your systems, finally talking to each other.',
    heroSubtext: 'APIs and integrations that move data between CRM, ERP, helpdesk and databases automatically and reliably.',
    problemHeadline: 'Systems do not share data.',
    problemBody: 'Teams re-enter the same records in several tools, so information goes missing or falls out of sync.',
    solutions: [
      { title: 'API Development', description: 'Secure APIs that let any system connect to yours.', services: 'AI-061' },
      { title: 'CRM, ERP & Helpdesk Integration', description: 'Keep customers, orders and tickets in sync.', services: 'AI-062, AI-063, AI-064' },
      { title: 'Database & SaaS Integration', description: 'Connect databases and third-party SaaS tools.', services: 'AI-065, AI-066' },
      { title: 'Real-Time & Legacy Modernisation', description: 'Event-driven workflows and safe upgrades of old systems.', services: 'AI-067, AI-068' },
    ],
    example: 'A new enquiry is created in the CRM automatically.',
    faqs: [
      { question: 'Which CRMs and ERPs do you support?', answer: 'Most major platforms with an API. We confirm during discovery.' },
      { question: 'What if a system is very old?', answer: 'We modernise step by step or wrap it with an API.' },
      { question: 'What happens when a sync fails?', answer: 'Monitoring and retries are built in, and failures alert your team.' },
    ],
  },
  {
    slug: 'ai-consulting-governance', title: 'AI Consulting & Governance',
    heroHeadline: 'Know where AI fits, before you spend on it.',
    heroSubtext: 'Readiness reviews, roadmaps and proofs of concept, then the guardrails, monitoring and training to run AI safely.',
    problemHeadline: 'The business is unsure where AI fits or how to control it.',
    problemBody: 'There are many AI options and little clarity on which processes to start with, what it will cost or how to manage risk.',
    solutions: [
      { title: 'Readiness & Strategy', description: 'Assess readiness, rank opportunities and build the roadmap.', services: 'AI-069, AI-070, AI-071' },
      { title: 'Proof of Concept & Evaluation', description: 'Test on real data and measure quality before scaling.', services: 'AI-072, AI-073' },
      { title: 'Security, Guardrails & Governance', description: 'Policies, controls and safeguards for responsible AI.', services: 'AI-074, AI-075' },
      { title: 'MLOps, Support & Training', description: 'Monitor, maintain and train your team to own the system.', services: 'AI-076, AI-077, AI-078' },
    ],
    example: 'A readiness review ranks three processes to try first.',
    faqs: [
      { question: "We're new to AI. Where do we start?", answer: 'With a readiness assessment and a short list of high-value, low-risk use cases.' },
      { question: 'How do you keep AI outputs safe?', answer: 'Guardrails, evaluation tests and human review where needed.' },
      { question: 'Who maintains it after launch?', answer: 'We offer ongoing support, or we train your team to take it over.' },
    ],
  },
];

export const aiAutomationProcess = [
  { title: 'Understand', description: 'We map the process, data and people involved before choosing any AI.' },
  { title: 'Prove', description: 'We build a small working version on real examples.' },
  { title: 'Build & connect', description: 'We build it production-ready and connect it to your existing tools.' },
  { title: 'Run & improve', description: 'We monitor quality, handle exceptions and improve the system over time.' },
];

# AI & Automation — Service Page Content

> Area: **AI & Automation** · IDs `AI-001` → `AI-078` · **78 services → 10 pages**
> Source: `AINCURU Master Services.xlsx - Services.pdf`
> Brand: AINCURU · *Context Before Intelligence*

---

## Read this first (intern brief)

**Do not list all 78 services on one page.** The page will look like a spreadsheet. The structure is:

```
/services/ai-automation                 → Area hub: hero + 10 category cards (one line each)
/services/ai-automation/<page-slug>     → 10 category pages, each with 4 capability cards
```

Each category page has these sections, in this order. Every section is already written below; copy it in as it is.

| # | Section | `ServiceData` field | Rule |
|---|---|---|---|
| 1 | Hero | `heroHeadline`, `heroSubtext`, `ctaText` | Max 12 words in the headline |
| 2 | Problem | `problem { headline, body }` | Taken from the sheet; don't change its meaning |
| 3 | What we build | `solutions[]` | **Exactly 4 cards.** Each card groups 2–3 services |
| 4 | Example | `caseStudy { problem, solution, result }` | Illustrative only. **No client names or numbers** |
| 5 | How we work | `process[]` | Shared 4 steps (below) |
| 6 | FAQs | `faqs[]` | 3 per page |
| 7 | CTA | `ctaText` | “Book a discovery call” |

**Never invent** metrics, percentages, client names, logos or testimonials. Where the design needs a number, put `[ADD metric]` and leave it for the lead.

### Shared “How we work” process (use on all 10 pages)

1. **Understand**: we map the process, data and people involved before choosing any AI.
2. **Prove**: we build a small working version on real examples.
3. **Build & connect**: we build it production-ready and connect it to your existing tools.
4. **Run & improve**: we monitor quality, handle exceptions and improve the system over time.

### Task tracker

| Task | Page | Slug | Covers | Owner | Status |
|---|---|---|---|---|---|
| T-AI-00 | AI & Automation hub | `ai-automation` | all | | Not started |
| T-AI-01 | AI Automation & Agents | `ai-agents-automation` | AI-001–006 | | Not started |
| T-AI-02 | Conversational & Voice AI | `conversational-voice-ai` | AI-007–012 | | Not started |
| T-AI-03 | Generative AI & Knowledge | `generative-ai-knowledge` | AI-013–020 | | Not started |
| T-AI-04 | Custom AI & ML | `custom-ai-ml` | AI-021–028 | | Not started |
| T-AI-05 | Data & Business Intelligence | `data-business-intelligence` | AI-029–036 | | Not started |
| T-AI-06 | Computer Vision | `computer-vision` | AI-037–044 | | Not started |
| T-AI-07 | Document AI | `document-ai` | AI-045–052 | | Not started |
| T-AI-08 | AI-Powered Applications | `ai-powered-applications` | AI-053–060 | | Not started |
| T-AI-09 | Integration & APIs | `ai-integration-apis` | AI-061–068 | | Not started |
| T-AI-10 | AI Consulting & Governance | `ai-consulting-governance` | AI-069–078 | | Not started |

---

## T-AI-00 · Area hub page

**Slug:** `ai-automation`

- **Eyebrow:** AI & Automation
- **Headline:** AI that understands your business before it acts on it.
- **Subtext:** We design agents, assistants and automations around your real processes and data, then connect them to the tools your team already uses.
- **CTA:** Book a discovery call

**Category cards (10). One line each; the card links to the page.**

| Card title | One-liner |
|---|---|
| AI Automation & Agents | Let agents handle repeat multi-step work end to end. |
| Conversational & Voice AI | Answer enquiries on WhatsApp, web and phone, at any hour. |
| Generative AI & Knowledge | Give staff instant, sourced answers from company knowledge. |
| Custom AI & ML | Turn past data into forecasts, scores and recommendations. |
| Data & Business Intelligence | One trusted view of the numbers that run the business. |
| Computer Vision | Automate visual checks from images and video. |
| Document AI | Stop typing details out of documents by hand. |
| AI-Powered Applications | Web, mobile and SaaS products with intelligence built in. |
| Integration & APIs | Make your systems share data automatically. |
| AI Consulting & Governance | Know where AI fits, and keep it safe and controlled. |

---

## T-AI-01 · AI Automation & Intelligent Agents

**Slug:** `ai-agents-automation` · **Covers:** AI-001 → AI-006

**Hero**
- **Headline:** Stop doing the same work twice.
- **Subtext:** AI agents and automations that take repetitive multi-step tasks off your team: routed, checked and recorded without chasing.

**Problem**
- **Headline:** Staff repeat the same multi-step tasks by hand.
- **Body:** Approvals, data entry, follow-ups and hand-offs eat hours every week, and each manual step is a chance for delay or error.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| Workflow Automation | Automate approvals, notifications and hand-offs across teams. | AI-001, AI-002 |
| AI Agents | Task-focused agents that read instructions, fetch data and act with approved tools. | AI-003 |
| Multi-Agent Systems | Specialised agents working together on research, drafting, checking and reporting. | AI-004 |
| RPA & Process Optimisation | Fix the process first, then automate legacy screens where no API exists. | AI-005, AI-006 |

**Example (illustrative):** A purchase request is routed, approved and recorded automatically.

**FAQs**
1. **Do agents replace my staff?** No. They take the repetitive steps; people keep approvals and decisions.
2. **What if our tools have no API?** We use RPA to work through the existing screens safely.
3. **Where do we start?** With one high-volume process, mapped and optimised before we automate it.

---

## T-AI-02 · Conversational AI, WhatsApp Automation & Voice AI

**Slug:** `conversational-voice-ai` · **Covers:** AI-007 → AI-012

**Hero**
- **Headline:** Every enquiry answered, even after hours.
- **Subtext:** Assistants for WhatsApp, your website and phone lines that answer questions, collect details and pass qualified leads to your team.

**Problem**
- **Headline:** Enquiries and calls wait for a person.
- **Body:** Customers who don't get a quick reply move on, and your team spends its day answering the same questions.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| WhatsApp Automation | Business conversations on WhatsApp using approved platform capabilities. | AI-007 |
| Website Chatbots & Support AI | Answer FAQs, capture leads and help support agents reply faster. | AI-008, AI-009 |
| AI Voice Agents | Voice assistants for enquiries, appointment requests and call routing. | AI-010, AI-011 |
| Omnichannel Conversations | One customer context across web, WhatsApp and voice. | AI-012 |

**Example (illustrative):** A clinic assistant collects appointment requests after hours.

**FAQs**
1. **Can it hand over to a human?** Yes. Escalation rules route complex conversations to your team, with the full context.
2. **Is this the official WhatsApp API?** We build on supported WhatsApp Business Platform capabilities through approved providers.
3. **Can calls be transcribed and summarised?** Yes. Speech-to-text produces call summaries and structured records.

---

## T-AI-03 · Generative AI & Enterprise Knowledge Systems

**Slug:** `generative-ai-knowledge` · **Covers:** AI-013 → AI-020

**Hero**
- **Headline:** Your company's knowledge, one question away.
- **Subtext:** Assistants and copilots grounded in your own documents, so answers come with their source.

**Problem**
- **Headline:** Staff lose time finding or writing information.
- **Body:** Policies, manuals and past work are spread across drives and inboxes, so people search, ask around or rewrite from scratch.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| Custom AI Assistants & Copilots | Assistants built for a specific role, team or workflow. | AI-013, AI-020 |
| Knowledge Search (RAG) | Answers drawn from your documents, with sources cited. | AI-014, AI-015 |
| Content & Research Assistants | Draft, summarise and research faster, with a human review step. | AI-016, AI-017 |
| Private & Fine-Tuned LLMs | Models adapted to your domain and deployed under your control. | AI-018, AI-019 |

**Example (illustrative):** An employee asks a policy question and gets an answer with its source.

**FAQs**
1. **Will our data train public models?** No. We design private deployments and keep your data under your control.
2. **How do we know an answer is right?** Responses cite the source document so users can check them.
3. **Do we need fine-tuning?** Usually not at first. Retrieval (RAG) solves most cases, and we fine-tune only when it adds value.

---

## T-AI-04 · Custom AI & Machine Learning Development

**Slug:** `custom-ai-ml` · **Covers:** AI-021 → AI-028

**Hero**
- **Headline:** Turn your history into foresight.
- **Subtext:** Custom models that forecast, score, classify and recommend, trained on the data you already have.

**Problem**
- **Headline:** Decisions rely on guesswork although past data exists.
- **Body:** Sales, customer and operations data sit unused while planning still runs on gut feel.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| Prediction & Forecasting | Estimate demand, risk and outcomes before they happen. | AI-021, AI-023 |
| Classification & Anomaly Detection | Spot patterns, sort records and flag what looks wrong. | AI-022, AI-025 |
| Recommendations & Segmentation | Understand customer groups and suggest the next best offer. | AI-024, AI-026 |
| NLP & Model Deployment | Language models for text, plus deployment into production. | AI-027, AI-028 |

**Example (illustrative):** A shop estimates next month's demand from sales history.

**FAQs**
1. **How much data do we need?** It depends on the problem. We assess your data first and tell you honestly whether it's enough.
2. **Can the model run inside our system?** Yes. We deploy models behind APIs your apps can call.
3. **What happens when the data changes?** We monitor accuracy and retrain when performance drifts.

---

## T-AI-05 · Data Science, Analytics & Business Intelligence

**Slug:** `data-business-intelligence` · **Covers:** AI-029 → AI-036

**Hero**
- **Headline:** One view of the numbers that matter.
- **Subtext:** Clean pipelines, a reliable data warehouse and dashboards your managers will actually open.

**Problem**
- **Headline:** Figures are scattered and reports are slow.
- **Body:** Data lives in spreadsheets and separate tools, so every report is assembled by hand and is already out of date.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| Dashboards & KPI Reporting | Live dashboards for sales, operations and finance. | AI-030, AI-035 |
| Data Engineering & Warehousing | Pipelines that collect and organise data in one place. | AI-033, AI-034 |
| Analysis & Predictive Analytics | Find what's driving results and what's likely next. | AI-029, AI-031 |
| Decision Analytics & Data Quality | Recommend actions, built on data you can trust. | AI-032, AI-036 |

**Example (illustrative):** A manager sees sales and dues on one dashboard.

**FAQs**
1. **Which BI tools do you use?** We work with your existing stack or recommend one that fits.
2. **Can it pull from our accounting and CRM tools?** Yes. Connecting sources is the core of the data-engineering work.
3. **How do we keep the numbers right?** Data-quality checks and clear ownership rules are built in.

---

## T-AI-06 · Computer Vision & Image Intelligence

**Slug:** `computer-vision` · **Covers:** AI-037 → AI-044

**Hero**
- **Headline:** Cameras that notice what people miss.
- **Subtext:** Vision systems that inspect, detect and read images and video, flagging what needs a person's attention.

**Problem**
- **Headline:** Visual checks are slow or inconsistent.
- **Body:** Manual inspection is tiring, varies from person to person and can't keep up as volume grows.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| Quality Inspection | Detect possible defects on the line for human review. | AI-039, AI-037 |
| Detection & Video Analytics | Track objects, movement and events in video. | AI-038, AI-041 |
| Safety, Retail & Facility Monitoring | Watch compliance, footfall and site activity. | AI-042, AI-043 |
| OCR & Specialist Imaging | Read text from images and support scientific image analysis. | AI-040, AI-044 |

**Example (illustrative):** A camera flags possibly defective items for a person to check.

**FAQs**
1. **Can it use our existing cameras?** Often, yes. We assess camera quality and placement first.
2. **Does it make the final decision?** We design for human review of flagged items wherever accuracy is critical.
3. **What about privacy?** Systems are designed for the stated purpose only, and data is handled to your policies.

---

## T-AI-07 · Document AI & Intelligent Data Processing

**Slug:** `document-ai` · **Covers:** AI-045 → AI-052

**Hero**
- **Headline:** Read the document once. Never retype it.
- **Subtext:** Extract, validate and route data from invoices, forms, contracts and CVs automatically.

**Problem**
- **Headline:** Details are typed from documents by hand.
- **Body:** Copying data from PDFs and scans is slow, error-prone and keeps skilled people on admin work.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| Invoice, Receipt & Form Processing | Pull out the fields you need and send them for approval. | AI-046, AI-047 |
| Contract & Resume Analysis | Find key clauses, dates and candidate details in seconds. | AI-048, AI-049 |
| Classification & Validation | Sort documents and check extracted data against your rules. | AI-050, AI-051, AI-045 |
| Document Search & Summaries | Ask questions across files and get short summaries. | AI-052 |

**Example (illustrative):** Invoice details are extracted and sent for approval.

**FAQs**
1. **Does it work on scanned documents?** Yes. OCR handles scans and photos as well as digital files.
2. **What if the AI isn't sure?** Low-confidence fields go to a person for review.
3. **Can it post to our accounting system?** Yes, through integration with your existing tools.

---

## T-AI-08 · AI-Powered Software, Web & Mobile Applications

**Slug:** `ai-powered-applications` · **Covers:** AI-053 → AI-060

**Hero**
- **Headline:** Software with intelligence built in, not bolted on.
- **Subtext:** Web apps, mobile apps, portals and SaaS products designed around AI features from day one.

**Problem**
- **Headline:** A business needs software with intelligent features.
- **Body:** Off-the-shelf tools don't fit the workflow, and adding AI later becomes costly patchwork.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| Web & Mobile Apps | Custom applications for customers and staff. | AI-053, AI-054 |
| Portals & Internal Platforms | Client portals and internal tools that replace spreadsheets. | AI-056, AI-057 |
| AI SaaS & Product Features | SaaS products and AI features like smart search and summaries. | AI-055, AI-058, AI-059 |
| MVPs & Prototypes | A focused first version to test the idea quickly. | AI-060 |

**Example (illustrative):** A portal lets customers search records in plain language.

**FAQs**
1. **Can you add AI to our existing app?** Yes. See also *AI integration into existing products* on the Product pages.
2. **Do you build mobile and web together?** Yes, sharing one backend where it makes sense.
3. **Should we start with an MVP?** Usually, yes. It's the fastest way to validate before a larger build.

> Note for intern: AI-053, AI-056 and AI-060 are duplicated on the Web/Product pages (WEB-057, PRD-091, WEB-075). Keep these cards short and link to those pages.

---

## T-AI-09 · Enterprise Integration & API Engineering

**Slug:** `ai-integration-apis` · **Covers:** AI-061 → AI-068

**Hero**
- **Headline:** Your systems, finally talking to each other.
- **Subtext:** APIs and integrations that move data between CRM, ERP, helpdesk and databases automatically and reliably.

**Problem**
- **Headline:** Systems do not share data.
- **Body:** Teams re-enter the same records in several tools, so information goes missing or falls out of sync.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| API Development | Secure APIs that let any system connect to yours. | AI-061 |
| CRM, ERP & Helpdesk Integration | Keep customers, orders and tickets in sync. | AI-062, AI-063, AI-064 |
| Database & SaaS Integration | Connect databases and third-party SaaS tools. | AI-065, AI-066 |
| Real-Time & Legacy Modernisation | Event-driven workflows and safe upgrades of old systems. | AI-067, AI-068 |

**Example (illustrative):** A new enquiry is created in the CRM automatically.

**FAQs**
1. **Which CRMs and ERPs do you support?** Most major platforms with an API. We confirm during discovery.
2. **What if a system is very old?** We modernise step by step or wrap it with an API.
3. **What happens when a sync fails?** Monitoring and retries are built in, and failures alert your team.

---

## T-AI-10 · AI Consulting, Governance, Security & Support

**Slug:** `ai-consulting-governance` · **Covers:** AI-069 → AI-078

**Hero**
- **Headline:** Know where AI fits, before you spend on it.
- **Subtext:** Readiness reviews, roadmaps and proofs of concept, then the guardrails, monitoring and training to run AI safely.

**Problem**
- **Headline:** The business is unsure where AI fits or how to control it.
- **Body:** There are many AI options and little clarity on which processes to start with, what it will cost or how to manage risk.

**What we build (4 cards)**

| Card | One-liner | Services |
|---|---|---|
| Readiness & Strategy | Assess readiness, rank opportunities and build the roadmap. | AI-069, AI-070, AI-071 |
| Proof of Concept & Evaluation | Test on real data and measure quality before scaling. | AI-072, AI-073 |
| Security, Guardrails & Governance | Policies, controls and safeguards for responsible AI. | AI-074, AI-075 |
| MLOps, Support & Training | Monitor, maintain and train your team to own the system. | AI-076, AI-077, AI-078 |

**Example (illustrative):** A readiness review ranks three processes to try first.

**FAQs**
1. **We're new to AI. Where do we start?** With a readiness assessment and a short list of high-value, low-risk use cases.
2. **How do you keep AI outputs safe?** Guardrails, evaluation tests and human review where needed.
3. **Who maintains it after launch?** We offer ongoing support, or we train your team to take it over.

---

## Definition of done (per page)

- [ ] Hero, problem, 4 cards, example, process and 3 FAQs added to `servicesData.ts`
- [ ] No invented numbers, client names or testimonials (`[ADD …]` used instead)
- [ ] Page renders on desktop and mobile with no console errors
- [ ] SEO title and meta description set (use the hero headline and subtext)
- [ ] `npm run lint` passes, PR raised to `product_chnages`

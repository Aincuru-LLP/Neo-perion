# Product Development — Service Page Content

> Area: **Product Development** · IDs `PRD-001` → `PRD-328` · **328 services → 19 pages**
> Source: `AINCURU Master Services.xlsx - Services.pdf`
> Brand: AINCURU · *Context Before Intelligence*

---

## Read this first (intern brief)

**Do not list all 328 services.** Each page shows **4 capability cards** that group the services. The service IDs next to each card are for traceability only. **Do not show them on the website.**

```
/services/product-development                  → Area hub: hero + 19 category cards in 4 stages
/services/product-development/<page-slug>      → 19 category pages, each with 4 capability cards
```

| # | Section | `ServiceData` field | Rule |
|---|---|---|---|
| 1 | Hero | `heroHeadline`, `heroSubtext`, `ctaText` | Max 12 words in the headline |
| 2 | Problem | `problem { headline, body }` | Taken from the sheet |
| 3 | What we build | `solutions[]` | **Exactly 4 cards** |
| 4 | Example | `caseStudy` | Illustrative only. **No client names or numbers** |
| 5 | How we work | `process[]` | Shared 4 steps (below) |
| 6 | FAQs | `faqs[]` | 3 per page |
| 7 | CTA | `ctaText` | “Talk about your product” |

**Never invent** metrics, client names or testimonials. Use `[ADD metric]` where the design needs a number.

### Shared “How we work” process (use on all 19 pages)

1. **Discover**: problem, users and scope made clear before we build.
2. **Design & prototype**: flows and screens validated with real users.
3. **Build & release**: tested increments delivered through automated pipelines.
4. **Grow & maintain**: measure usage, fix issues and evolve the product.

### Task tracker

| Task | Stage | Page | Slug | Covers | Owner | Status |
|---|---|---|---|---|---|---|
| T-PRD-00 | — | Product Development hub | `product-development` | all | | Not started |
| T-PRD-01 | Shape | Product Strategy & Discovery | `product-strategy` | 001–017 | | Not started |
| T-PRD-02 | Shape | Requirements & Documentation | `product-requirements` | 018–034 | | Not started |
| T-PRD-03 | Shape | Product UI/UX Design | `product-ui-ux` | 035–055 | | Not started |
| T-PRD-04 | Shape | MVP & Prototypes | `mvp-development` | 056–070 | | Not started |
| T-PRD-05 | Build | SaaS Products | `saas-development` | 071–087 | | Not started |
| T-PRD-06 | Build | Web Products | `web-product-development` | 088–105 | | Not started |
| T-PRD-07 | Build | Mobile Products | `mobile-app-development` | 106–124 | | Not started |
| T-PRD-08 | Build | AI-Powered Products | `ai-product-development` | 125–146 | | Not started |
| T-PRD-09 | Build | Automation Products | `automation-products` | 147–164 | | Not started |
| T-PRD-10 | Build | Marketplaces | `marketplace-development` | 165–183 | | Not started |
| T-PRD-11 | Build | Enterprise Platforms | `enterprise-software` | 184–200 | | Not started |
| T-PRD-12 | Engineer | APIs & Backend | `api-backend-integration` | 201–218 | | Not started |
| T-PRD-13 | Engineer | Data & BI Products | `data-bi-products` | 219–235 | | Not started |
| T-PRD-14 | Engineer | Cloud-Native & DevOps | `cloud-native-devops` | 236–252 | | Not started |
| T-PRD-15 | Engineer | Security & QA | `product-qa-security` | 253–269 | | Not started |
| T-PRD-16 | Launch & Grow | Deployment & Launch | `product-launch` | 270–283 | | Not started |
| T-PRD-17 | Launch & Grow | Maintenance & Support | `product-maintenance` | 284–298 | | Not started |
| T-PRD-18 | Launch & Grow | Growth & Analytics | `product-growth` | 299–312 | | Not started |
| T-PRD-19 | Launch & Grow | Modernisation | `product-modernization` | 313–328 | | Not started |

> **Overlap note:** many Product services repeat Web or AI ones (e.g. PRD-038 = WEB-004, PRD-071 = WEB-058). That's fine. The Product pages speak to **founders and product owners**, and the Web pages speak to **marketing and business owners**. Keep the wording different; don't copy and paste.

---

## T-PRD-00 · Area hub page

**Slug:** `product-development`

- **Eyebrow:** Product Development
- **Headline:** From idea to a product people use, and keep using.
- **Subtext:** Strategy, design, engineering, launch and growth from one team that thinks about your product the way you do.
- **CTA:** Talk about your product

Show the 19 cards in **4 stage rows** (a timeline-style layout works well):

| Stage | Card title | One-liner |
|---|---|---|
| **1 · Shape** | Product Strategy & Discovery | Validate the idea before you invest in it. |
| | Requirements & Documentation | One shared understanding of scope. |
| | Product UI/UX Design | Products that feel obvious to use. |
| | MVP & Prototypes | Test the core idea with a small first version. |
| **2 · Build** | SaaS Products | Subscription software built to scale. |
| | Web Products | Browser-based products for customers and teams. |
| | Mobile Products | iOS and Android apps people return to. |
| | AI-Powered Products | Intelligent features built into the product. |
| | Automation Products | Software that runs a repeat process for you. |
| | Marketplaces | Platforms connecting buyers and providers. |
| | Enterprise Platforms | One system for disconnected departments. |
| **3 · Engineer** | APIs & Backend | Secure foundations that connect everything. |
| | Data & BI Products | Turn scattered data into reporting products. |
| | Cloud-Native & DevOps | Release often, scale easily. |
| | Security & QA | Catch defects before your users do. |
| **4 · Launch & Grow** | Deployment & Launch | A planned, calm go-live. |
| | Maintenance & Support | Keep the product healthy after launch. |
| | Growth & Analytics | See how users behave, and improve. |
| | Modernisation | Bring legacy software up to date. |

---

## T-PRD-01 · Product Strategy, Discovery & Consulting

**Slug:** `product-strategy` · **Covers:** PRD-001 → PRD-017

**Hero**
- **Headline:** Validate the idea before you build it.
- **Subtext:** Research, positioning and a roadmap that shrink a big idea into a focused first release.

**Problem**
- **Headline:** An idea is unclear or untested.
- **Body:** Building on assumptions risks months of work on features nobody needs.

| Card | One-liner | Services |
|---|---|---|
| Idea Evaluation & Discovery Workshops | Pressure-test the idea and the problem it solves. | 001, 002, 003, 007 |
| Market, User & Competitor Research | Know your users, personas and alternatives. | 004, 005, 006, 010 |
| Positioning & Business Model | Vision, differentiation and how the product makes money. | 008, 009, 013 |
| Feasibility, Roadmap & Launch Plan | Technical feasibility, priorities, risks and go-to-market. | 011, 012, 014, 015, 016, 017 |

**Example (illustrative):** Interviews and a roadmap narrow the first release.

**FAQs**
1. **I only have an idea. Is that enough?** Yes. Discovery is designed for exactly that stage.
2. **What do I get at the end?** Research findings, a prioritised feature list and a roadmap.
3. **Do you assess technical feasibility?** Yes, alongside market and business feasibility.

---

## T-PRD-02 · Product Requirements & Documentation

**Slug:** `product-requirements` · **Covers:** PRD-018 → PRD-034

**Hero**
- **Headline:** Everyone building the same product.
- **Subtext:** PRDs, specifications and user stories that align business, design and engineering before development starts.

**Problem**
- **Headline:** Teams understand the scope differently.
- **Body:** Unclear requirements lead to rework, missed features and arguments at delivery.

| Card | One-liner | Services |
|---|---|---|
| PRD, BRD & SRS | The core documents that define the product. | 018, 019, 020, 021 |
| Scope, Features & MVP Definition | Clear boundaries and a defined first release. | 022, 023, 029 |
| User Stories, Journeys & Rules | Stories, use cases, flows and acceptance criteria. | 024, 025, 026, 027, 033 |
| Technical, API & Data Specs | Architecture, integration and data definitions. | 028, 030, 031, 032, 034 |

**Example (illustrative):** User stories and acceptance criteria are agreed.

**FAQs**
1. **Can you document an existing product?** Yes. Handover and technical documentation is included.
2. **Do developers actually use these documents?** We write them for the build team, with testable acceptance criteria.
3. **Is this only for big projects?** No. Even an MVP benefits from a short, clear PRD.

---

## T-PRD-03 · Product UI/UX Design & Experience Engineering

**Slug:** `product-ui-ux` · **Covers:** PRD-035 → PRD-055

**Hero**
- **Headline:** Products that feel obvious to use.
- **Subtext:** Research-led UX and UI for web, mobile, SaaS and enterprise products, tested before it's built.

**Problem**
- **Headline:** Users may find the product confusing.
- **Body:** A confusing product loses users at sign-up and creates support tickets, however strong the features are.

| Card | One-liner | Services |
|---|---|---|
| UX Research & Strategy | Understand users, structure and journeys. | 035, 036, 038, 039, 040 |
| Wireframes & Prototypes | From low-fi screens to clickable prototypes. | 041, 042, 043 |
| Web, Mobile, SaaS & Dashboard UI | Interfaces designed for each product type. | 037, 044, 045, 046, 047, 048 |
| Design Systems, Testing & Handoff | Components, tokens, accessibility, usability tests and specs. | 049, 050, 051, 052, 053, 054, 055 |

**Example (illustrative):** A clickable prototype is tested before coding.

**FAQs**
1. **Can you audit our existing product?** Yes. A UX audit finds the friction points and the fixes.
2. **Do you test with real users?** Yes. Usability testing is part of validation.
3. **What do developers receive?** Design specs, components and tokens ready for build.

---

## T-PRD-04 · MVP, Proof of Concept & Prototype Development

**Slug:** `mvp-development` · **Covers:** PRD-056 → PRD-070

**Hero**
- **Headline:** Launch small. Learn fast. Then scale.
- **Subtext:** MVPs, proofs of concept and prototypes that test the core idea with real users, without building everything first.

**Problem**
- **Headline:** Building everything first risks money and time.
- **Body:** A full build before validation can spend the budget on the wrong product.

| Card | One-liner | Services |
|---|---|---|
| Startup, SaaS, Web & Mobile MVPs | A focused first version on the platform you need. | 056, 057, 058, 059 |
| AI, Marketplace, Commerce & Internal MVPs | MVPs for specialised product types. | 060, 061, 062, 063 |
| Prototypes & Proof of Concept | Clickable prototypes and technical feasibility checks. | 064, 065, 066 |
| Validate, Launch & Iterate | Core features, user testing, launch and the next version. | 067, 068, 069, 070 |

**Example (illustrative):** A small first version tests one main workflow.

**FAQs**
1. **What's the difference between a PoC, a prototype and an MVP?** A PoC proves it can work. A prototype shows how it works. An MVP is the first product real users can use.
2. **Will the MVP code be thrown away?** No. We build the MVP to grow into the full product.
3. **What comes after launch?** User feedback drives the next iteration.

---

## T-PRD-05 · SaaS Product Development

**Slug:** `saas-development` · **Covers:** PRD-071 → PRD-087

**Hero**
- **Headline:** SaaS built to serve your first customer and your thousandth.
- **Subtext:** Multi-tenant architecture, subscriptions, billing and admin built on a secure, scalable foundation.

**Problem**
- **Headline:** A software idea must serve many subscribers.
- **Body:** Accounts, plans, billing and data separation are hard to retrofit if they aren't designed in from the start.

| Card | One-liner | Services |
|---|---|---|
| SaaS Product Engineering | B2B, B2C and enterprise SaaS, built end to end. | 071, 072, 073, 087 |
| Tenancy, Users & Access | Multi-tenant design, organisations, roles and auth. | 074, 075, 076, 084 |
| Subscriptions, Billing & Usage | Plans, payments, limits and usage tracking. | 077, 078, 080 |
| Admin, APIs, Reporting & Scale | Dashboards, notifications, APIs, cloud and performance. | 079, 081, 082, 083, 085, 086 |

**Example (illustrative):** A subscription app manages separate customer accounts.

**FAQs**
1. **Multi-tenant or single-tenant?** It depends on your customers' data and compliance needs. We help you choose.
2. **Which billing providers do you integrate?** Major payment and subscription gateways. We confirm during discovery.
3. **Do you keep developing after launch?** Yes. Maintenance and feature evolution are ongoing services.

---

## T-PRD-06 · Web-Based Product & Application Development

**Slug:** `web-product-development` · **Covers:** PRD-088 → PRD-105

**Hero**
- **Headline:** Powerful products that run in the browser.
- **Subtext:** Business, enterprise and real-time web applications for customers, staff, vendors and partners.

**Problem**
- **Headline:** A product must work in the browser.
- **Body:** Users expect instant access from any device, with nothing to install.

| Card | One-liner | Services |
|---|---|---|
| Custom & Enterprise Web Apps | Web products built around your workflow. | 088, 089, 090, 104, 105 |
| Portals & Admin Consoles | Customer, employee, vendor and admin portals. | 091, 092, 093, 094 |
| Business Platforms | Booking, projects, workflow, inventory, CRM/ERP-style systems. | 095, 096, 097, 098, 099, 103 |
| Documents, Learning & Reporting | Document management, training platforms and analytics. | 100, 101, 102 |

**Example (illustrative):** A booking platform is used by staff and customers.

**FAQs**
1. **Can it work offline or install like an app?** Yes, as a progressive web app where that's appropriate.
2. **Can it handle real-time collaboration?** Yes, with real-time and collaborative features.
3. **Can different users see different things?** Yes. Role-based access is standard.

---

## T-PRD-07 · Mobile Product Development

**Slug:** `mobile-app-development` · **Covers:** PRD-106 → PRD-124

**Hero**
- **Headline:** Apps people keep on their home screen.
- **Subtext:** Native and cross-platform apps for customers, field teams and marketplaces, from build to store release.

**Problem**
- **Headline:** Users need the service on their phones.
- **Body:** If the service isn't on mobile, customers and field staff fall back to calls, paper and workarounds.

| Card | One-liner | Services |
|---|---|---|
| iOS, Android & Cross-Platform | Native, Flutter or React Native, whichever fits. | 106, 107, 108, 109, 110, 111 |
| Customer, Staff & On-Demand Apps | Consumer, field-service, SaaS and marketplace apps. | 112, 113, 114, 115, 116 |
| Location, Payments & Notifications | Maps, mobile payments, push and dashboards. | 117, 118, 119, 120 |
| Backend, Security, Release & Care | APIs, testing, store submission and maintenance. | 121, 122, 123, 124 |

**Example (illustrative):** A field staff app records visits.

**FAQs**
1. **Native or cross-platform?** Cross-platform suits most products. We recommend native when performance requires it.
2. **Do you publish to the App Store and Google Play?** Yes. We support store submission.
3. **Can the app share a backend with our website?** Yes. That's usually the best approach.

---

## T-PRD-08 · AI-Powered Product Development

**Slug:** `ai-product-development` · **Covers:** PRD-125 → PRD-146

**Hero**
- **Headline:** Products with intelligence at the core.
- **Subtext:** Generative AI, assistants, agents, search, vision and prediction built into your product, then tested and monitored.

**Problem**
- **Headline:** A product needs intelligent features.
- **Body:** Users now expect products to understand, summarise and suggest, and AI features done badly erode trust.

| Card | One-liner | Services |
|---|---|---|
| GenAI, Chat & Copilots | LLM features, chatbots, assistants and agents. | 125, 126, 127, 128, 129, 130 |
| Knowledge, Search & Documents | RAG, knowledge assistants, smart search and document AI. | 131, 132, 133, 134, 135, 136 |
| ML, Vision, Voice & Prediction | Recommendations, NLP, computer vision, speech and forecasting. | 137, 138, 139, 140, 141, 142, 143 |
| Deploy, Evaluate & Maintain | Model integration, quality and safety testing, optimisation. | 144, 145, 146 |

**Example (illustrative):** An app summarises uploaded documents.

**FAQs**
1. **Which AI models do you use?** We choose the model for each feature, balancing quality, cost and privacy.
2. **How do you stop wrong answers?** Grounding, evaluation tests and guardrails, with human review where needed.
3. **Can you add AI to an existing product?** Yes. See also Modernisation (AI integration).

---

## T-PRD-09 · Automation Product Development

**Slug:** `automation-products` · **Covers:** PRD-147 → PRD-164

**Hero**
- **Headline:** Turn a repeat process into its own software.
- **Subtext:** Workflow, RPA and AI-powered automation products that collect, check and route work for you.

**Problem**
- **Headline:** A repeat process needs its own software.
- **Body:** Generic tools can't model the process, so people fill the gaps by hand.

| Card | One-liner | Services |
|---|---|---|
| Workflow & Process Automation Products | Platforms that run business processes end to end. | 147, 148, 149, 151, 164 |
| RPA, Documents & Data Entry | Automate screens, forms and data capture. | 150, 152 |
| Sales, Marketing, HR & Finance Flows | Department-specific automations and messaging. | 153, 154, 155, 156, 157, 158 |
| Approvals, Orchestration & Monitoring | Escalations, scheduling, integrations and exception handling. | 159, 160, 161, 162, 163 |

**Example (illustrative):** A tool collects, checks and routes applications.

**FAQs**
1. **Low-code or custom?** Low-code for speed, custom code for control. We often combine them.
2. **What happens when automation fails?** Exception handling and monitoring send issues to a person.
3. **Can it use WhatsApp?** Yes, through approved WhatsApp Business channels.

---

## T-PRD-10 · Marketplace & Multi-Sided Platform Development

**Slug:** `marketplace-development` · **Covers:** PRD-165 → PRD-183

**Hero**
- **Headline:** One platform for buyers and providers.
- **Subtext:** B2B, B2C, service and rental marketplaces with onboarding, listings, payments and payouts built in.

**Problem**
- **Headline:** Buyers and providers need one platform.
- **Body:** Matching supply and demand by hand doesn't scale, and trust breaks down without proper verification and reviews.

| Card | One-liner | Services |
|---|---|---|
| Marketplace Models | B2B, B2C, C2C and multi-vendor platforms. | 165, 166, 167, 168, 169 |
| Service, Talent, Rental & Booking Platforms | Specialised marketplaces for services and bookings. | 170, 171, 172, 173, 174, 175 |
| Sellers, Listings & Orders | Onboarding, verification, catalogue, search and fulfilment. | 176, 177, 178, 179 |
| Payments, Trust & Admin | Commissions, payouts, reviews, disputes and analytics. | 180, 181, 182, 183 |

**Example (illustrative):** Customers compare and book listed service providers.

**FAQs**
1. **Can the platform take a commission?** Yes. Commission and payout logic is built in.
2. **How are sellers verified?** Through onboarding and verification workflows that you define.
3. **Can it start small?** Yes. See Marketplace MVPs.

---

## T-PRD-11 · Enterprise Software & Business Platforms

**Slug:** `enterprise-software` · **Covers:** PRD-184 → PRD-200

**Hero**
- **Headline:** One system instead of ten disconnected ones.
- **Subtext:** ERP, CRM, HRMS and operations platforms built around how your organisation really works.

**Problem**
- **Headline:** Departments use disconnected records.
- **Body:** Each team keeps its own spreadsheets and tools, so nobody sees the whole operation.

| Card | One-liner | Services |
|---|---|---|
| ERP, CRM & HRMS | Core business systems, tailored to you. | 184, 185, 186, 187, 188 |
| Workflow, Documents & Knowledge | Approvals, documents and collaboration in one place. | 189, 190, 191, 197 |
| Assets, Inventory, Procurement & Ops | Run equipment, stock, vendors and service delivery. | 192, 193, 194, 195 |
| Reporting, Data, Access & Integration | Dashboards, data management, roles and modernisation. | 196, 198, 199, 200 |

**Example (illustrative):** One system manages requests across teams.

**FAQs**
1. **Why not buy an off-the-shelf ERP?** Custom works best when your processes don't fit packaged tools. We'll tell you honestly if one does.
2. **Can it connect to our existing tools?** Yes. Integration is part of the build.
3. **Who can see what?** Role-based access controls each user's view.

---

## T-PRD-12 · API, Backend & Systems Integration

**Slug:** `api-backend-integration` · **Covers:** PRD-201 → PRD-218

**Hero**
- **Headline:** The backbone that connects your product to everything.
- **Subtext:** Backends, APIs and integrations designed to be secure, documented and ready to scale.

**Problem**
- **Headline:** Products cannot exchange data safely.
- **Body:** Ad-hoc connections break, leak data or block new features.

| Card | One-liner | Services |
|---|---|---|
| Backend & API Development | REST and GraphQL APIs, designed and documented. | 201, 202, 203, 204 |
| Third-Party, Payments & Identity | Connect payments, auth providers, CRM and ERP. | 205, 206, 207, 208 |
| Architecture & Real-Time | Microservices, events, gateways, webhooks and WebSockets. | 209, 210, 211, 212, 213 |
| Data, Legacy & API Security | Databases, sync, middleware, legacy systems and access control. | 214, 215, 216, 217, 218 |

**Example (illustrative):** A mobile app and billing system share records through an API.

**FAQs**
1. **REST or GraphQL?** It depends on your clients and data. We recommend per project.
2. **Do you document APIs?** Yes, with versioning so integrations don't break.
3. **Do we need microservices?** Not always. We only split services when it clearly helps.

---

## T-PRD-13 · Data Engineering, Analytics & Business Intelligence Products

**Slug:** `data-bi-products` · **Covers:** PRD-219 → PRD-235

**Hero**
- **Headline:** Turn scattered data into products people rely on.
- **Subtext:** Pipelines, warehouses, dashboards and predictive tools built as products, not one-off reports.

**Problem**
- **Headline:** Data is hard to collect and use.
- **Body:** Data sits in many sources and formats, so insight arrives late or not at all.

| Card | One-liner | Services |
|---|---|---|
| BI Platforms & Dashboards | Analytics apps, dashboards and visualisation. | 219, 220, 221, 222, 223 |
| Pipelines, Warehouses & Lakes | Collect, transform and store data reliably. | 224, 225, 226, 227, 234 |
| Business Analytics | Customer, sales, marketing, finance and KPI analytics. | 228, 229, 230, 231 |
| Prediction & Data Governance | Forecasting, decision support and data quality. | 232, 233, 235 |

**Example (illustrative):** A reporting product combines data from several sources.

**FAQs**
1. **Can our customers see the dashboards too?** Yes. We build analytics into customer-facing products.
2. **Is the data real-time?** It can be, where the sources and use case support it.
3. **How do we trust the numbers?** Data-quality and governance checks are built into the pipelines.

---

## T-PRD-14 · Cloud-Native Engineering & DevOps

**Slug:** `cloud-native-devops` · **Covers:** PRD-236 → PRD-252

**Hero**
- **Headline:** Release often. Scale without drama.
- **Subtext:** Cloud-native architecture, CI/CD and monitoring on AWS, Azure or Google Cloud.

**Problem**
- **Headline:** Releases and scaling are difficult.
- **Body:** Manual deployments are slow and risky, and the product struggles when usage grows.

| Card | One-liner | Services |
|---|---|---|
| Cloud Architecture & Setup | Cloud-native design on AWS, Azure or GCP. | 236, 237, 238, 239 |
| Containers, Serverless & Storage | Docker, Kubernetes where appropriate, serverless and cloud data. | 240, 241, 242, 243 |
| IaC & CI/CD Automation | Infrastructure as code and automated releases. | 244, 245, 246, 251 |
| Reliability, Recovery & Cost | Monitoring, high availability, backups and cost control. | 247, 248, 249, 250, 252 |

**Example (illustrative):** Automated pipelines deploy tested changes.

**FAQs**
1. **Which cloud should we use?** We recommend based on your stack, team and costs.
2. **Do we need Kubernetes?** Only when the scale justifies it. Simpler options often work better.
3. **Can you reduce our cloud bill?** Yes, through resource and cost optimisation.

---

## T-PRD-15 · Product Security, Testing & Quality Engineering

**Slug:** `product-qa-security` · **Covers:** PRD-253 → PRD-269

**Hero**
- **Headline:** Catch defects before your users do.
- **Subtext:** QA planning, automated tests, performance and security testing, built into every release.

**Problem**
- **Headline:** Defects and weaknesses reach users.
- **Body:** Bugs and security gaps in production damage trust and are costly to fix.

| Card | One-liner | Services |
|---|---|---|
| QA Strategy & Functional Testing | Manual, exploratory, functional and regression testing. | 253, 254, 256 |
| Test Automation & Coverage | Automated tests across APIs, data, web, mobile and browsers. | 255, 257, 258, 259, 260 |
| Performance, Security & Accessibility | Load, stress, security, auth and accessibility testing. | 261, 262, 263, 264, 265 |
| UAT, Code Quality & Release Readiness | Acceptance testing, code review and go/no-go checks. | 266, 267, 268, 269 |

**Example (illustrative):** Key journeys are tested before each release.

**FAQs**
1. **Can you test a product you didn't build?** Yes. QA is available as a standalone service.
2. **Manual or automated testing?** Both. We automate the repeatable tests and explore the rest by hand.
3. **Do you do security testing?** Yes, including vulnerability assessment and auth testing.

---

## T-PRD-16 · Product Deployment, Release & Launch

**Slug:** `product-launch` · **Covers:** PRD-270 → PRD-283

**Hero**
- **Headline:** A launch day without surprises.
- **Subtext:** Production readiness, deployment, store submission and monitoring, planned step by step.

**Problem**
- **Headline:** Launch steps are unplanned.
- **Body:** Missed configuration and no rollback plan turn launch day into firefighting.

| Card | One-liner | Services |
|---|---|---|
| Readiness & Deployment Planning | Check, plan and execute the go-live. | 270, 271, 272 |
| Domains, Databases & Pipelines | DNS, SSL, production data and release pipelines. | 273, 274, 275, 279 |
| Web & App Store Launch | Web launch support and Play/App Store submission. | 276, 277, 278 |
| Versioning, Monitoring & Handover | Releases, monitoring, validation and documentation. | 280, 281, 282, 283 |

**Example (illustrative):** A checklist covers release, rollback and monitoring.

**FAQs**
1. **Can you launch a product built by another team?** Yes, starting with a production-readiness assessment.
2. **What if something goes wrong at launch?** Every release has a rollback plan and monitoring in place.
3. **Do you handle App Store review?** We help with submission and with responding to store feedback.

---

## T-PRD-17 · Product Maintenance, Support & Continuous Engineering

**Slug:** `product-maintenance` · **Covers:** PRD-284 → PRD-298

**Hero**
- **Headline:** Keep your product healthy long after launch.
- **Subtext:** Bug fixes, updates, monitoring and continuous improvement from a dedicated engineering team.

**Problem**
- **Headline:** The product degrades after launch.
- **Body:** Without ongoing care, dependencies age, bugs pile up and performance slips.

| Card | One-liner | Services |
|---|---|---|
| Maintenance & Bug Fixing | Ongoing upkeep and fast issue resolution. | 284, 285, 298 |
| Updates, Upgrades & Compatibility | Patches, framework upgrades and compatibility. | 286, 287, 294, 290 |
| Monitoring, Infrastructure & Recovery | Incident support, infrastructure and backups. | 289, 291, 295 |
| Enhancements, Performance & Tech Debt | New features, refactoring, stability and documentation. | 288, 292, 293, 296, 297 |

**Example (illustrative):** Reported problems are tracked and fixed in cycles.

**FAQs**
1. **Do you support products you didn't build?** Yes, after a short technical onboarding.
2. **How are issues prioritised?** By severity and impact, agreed with you in advance.
3. **Can maintenance include new features?** Yes. Enhancements can be part of the plan.

---

## T-PRD-18 · Product Growth, Analytics & Optimization

**Slug:** `product-growth` · **Covers:** PRD-299 → PRD-312

**Hero**
- **Headline:** See how users behave, then make it better.
- **Subtext:** Product analytics, funnels and experiments that improve activation, engagement and retention.

**Problem**
- **Headline:** The team cannot see how users behave.
- **Body:** Without usage data, roadmap decisions rely on opinion and churn goes unexplained.

| Card | One-liner | Services |
|---|---|---|
| Product Analytics & Behaviour | Instrument the product and understand usage. | 299, 300, 303, 305 |
| Funnels, Onboarding & Conversion | Fix drop-off from sign-up to value. | 301, 302, 306 |
| Retention, Feedback & Experiments | Churn analysis, feedback and A/B tests. | 304, 307, 308, 309 |
| Product-Led Growth & KPIs | Growth strategy, KPI reporting and roadmap review. | 310, 311, 312 |

**Example (illustrative):** Sign-up drop-off is measured and improved.

**FAQs**
1. **Which analytics tools do you use?** Your existing tools, or ones we recommend for your stack.
2. **Do you implement the improvements?** Yes. We measure, design and ship the changes.
3. **What is product-led growth?** Growth driven by the product experience itself: onboarding, value and sharing.

---

## T-PRD-19 · Product Modernization & Digital Transformation

**Slug:** `product-modernization` · **Covers:** PRD-313 → PRD-328

**Hero**
- **Headline:** Modernise legacy software, one safe step at a time.
- **Subtext:** Migrate, re-engineer and extend old systems to the web, mobile, cloud and AI, without a risky big-bang rewrite.

**Problem**
- **Headline:** Old software is costly to change.
- **Body:** Legacy systems slow every change, raise costs and block new capabilities.

| Card | One-liner | Services |
|---|---|---|
| Legacy Modernisation & Migration | Re-engineer and migrate old applications. | 313, 314, 315, 326 |
| Desktop-to-Web, Mobile & SaaS | Take existing software to new platforms. | 316, 317, 319 |
| Digitise, Automate & Add AI | Replace manual steps and add intelligence. | 318, 320, 321 |
| Data, API, UI & Cloud Upgrades | Modernise each layer and consolidate systems. | 322, 323, 324, 325, 327, 328 |

**Example (illustrative):** One legacy module is rebuilt at a time.

**FAQs**
1. **Do we need to rewrite everything?** No. We modernise in phases, module by module.
2. **Will the business keep running during the work?** Yes. Phased migration keeps the systems live.
3. **Can we add AI to our old system?** Yes, often through APIs, without a full rebuild.

---

## Definition of done (per page)

- [ ] Hero, problem, 4 cards, example, process and 3 FAQs added to `servicesData.ts`
- [ ] Service IDs **not** shown on the live page
- [ ] No invented numbers, client names or testimonials (`[ADD …]` used instead)
- [ ] Page renders on desktop and mobile with no console errors
- [ ] SEO title and meta description set
- [ ] `npm run lint` passes, PR raised to `product_chnages`

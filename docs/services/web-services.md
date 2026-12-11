# Web Services — Service Page Content

> Area: **Web Services** · IDs `WEB-001` → `WEB-199` · **199 services → 17 pages**
> Source: `AINCURU Master Services.xlsx - Services.pdf`
> Brand: AINCURU · *Context Before Intelligence*

---

## Read this first (intern brief)

**Do not list all 199 services.** Each page shows **4 capability cards** that group the services. The full service list stays in this doc for reference only.

```
/services/web-services                  → Area hub: hero + 17 category cards (one line each)
/services/web-services/<page-slug>      → 17 category pages, each with 4 capability cards
```

| # | Section | `ServiceData` field | Rule |
|---|---|---|---|
| 1 | Hero | `heroHeadline`, `heroSubtext`, `ctaText` | Max 12 words in the headline |
| 2 | Problem | `problem { headline, body }` | Taken from the sheet |
| 3 | What we build | `solutions[]` | **Exactly 4 cards** |
| 4 | Example | `caseStudy` | Illustrative only. **No client names or numbers** |
| 5 | How we work | `process[]` | Shared 4 steps (below) |
| 6 | FAQs | `faqs[]` | 3 per page |
| 7 | CTA | `ctaText` | “Start your project” |

**Never invent** metrics, scores, client names or testimonials. Use `[ADD metric]` where the design needs a number.

### Shared “How we work” process (use on all 17 pages)

1. **Discover**: goals, audience, content and technical needs agreed up front.
2. **Design**: wireframes and UI approved before development starts.
3. **Build & test**: responsive, fast, secure and tested across devices.
4. **Launch & care**: a planned go-live, then ongoing support and improvement.

### Task tracker

| Task | Page | Slug | Covers | Owner | Status |
|---|---|---|---|---|---|
| T-WEB-00 | Web Services hub | `web-services` | all | | Not started |
| T-WEB-01 | Website Strategy & Planning | `website-strategy` | 001–009 | | Not started |
| T-WEB-02 | UI/UX Design | `website-ui-ux-design` | 010–021 | | Not started |
| T-WEB-03 | Business Websites | `business-websites` | 022–031 | | Not started |
| T-WEB-04 | E-Commerce & Marketplaces | `ecommerce-development` | 032–047 | | Not started |
| T-WEB-05 | CMS Development | `cms-development` | 048–056 | | Not started |
| T-WEB-06 | Web Apps & SaaS | `web-apps-saas` | 057–075 | | Not started |
| T-WEB-07 | AI-Powered Websites | `ai-powered-websites` | 076–087 | | Not started |
| T-WEB-08 | Integrations & APIs | `website-integrations` | 088–102 | | Not started |
| T-WEB-09 | SEO | `seo` | 103–114 | | Not started |
| T-WEB-10 | Analytics & Conversion | `analytics-conversion` | 115–123 | | Not started |
| T-WEB-11 | Performance Optimisation | `website-performance` | 124–133 | | Not started |
| T-WEB-12 | Accessibility | `web-accessibility` | 134–141 | | Not started |
| T-WEB-13 | Website Security | `website-security` | 142–153 | | Not started |
| T-WEB-14 | Cloud Hosting & DevOps | `cloud-hosting-devops` | 154–167 | | Not started |
| T-WEB-15 | Maintenance & Support | `website-maintenance` | 168–180 | | Not started |
| T-WEB-16 | Redesign & Migration | `website-redesign-migration` | 181–190 | | Not started |
| T-WEB-17 | Engineering Support | `engineering-support` | 191–199 | | Not started |

> **Suggestion for the lead:** 17 cards on the hub is a lot. Show them in 4 groups. **Plan & Design** (01, 02) · **Build** (03, 04, 05, 06, 07, 08) · **Grow** (09, 10, 11, 12) · **Run** (13, 14, 15, 16, 17).

---

## T-WEB-00 · Area hub page

**Slug:** `web-services`

- **Eyebrow:** Web Services
- **Headline:** Websites and web platforms built to work for your business.
- **Subtext:** From strategy and design to secure hosting and ongoing care, one team takes your web presence from plan to performance.
- **CTA:** Start your project

| Group | Card title | One-liner |
|---|---|---|
| Plan & Design | Website Strategy & Planning | Clear goals, pages and features before a line of code. |
| Plan & Design | UI/UX Design | Interfaces that make it easy for visitors to act. |
| Build | Business Websites | Professional websites for companies of every size. |
| Build | E-Commerce & Marketplaces | Online stores and marketplaces that take orders for you. |
| Build | CMS Development | Update your own content without a developer. |
| Build | Web Apps & SaaS | Portals and platforms that replace spreadsheets. |
| Build | AI-Powered Websites | Sites that answer questions and capture leads. |
| Build | Integrations & APIs | Connect your website to CRM, payments and more. |
| Grow | SEO | Get found by the people searching for you. |
| Grow | Analytics & Conversion | See what brings enquiries, and get more of them. |
| Grow | Performance Optimisation | Faster pages that keep visitors on the site. |
| Grow | Accessibility | Websites everyone can use. |
| Run | Website Security | Protect your data, users and uptime. |
| Run | Cloud Hosting & DevOps | Reliable hosting and safe, automated releases. |
| Run | Maintenance & Support | Updates, backups and fixes, handled. |
| Run | Redesign & Migration | Move on from an old site without losing what works. |
| Run | Engineering Support | Extra frontend, backend and QA capacity. |

---

## T-WEB-01 · Website Strategy, Discovery & Planning

**Slug:** `website-strategy` · **Covers:** WEB-001 → WEB-009

**Hero**
- **Headline:** Plan the website before you build it.
- **Subtext:** Discovery, structure and specifications that keep design and development aligned from day one.

**Problem**
- **Headline:** Work starts before goals and content are clear.
- **Body:** Without a plan, projects change direction midway, pages are missing at launch and budgets stretch.

| Card | One-liner | Services |
|---|---|---|
| Discovery & Digital Roadmap | Requirements, goals and a phased plan for your web presence. | 001, 002, 003 |
| Information Architecture & Journeys | Sitemaps and user paths that lead visitors to act. | 004, 005 |
| Specifications & Architecture | Functional and technical specs the build team can trust. | 006, 007 |
| Content, Migration & Launch Planning | What goes on each page, and how you go live safely. | 008, 009 |

**Example (illustrative):** A planning workshop produces a page list and feature list.

**FAQs**
1. **Is discovery a separate engagement?** It can be. Many clients start with discovery and then continue into the build.
2. **What do we get at the end?** A sitemap, feature list, specifications and a launch plan.
3. **Do you research our competitors?** Yes. Competitor and reference research is part of discovery.

---

## T-WEB-02 · Website UI/UX Design & Digital Experience

**Slug:** `website-ui-ux-design` · **Covers:** WEB-010 → WEB-021

**Hero**
- **Headline:** Design that gets visitors to act.
- **Subtext:** Custom UI and UX for websites, stores and dashboards, prototyped and tested before development.

**Problem**
- **Headline:** Visitors struggle to find information or act.
- **Body:** Cluttered layouts and confusing steps make people leave before they enquire, book or buy.

| Card | One-liner | Services |
|---|---|---|
| UX Research, Wireframes & Prototypes | Plan and test the experience before it's built. | 011, 013, 014 |
| Website & Brand UI Design | Custom, responsive interfaces that reflect your brand. | 010, 012, 016, 015 |
| E-Commerce, Dashboard & Portal UI | Interfaces for buying, managing and reporting. | 017, 018 |
| Design Systems, Redesign & Accessible UX | Reusable components and inclusive refreshes of existing sites. | 019, 020, 021 |

**Example (illustrative):** A booking page is redesigned with fewer steps.

**FAQs**
1. **Will we see the design before development?** Yes. You review clickable prototypes first.
2. **Is it mobile-friendly?** Every design is responsive across phone, tablet and desktop.
3. **Can you work with our brand guidelines?** Yes, or we help create a design system if you don't have one.

---

## T-WEB-03 · Corporate, Business & Custom Website Development

**Slug:** `business-websites` · **Covers:** WEB-022 → WEB-031

**Hero**
- **Headline:** A website that represents your business properly.
- **Subtext:** Corporate, startup and service-business websites that are clear, fast and built to generate enquiries.

**Problem**
- **Headline:** The business has no clear or current online presence.
- **Body:** An outdated site, or no site at all, costs credibility and leads to competitors who look more established.

| Card | One-liner | Services |
|---|---|---|
| Corporate & Enterprise Websites | Professional sites for established and large organisations. | 022, 025 |
| SME, Startup & Service Websites | Focused websites that turn visitors into enquiries. | 023, 024, 026, 027 |
| Campaign, Event & Microsites | Fast single-purpose sites for launches and events. | 028, 029 |
| Multi-Language Sites & Rebuilds | Reach new regions, or rebuild an old site properly. | 030, 031 |

**Example (illustrative):** A service firm gets a website with an enquiry form.

**FAQs**
1. **Can we update the content ourselves?** Yes. We build on a CMS suited to your team (see CMS Development).
2. **Do you support multiple languages?** Yes. Multi-language and multi-region sites are a core service.
3. **Will it be SEO-ready?** Yes. Technical SEO basics are included at launch.

---

## T-WEB-04 · E-Commerce & Online Marketplace Development

**Slug:** `ecommerce-development` · **Covers:** WEB-032 → WEB-047

**Hero**
- **Headline:** Sell online without the manual work.
- **Subtext:** Stores and marketplaces with smooth checkout, payments, inventory and delivery built in.

**Problem**
- **Headline:** Orders and payments are handled by hand.
- **Body:** Taking orders over calls and messages limits sales and leads to stock and payment mistakes.

| Card | One-liner | Services |
|---|---|---|
| Online Stores (B2C, B2B, Digital) | Custom and platform-based stores for every model. | 032, 033, 034, 035, 038, 039, 047 |
| Marketplaces & Subscriptions | Multi-vendor marketplaces and recurring-revenue commerce. | 036, 037 |
| Checkout, Payments & Fulfilment | Cart, payment gateways, inventory, orders and shipping. | 040, 041, 042, 043 |
| Growth & Personalisation | Promotions, loyalty, recommendations and sales reporting. | 044, 045, 046 |

**Example (illustrative):** A store takes online orders and updates stock.

**FAQs**
1. **Shopify, WooCommerce or custom?** We recommend based on your catalogue, scale and budget.
2. **Which payment gateways do you support?** Most major gateways. We confirm during discovery.
3. **Can multiple sellers use one store?** Yes. See Multi-vendor Marketplaces.

---

## T-WEB-05 · CMS & Content Platform Development

**Slug:** `cms-development` · **Covers:** WEB-048 → WEB-056

**Hero**
- **Headline:** Update your website without waiting on a developer.
- **Subtext:** WordPress, headless and custom CMS builds that let your team publish safely and quickly.

**Problem**
- **Headline:** Every content change needs a developer.
- **Body:** Small edits queue up behind development work, so the website falls behind the business.

| Card | One-liner | Services |
|---|---|---|
| WordPress & Custom CMS | The right content platform for your team. | 048, 049 |
| Headless CMS | Manage content once and publish it anywhere. | 050 |
| Themes, Templates & Plugins | Custom templates and extensions that fit your needs. | 051, 052 |
| Workflows, Multi-Site & Migration | Approvals, multi-brand setups, governance and CMS moves. | 053, 054, 055, 056 |

**Example (illustrative):** Staff publish news pages themselves.

**FAQs**
1. **Is WordPress secure enough?** Yes, when it's configured and maintained properly. We handle both.
2. **What is a headless CMS?** Content is managed in one place and delivered to a website, app or other channel.
3. **Can you move us off our current CMS?** Yes. CMS migration keeps your content and URLs intact.

---

## T-WEB-06 · Web Application & SaaS Development

**Slug:** `web-apps-saas` · **Covers:** WEB-057 → WEB-075

**Hero**
- **Headline:** Replace spreadsheets with software built for your workflow.
- **Subtext:** Portals, dashboards, business systems and SaaS products, designed around how your team actually works.

**Problem**
- **Headline:** Work runs on spreadsheets and messages.
- **Body:** Status lives in chats and files, so nobody has the full picture and customers keep asking for updates.

| Card | One-liner | Services |
|---|---|---|
| Custom Web Apps & SaaS | Bespoke web applications and SaaS products, from MVP up. | 057, 058, 074, 075 |
| Portals & Admin Dashboards | Customer, client, employee and admin portals. | 059, 060, 061, 062 |
| Business Systems | CRM, ERP modules, HRMS, inventory, LMS and records. | 063, 064, 065, 068, 069, 070 |
| Workflow, Booking & Community | Projects, approvals, bookings, memberships and marketplaces. | 066, 067, 071, 072, 073 |

**Example (illustrative):** Customers check order status in a portal.

**FAQs**
1. **Why custom instead of off-the-shelf?** When your process is your advantage, or existing tools force workarounds.
2. **Can it work on phones?** Yes. Apps are responsive, and PWAs can install like an app.
3. **Can we start small?** Yes. We often start with an MVP of the core workflow.

---

## T-WEB-07 · AI-Powered Websites & Intelligent Web Features

**Slug:** `ai-powered-websites` · **Covers:** WEB-076 → WEB-087

**Hero**
- **Headline:** A website that answers, qualifies and converts.
- **Subtext:** AI chat, smart search and personalisation that help visitors find what they need, any time.

**Problem**
- **Headline:** Visitors leave without answers.
- **Body:** When questions go unanswered outside office hours, interested visitors simply leave.

| Card | One-liner | Services |
|---|---|---|
| AI Chat, Support & Voice | Assistants that answer questions and support customers. | 076, 078, 079 |
| Lead Capture & Enquiry Processing | Qualify leads and route enquiries automatically. | 077, 085 |
| Smart Search, Discovery & Personalisation | Natural-language search and tailored content. | 080, 081, 082, 084 |
| AI Content, Analytics & Agents | Content help, analytics insight and agent integration. | 083, 086, 087 |

**Example (illustrative):** A website assistant answers questions and captures leads.

**FAQs**
1. **Can the chatbot use our own content?** Yes. It's grounded in your pages and documents.
2. **Will it send leads to our CRM?** Yes, through integration (see Integrations & APIs).
3. **Can it be added to our existing site?** Usually, yes, without a rebuild.

---

## T-WEB-08 · Website Integrations & API Engineering

**Slug:** `website-integrations` · **Covers:** WEB-088 → WEB-102

**Hero**
- **Headline:** Connect your website to everything it should talk to.
- **Subtext:** CRM, ERP, payments, WhatsApp, email, calendars and more, all connected through reliable APIs.

**Problem**
- **Headline:** Website data is copied into other tools.
- **Body:** Leads, orders and bookings are re-typed into other systems, which wastes time and causes errors.

| Card | One-liner | Services |
|---|---|---|
| Custom & Third-Party APIs | Build new APIs or connect existing services. | 088, 089, 101 |
| CRM, ERP & Payments | Sync leads, orders and payments automatically. | 090, 091, 092 |
| Messaging, Social & Scheduling | WhatsApp, email/SMS, social, calendars and maps. | 093, 094, 095, 096, 097 |
| Analytics, SSO, Storage & Legacy | Tracking, single sign-on, cloud storage and older systems. | 098, 099, 100, 102 |

**Example (illustrative):** Payments update accounting records.

**FAQs**
1. **Can you integrate a tool you haven't used before?** If it has an API or webhooks, yes.
2. **Is it secure?** We use authenticated connections and keep secrets server-side.
3. **What if an integration breaks?** Monitoring alerts us, and failed events can be retried.

---

## T-WEB-09 · SEO & Organic Search Optimization

**Slug:** `seo` · **Covers:** WEB-103 → WEB-114

**Hero**
- **Headline:** Be found by the people already searching for you.
- **Subtext:** Technical, on-page, local and content SEO, plus readiness for AI-driven search.

**Problem**
- **Headline:** People cannot find the website in search.
- **Body:** A site that doesn't show up in search depends entirely on ads and referrals.

| Card | One-liner | Services |
|---|---|---|
| Technical SEO & Audits | Fix crawl, speed, sitemap, schema and indexing issues. | 103, 110, 111, 113 |
| Keyword & Content SEO | Target real search intent with useful content. | 104, 105, 106 |
| Local, International & E-Commerce SEO | Rank in your city, your markets and your product categories. | 107, 108, 109 |
| Migration SEO & AI Discovery | Keep rankings through redesigns and prepare for AI search. | 112, 114 |

**Example (illustrative):** Page titles, structure and local listings are improved.

**FAQs**
1. **How long does SEO take?** It builds over months. We report progress regularly.
2. **Do you guarantee rankings?** No one honestly can. We focus on proven fundamentals and transparent reporting.
3. **What is AI discovery readiness?** Making your content clear and structured, so AI search tools can understand and cite it.

---

## T-WEB-10 · Website Analytics, Conversion & Growth Optimization

**Slug:** `analytics-conversion` · **Covers:** WEB-115 → WEB-123

**Hero**
- **Headline:** Know what brings enquiries, then get more of them.
- **Subtext:** Analytics, conversion tracking and testing that turn traffic data into decisions.

**Problem**
- **Headline:** The business cannot see what brings enquiries.
- **Body:** Without tracking, marketing spend is a guess and nobody knows which pages or channels work.

| Card | One-liner | Services |
|---|---|---|
| Analytics & Tag Setup | Accurate analytics and tag management. | 115, 117 |
| Conversion & Funnel Tracking | See where visitors convert and where they drop off. | 116, 118 |
| CRO, A/B Testing & Heatmaps | Test changes and see how people use each page. | 119, 120, 121 |
| Dashboards & Recommendations | Clear reports with next steps, not just charts. | 122, 123 |

**Example (illustrative):** Form submissions are tracked by traffic source.

**FAQs**
1. **Which analytics tools do you use?** We work with your preferred tools or recommend one.
2. **Is tracking privacy-compliant?** We set it up to respect consent and your cookie policy.
3. **Do you make the improvements too?** Yes. We recommend changes and can implement them.

---

## T-WEB-11 · Website Performance & Technical Optimization

**Slug:** `website-performance` · **Covers:** WEB-124 → WEB-133

**Hero**
- **Headline:** Faster pages. Fewer visitors lost.
- **Subtext:** Speed, Core Web Vitals and scalability work across frontend, backend and infrastructure.

**Problem**
- **Headline:** Slow pages cause visitors to leave.
- **Body:** Every extra second of loading costs attention, search ranking and sales.

| Card | One-liner | Services |
|---|---|---|
| Page Speed & Core Web Vitals | Measure and fix what slows pages down. | 124, 125 |
| Frontend & Media Optimisation | Lighter images, scripts and rendering. | 126, 127 |
| Backend, Database & Caching | Faster APIs, queries, caching and CDN delivery. | 128, 129, 130, 131 |
| Scalability & Load Testing | Make sure the site holds up under real traffic. | 132, 133 |

**Example (illustrative):** Large images and scripts are reduced to speed up pages.

**FAQs**
1. **How do you measure speed?** With standard tools such as Core Web Vitals, before and after.
2. **Will it affect the design?** Rarely. Most gains come from behind-the-scenes optimisation.
3. **Can you prepare for a traffic spike?** Yes, with load testing and scaling plans.

---

## T-WEB-12 · Accessibility & Inclusive Web Development

**Slug:** `web-accessibility` · **Covers:** WEB-134 → WEB-141

**Hero**
- **Headline:** A website everyone can use.
- **Subtext:** Accessibility reviews and fixes for keyboard, screen-reader and low-vision users.

**Problem**
- **Headline:** Some people cannot use the website.
- **Body:** Inaccessible forms, menus and media shut out customers and create compliance risk.

| Card | One-liner | Services |
|---|---|---|
| Accessibility Assessment | Find the barriers on your current site. | 134 |
| Semantic Code & Keyboard Access | Clean structure that works without a mouse. | 135, 136 |
| Screen Readers, Contrast & Media | Readable, perceivable content for all users. | 137, 138, 140 |
| Accessible Forms & Remediation | Fix forms and test that the fixes work. | 139, 141 |

**Example (illustrative):** Forms are made usable with a keyboard and screen reader.

**FAQs**
1. **Which standard do you follow?** We work to recognised WCAG guidelines.
2. **Can you fix an existing site?** Yes. We assess it first, then fix the issues by priority.
3. **Does accessibility help SEO?** Often, yes, because clean semantic structure helps both.

---

## T-WEB-13 · Website Security & Application Assurance

**Slug:** `website-security` · **Covers:** WEB-142 → WEB-153

**Hero**
- **Headline:** Protect your data, your users and your uptime.
- **Subtext:** Security reviews, testing and hardening for websites, web apps and APIs.

**Problem**
- **Headline:** Weak settings expose data or cause downtime.
- **Body:** Outdated plugins, weak logins and open endpoints are common entry points for attacks.

| Card | One-liner | Services |
|---|---|---|
| Security Review & Testing | Find vulnerabilities before attackers do. | 142, 143, 144 |
| Auth, API & Upload Security | Secure logins, APIs and file uploads. | 145, 146, 147 |
| Data Protection & Hardening | HTTPS, headers, patching and hardened configuration. | 148, 149, 150, 153 |
| Monitoring, Backup & Recovery | Detect issues early and recover quickly. | 151, 152 |

**Example (illustrative):** Login and file upload checks are reviewed and fixed.

**FAQs**
1. **Do you do penetration testing?** We carry out web application security testing scoped to your site.
2. **Do you fix what you find?** Yes. Findings come with prioritised fixes.
3. **How often should we review security?** Regularly, and after major releases. Ongoing maintenance covers patching.

---

## T-WEB-14 · Cloud Hosting, Infrastructure & DevOps

**Slug:** `cloud-hosting-devops` · **Covers:** WEB-154 → WEB-167

**Hero**
- **Headline:** Reliable hosting. Releases without the fear.
- **Subtext:** Cloud setup, CI/CD, monitoring and backups so your site stays up and updates go out safely.

**Problem**
- **Headline:** Hosting is unreliable and releases are risky.
- **Body:** Manual deployments and fragile servers lead to downtime and stressful launches.

| Card | One-liner | Services |
|---|---|---|
| Hosting, Cloud & Servers | The right hosting architecture, set up properly. | 154, 155, 156, 157 |
| Domains, DNS & SSL | Clean domain, DNS and HTTPS configuration. | 158, 159 |
| CI/CD, Containers & IaC | Automated, repeatable deployments. | 160, 161, 162, 163 |
| Monitoring, Backup, Migration & Cost | Stay up, recover fast and spend less. | 164, 165, 166, 167 |

**Example (illustrative):** Releases are automated with backups and monitoring.

**FAQs**
1. **Which cloud do you use?** AWS, Azure, Google Cloud or VPS, based on your needs.
2. **Can you move us from our current host?** Yes, with a planned migration and minimal downtime.
3. **Can you lower our hosting bill?** Cost optimisation reviews usage and right-sizes resources.

---

## T-WEB-15 · Website Maintenance, Support & Managed Services

**Slug:** `website-maintenance` · **Covers:** WEB-168 → WEB-180

**Hero**
- **Headline:** Your website, looked after.
- **Subtext:** Updates, backups, fixes, monitoring and support from a team that owns it.

**Problem**
- **Headline:** Nobody owns updates and fixes.
- **Body:** Without an owner, updates are skipped, bugs linger and small problems become outages.

| Card | One-liner | Services |
|---|---|---|
| Routine Maintenance & Updates | Software, plugin and dependency updates. | 168, 169, 176 |
| Fixes, Content & Enhancements | Bug fixes, page updates and new features. | 170, 171, 172 |
| Monitoring & Backups | Uptime, errors and backups, watched for you. | 173, 174, 175, 177 |
| Support & Administration | Technical support, admin tasks and documentation. | 178, 179, 180 |

**Example (illustrative):** Monthly updates, backups and fixes are handled.

**FAQs**
1. **Do you maintain sites you didn't build?** Yes, after a short technical review.
2. **How do we request changes?** Through an agreed support channel and process.
3. **Is it monthly?** Plans are usually monthly. Scope is agreed upfront.

---

## T-WEB-16 · Website Redesign, Migration & Digital Transformation

**Slug:** `website-redesign-migration` · **Covers:** WEB-181 → WEB-190

**Hero**
- **Headline:** Move on from your old website without losing what works.
- **Subtext:** Redesigns, platform migrations and modernisation that keep your content, URLs and rankings.

**Problem**
- **Headline:** An old website limits the business.
- **Body:** Old platforms are slow, hard to update and can't support what the business needs now.

| Card | One-liner | Services |
|---|---|---|
| Complete Redesign | A fresh experience built on your existing strengths. | 181 |
| Frontend & Backend Modernisation | Upgrade legacy technology safely. | 182, 183, 184 |
| CMS, Store, Database & Hosting Migration | Move platforms with content and URLs intact. | 185, 186, 187, 188 |
| Digital Transformation | Digitise workflows and evolve your platform. | 189, 190 |

**Example (illustrative):** An old site is rebuilt while keeping important page addresses.

**FAQs**
1. **Will we lose our Google rankings?** We plan redirects and migration SEO to protect them.
2. **Can we redesign in phases?** Yes. Modernisation can happen section by section.
3. **Is our content moved for us?** Yes. Content migration is part of the service.

---

## T-WEB-17 · Supporting Software Engineering Capabilities

**Slug:** `engineering-support` · **Covers:** WEB-191 → WEB-199

**Hero**
- **Headline:** Engineering depth behind every project.
- **Subtext:** Frontend, backend, database, QA and release engineering to strengthen your team or project.

**Problem**
- **Headline:** Projects need reliable engineering support.
- **Body:** Gaps in skills or capacity slow delivery and let quality slip.

| Card | One-liner | Services |
|---|---|---|
| Frontend & Backend Engineering | Experienced developers across the stack. | 191, 192 |
| Database, Auth & Integration | Solid data models, user management and integrations. | 193, 194, 198 |
| Testing, Code Review & Refactoring | Quality checks and cleaner, maintainable code. | 195, 197 |
| Documentation & Release Management | Clear handover and controlled releases. | 196, 199 |

**Example (illustrative):** Code is reviewed and documented before handover.

**FAQs**
1. **Can you join our existing team?** Yes. We can work alongside your developers.
2. **Do you review code written by others?** Yes. Code review and refactoring is a standalone service.
3. **Do we get documentation?** Yes. Technical documentation is part of the handover.

---

## Definition of done (per page)

- [ ] Hero, problem, 4 cards, example, process and 3 FAQs added to `servicesData.ts`
- [ ] No invented numbers, client names or testimonials (`[ADD …]` used instead)
- [ ] Page renders on desktop and mobile with no console errors
- [ ] SEO title and meta description set
- [ ] `npm run lint` passes, PR raised to `product_chnages`

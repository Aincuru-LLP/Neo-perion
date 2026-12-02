# AINCURU Service Pages — Intern Task Breakdown

> Source: `AINCURU Master Services.xlsx - Services.pdf` (Services sheet)  
> Scope: **605 services** in **3 main areas** and **46 categories**  
> Status of every service in the sheet: Delivery = *To confirm*, Industries = *Confirm per lead*

---

## 1. How to use this document

Every **category** below is **one task = one service page**. The services listed under a category are the capabilities that page must cover. Do not build one page per service.

**Page structure**
```
/services                          → Services hub (already exists: ServicesPage.tsx)
/services/<area-slug>              → Area hub page (3 pages: Web, Product, AI)
/services/<area-slug>/<cat-slug>   → Category service page (one per task below)
```
The current route is `/services/:slug`, rendered by `ServicePageTemplate.tsx`, which reads `frontend/src/data/servicesData.ts`. Check with your lead before adding the nested `<area>/<category>` route. Until then, use the category slug on its own as `slug`.

**Workflow for each task**
1. Pick a task (category), put your name in the **Owner** field and change its status to `In progress`.
2. Read the category's **Problem** and **Example** lines below. These become the page's `problem` section and use case.
3. Write one `features[]` entry (title + 2–3 lines of description) for every service in the table. The full descriptions are in the original Excel file; the PDF cuts them off, so ask your lead for the `.xlsx`.
4. Fill the rest of the `ServiceData` object: `title`, `slug`, `tagline`, `heroHeadline`, `heroSubtext`, `overview`, `process[]` (4 steps), `technologies[]` and `faqs[]` (at least 4).
5. **Never invent numbers, client names or testimonials.** Write `[ADD …]` placeholders instead, e.g. `[ADD metric]`.
6. Rows marked **Same as** something else are duplicates across areas. Write the copy once and reuse it, or link to the other page.
7. Raise a PR into the `product_chnages` branch and tick the checklist below.

**Legend for the “Site status” column** (from the *In current catalogue* column of the sheet)

| Badge | Meaning | What to do |
|---|---|---|
| ✅ Exists | The service is already in the current site catalogue | Rewrite or extend the existing copy |
| 🟡 Partly | Partly covered | Extend the existing copy and fill the gaps |
| 🆕 New | Not covered on the site yet | Write new copy from scratch |

**Definition of done for each page**
- [ ] Every service in the category is listed as a feature, with a description
- [ ] Problem section and one use case written (from the Problem / Example lines)
- [ ] Hero headline and subtext, overview, 4-step process, technologies and at least 4 FAQs
- [ ] No made-up metrics, client names or testimonials; `[ADD …]` placeholders used instead
- [ ] Page renders at `/services/<slug>` on desktop and mobile, with no console errors
- [ ] SEO title and meta description added
- [ ] `npm run lint` passes and the PR is raised

---

## 2. Summary

| Area | Prefix | Categories (pages) | Services | ✅ Exists | 🟡 Partly | 🆕 New |
|---|---|---|---|---|---|---|
| Web Services | `WEB-` | 17 | 199 | 96 | 24 | 79 |
| Product Development | `PRD-` | 19 | 328 | 106 | 54 | 168 |
| AI & Automation | `AI-` | 10 | 78 | 20 | 24 | 34 |
| **Total** | | **46** | **605** | | | |

**Suggested assignment:** give one intern per area, with each intern taking 2–3 category pages a week. Start with the categories that have the most 🆕 New services.

---

## 3. Web Services  (`WEB-`)

Area hub page: `/services/web-services`. It lists the 17 category pages below as cards.

| Task | Category page | Slug | Services | Owner | Status |
|---|---|---|---|---|---|
| T-WEB-01 | [Website Strategy, Discovery & Planning](#t-web-01) | `website-strategy-discovery-and-planning` | 9 | | Not started |
| T-WEB-02 | [Website UI/UX Design & Digital Experience](#t-web-02) | `website-ui-ux-design-and-digital-experience` | 12 | | Not started |
| T-WEB-03 | [Corporate, Business & Custom Website Development](#t-web-03) | `corporate-business-and-custom-website-development` | 10 | | Not started |
| T-WEB-04 | [E-Commerce & Online Marketplace Development](#t-web-04) | `e-commerce-and-online-marketplace-development` | 16 | | Not started |
| T-WEB-05 | [CMS & Content Platform Development](#t-web-05) | `cms-and-content-platform-development` | 9 | | Not started |
| T-WEB-06 | [Web Application & SaaS Development](#t-web-06) | `web-application-and-saas-development` | 19 | | Not started |
| T-WEB-07 | [AI-Powered Websites & Intelligent Web Features](#t-web-07) | `ai-powered-websites-and-intelligent-web-features` | 12 | | Not started |
| T-WEB-08 | [Website Integrations & API Engineering](#t-web-08) | `website-integrations-and-api-engineering` | 15 | | Not started |
| T-WEB-09 | [SEO & Organic Search Optimization](#t-web-09) | `seo-and-organic-search-optimization` | 12 | | Not started |
| T-WEB-10 | [Website Analytics, Conversion & Growth Optimization](#t-web-10) | `website-analytics-conversion-and-growth-optimization` | 9 | | Not started |
| T-WEB-11 | [Website Performance & Technical Optimization](#t-web-11) | `website-performance-and-technical-optimization` | 10 | | Not started |
| T-WEB-12 | [Accessibility & Inclusive Web Development](#t-web-12) | `accessibility-and-inclusive-web-development` | 8 | | Not started |
| T-WEB-13 | [Website Security & Application Assurance](#t-web-13) | `website-security-and-application-assurance` | 12 | | Not started |
| T-WEB-14 | [Cloud Hosting, Infrastructure & DevOps](#t-web-14) | `cloud-hosting-infrastructure-and-devops` | 14 | | Not started |
| T-WEB-15 | [Website Maintenance, Support & Managed Services](#t-web-15) | `website-maintenance-support-and-managed-services` | 13 | | Not started |
| T-WEB-16 | [Website Redesign, Migration & Digital Transformation](#t-web-16) | `website-redesign-migration-and-digital-transformation` | 10 | | Not started |
| T-WEB-17 | [Supporting Software Engineering Capabilities](#t-web-17) | `supporting-software-engineering-capabilities` | 9 | | Not started |

### T-WEB-01

#### Website Strategy, Discovery & Planning

- **Slug:** `website-strategy-discovery-and-planning`  
- **Services on this page:** 9 (WEB-001 – WEB-009)  
- **Problem it solves:** Work starts before goals and content are clear.  
- **Example (illustrative):** A planning workshop produces a page list and feature list.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-001 | Website Discovery and Requirement Analysis | 🆕 New | — | — |
| [ ] | WEB-002 | Website Strategy and Digital Roadmap | 🆕 New | — | — |
| [ ] | WEB-003 | Competitor and Reference Research | 🆕 New | — | — |
| [ ] | WEB-004 | Information Architecture | 🆕 New | — | — |
| [ ] | WEB-005 | User Journey Mapping | 🆕 New | — | — |
| [ ] | WEB-006 | Functional Specification | 🆕 New | — | — |
| [ ] | WEB-007 | Technical Architecture Planning | 🆕 New | — | — |
| [ ] | WEB-008 | Website Content Planning | 🆕 New | — | — |
| [ ] | WEB-009 | Migration and Launch Planning | 🆕 New | — | — |

### T-WEB-02

#### Website UI/UX Design & Digital Experience

- **Slug:** `website-ui-ux-design-and-digital-experience`  
- **Services on this page:** 12 (WEB-010 – WEB-021)  
- **Problem it solves:** Visitors struggle to find information or act.  
- **Example (illustrative):** A booking page is redesigned with fewer steps.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-010 | Custom Website UI Design | 🆕 New | — | — |
| [ ] | WEB-011 | User Experience (UX) Design | 🆕 New | — | — |
| [ ] | WEB-012 | Responsive Design | 🆕 New | — | — |
| [ ] | WEB-013 | Wireframing | 🆕 New | — | — |
| [ ] | WEB-014 | Interactive Prototyping | 🆕 New | — | — |
| [ ] | WEB-015 | Landing Page Design | 🆕 New | — | — |
| [ ] | WEB-016 | Corporate and Brand Website Design | 🆕 New | — | — |
| [ ] | WEB-017 | E-Commerce UX Design | 🆕 New | — | — |
| [ ] | WEB-018 | Dashboard and Portal UI Design | 🆕 New | — | — |
| [ ] | WEB-019 | Design Systems and Component Libraries | 🆕 New | — | — |
| [ ] | WEB-020 | Website Redesign | 🆕 New | — | — |
| [ ] | WEB-021 | Accessibility-Aware UX Design | 🆕 New | — | — |

### T-WEB-03

#### Corporate, Business & Custom Website Development

- **Slug:** `corporate-business-and-custom-website-development`  
- **Services on this page:** 10 (WEB-022 – WEB-031)  
- **Problem it solves:** The business has no clear or current online presence.  
- **Example (illustrative):** A service firm gets a website with an enquiry form.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-022 | Corporate Website Development | ✅ Exists | Web: Business Websites | — |
| [ ] | WEB-023 | Small and Medium Business Websites | ✅ Exists | Web: Business Websites | — |
| [ ] | WEB-024 | Startup Websites | ✅ Exists | Web: Business Websites | — |
| [ ] | WEB-025 | Enterprise Websites | ✅ Exists | Web: Business Websites | — |
| [ ] | WEB-026 | Service-Based Business Websites | ✅ Exists | Web: Business Websites | — |
| [ ] | WEB-027 | Portfolio and Personal Branding Websites | ✅ Exists | Web: Business Websites | — |
| [ ] | WEB-028 | Campaign and Event Websites | ✅ Exists | Web: Business Websites | — |
| [ ] | WEB-029 | Microsites and Single-Page Websites | ✅ Exists | Web: Business Websites | — |
| [ ] | WEB-030 | Multi-Language and Multi-Region Websites | ✅ Exists | Web: Business Websites | — |
| [ ] | WEB-031 | Website Migration and Rebuild | ✅ Exists | Web: Business Websites | — |

### T-WEB-04

#### E-Commerce & Online Marketplace Development

- **Slug:** `e-commerce-and-online-marketplace-development`  
- **Services on this page:** 16 (WEB-032 – WEB-047)  
- **Problem it solves:** Orders and payments are handled by hand.  
- **Example (illustrative):** A store takes online orders and updates stock.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-032 | Custom E-Commerce Development | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-033 | B2C E-Commerce Platforms | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-034 | B2B E-Commerce Platforms | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-035 | Single-Vendor Online Stores | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-036 | Multi-Vendor Marketplaces | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-037 | Subscription Commerce | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-038 | Digital Product Stores | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-039 | Product Catalogue Websites | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-040 | Cart and Checkout Development | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-041 | Payment Gateway Integration | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-042 | Inventory and Order Management | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-043 | Shipping and Delivery Integration | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-044 | Promotions and Loyalty Features | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-045 | Product Recommendations and Personalization | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-046 | E-Commerce Reporting | ✅ Exists | Web: E-commerce & Marketplaces | — |
| [ ] | WEB-047 | Commerce Platform Customization | ✅ Exists | Web: E-commerce & Marketplaces | — |

### T-WEB-05

#### CMS & Content Platform Development

- **Slug:** `cms-and-content-platform-development`  
- **Services on this page:** 9 (WEB-048 – WEB-056)  
- **Problem it solves:** Every content change needs a developer.  
- **Example (illustrative):** Staff publish news pages themselves.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-048 | WordPress Website Development | ✅ Exists | Web: Content Management | — |
| [ ] | WEB-049 | Custom Content Management Systems | ✅ Exists | Web: Content Management | — |
| [ ] | WEB-050 | Headless CMS Integration | ✅ Exists | Web: Content Management | — |
| [ ] | WEB-051 | CMS Theme and Template Development | ✅ Exists | Web: Content Management | — |
| [ ] | WEB-052 | CMS Plugin and Extension Development | ✅ Exists | Web: Content Management | — |
| [ ] | WEB-053 | Content Workflow Management | ✅ Exists | Web: Content Management | — |
| [ ] | WEB-054 | Multi-Site and Multi-Brand CMS | ✅ Exists | Web: Content Management | — |
| [ ] | WEB-055 | CMS Migration | ✅ Exists | Web: Content Management | — |
| [ ] | WEB-056 | Content Governance | ✅ Exists | Web: Content Management | — |

### T-WEB-06

#### Web Application & SaaS Development

- **Slug:** `web-application-and-saas-development`  
- **Services on this page:** 19 (WEB-057 – WEB-075)  
- **Problem it solves:** Work runs on spreadsheets and messages.  
- **Example (illustrative):** Customers check order status in a portal.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-057 | Custom Web Application Development | ✅ Exists | Web: Web Apps & Portals | AI-053 |
| [ ] | WEB-058 | SaaS Product Development | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-059 | Customer Portals | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-060 | Client and Project Portals | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-061 | Employee and Internal Portals | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-062 | Admin Panels and Management Dashboards | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-063 | Customer Relationship Management (CRM) Systems | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-064 | Enterprise Resource Planning (ERP) Modules | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-065 | Human Resource Management Systems (HRMS) | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-066 | Project and Task Management Platforms | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-067 | Booking and Appointment Systems | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-068 | Learning Management Systems (LMS) | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-069 | Inventory and Warehouse Systems | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-070 | Document and Records Management Systems | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-071 | Workflow and Approval Platforms | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-072 | Membership and Community Platforms | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-073 | Marketplace and Platform Development | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-074 | Progressive Web Applications (PWAs) | ✅ Exists | Web: Web Apps & Portals | — |
| [ ] | WEB-075 | MVP and Prototype Development | ✅ Exists | Web: Web Apps & Portals | AI-060 |

### T-WEB-07

#### AI-Powered Websites & Intelligent Web Features

- **Slug:** `ai-powered-websites-and-intelligent-web-features`  
- **Services on this page:** 12 (WEB-076 – WEB-087)  
- **Problem it solves:** Visitors leave without answers.  
- **Example (illustrative):** A website assistant answers questions and captures leads.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-076 | Website AI Chatbots | 🟡 Partly | AI catalogue (partly) | AI-008 |
| [ ] | WEB-077 | AI Lead Capture and Qualification | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-078 | AI Customer Support Assistants | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-079 | AI Voice Interfaces | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-080 | Semantic and Conversational Search | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-081 | AI Product Discovery | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-082 | AI Personalization | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-083 | AI Content Assistance | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-084 | Document Question-Answering | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-085 | AI Form and Enquiry Processing | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-086 | AI Analytics Assistance | 🟡 Partly | AI catalogue (partly) | — |
| [ ] | WEB-087 | AI Agent Integration | 🟡 Partly | AI catalogue (partly) | — |

### T-WEB-08

#### Website Integrations & API Engineering

- **Slug:** `website-integrations-and-api-engineering`  
- **Services on this page:** 15 (WEB-088 – WEB-102)  
- **Problem it solves:** Website data is copied into other tools.  
- **Example (illustrative):** Payments update accounting records.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-088 | Custom API Development | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-089 | Third-Party API Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-090 | CRM Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-091 | ERP Integration | ✅ Exists | Web: Integrations | AI-063 |
| [ ] | WEB-092 | Payment Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-093 | WhatsApp Business Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-094 | Email and SMS Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-095 | Social Media Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-096 | Calendar and Scheduling Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-097 | Maps and Location Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-098 | Analytics and Tagging Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-099 | Authentication and Single Sign-On | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-100 | Cloud Storage Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-101 | Webhooks and Event-Driven Integration | ✅ Exists | Web: Integrations | — |
| [ ] | WEB-102 | Legacy System Integration | ✅ Exists | Web: Integrations | — |

### T-WEB-09

#### SEO & Organic Search Optimization

- **Slug:** `seo-and-organic-search-optimization`  
- **Services on this page:** 12 (WEB-103 – WEB-114)  
- **Problem it solves:** People cannot find the website in search.  
- **Example (illustrative):** Page titles, structure and local listings are improved.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-103 | Technical SEO | 🆕 New | — | — |
| [ ] | WEB-104 | On-Page SEO | 🆕 New | — | — |
| [ ] | WEB-105 | Keyword and Search Intent Research | 🆕 New | — | — |
| [ ] | WEB-106 | Content SEO | 🆕 New | — | — |
| [ ] | WEB-107 | Local SEO | 🆕 New | — | — |
| [ ] | WEB-108 | International and Multilingual SEO | 🆕 New | — | — |
| [ ] | WEB-109 | E-Commerce SEO | 🆕 New | — | — |
| [ ] | WEB-110 | Structured Data and Schema Markup | 🆕 New | — | — |
| [ ] | WEB-111 | XML Sitemap and Robots Configuration | 🆕 New | — | — |
| [ ] | WEB-112 | Redirect and Migration SEO | 🆕 New | — | — |
| [ ] | WEB-113 | SEO Audits and Reporting | 🆕 New | — | — |
| [ ] | WEB-114 | Search Experience and AI Discovery Readiness | 🆕 New | — | — |

### T-WEB-10

#### Website Analytics, Conversion & Growth Optimization

- **Slug:** `website-analytics-conversion-and-growth-optimization`  
- **Services on this page:** 9 (WEB-115 – WEB-123)  
- **Problem it solves:** The business cannot see what brings enquiries.  
- **Example (illustrative):** Form submissions are tracked by traffic source.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-115 | Web Analytics Setup | 🆕 New | — | — |
| [ ] | WEB-116 | Conversion Tracking | 🆕 New | — | — |
| [ ] | WEB-117 | Tag Management | 🆕 New | — | — |
| [ ] | WEB-118 | Funnel Analysis | 🆕 New | — | — |
| [ ] | WEB-119 | Conversion Rate Optimization (CRO) | 🆕 New | — | — |
| [ ] | WEB-120 | A/B and Experimentation Support | 🆕 New | — | — |
| [ ] | WEB-121 | Heatmap and Session Analysis Integration | 🆕 New | — | — |
| [ ] | WEB-122 | Performance and Business Dashboards | 🆕 New | — | — |
| [ ] | WEB-123 | Reporting and Recommendations | 🆕 New | — | — |

### T-WEB-11

#### Website Performance & Technical Optimization

- **Slug:** `website-performance-and-technical-optimization`  
- **Services on this page:** 10 (WEB-124 – WEB-133)  
- **Problem it solves:** Slow pages cause visitors to leave.  
- **Example (illustrative):** Large images and scripts are reduced to speed up pages.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-124 | Page Speed Optimization | 🆕 New | — | — |
| [ ] | WEB-125 | Core Web Vitals Improvement | 🆕 New | — | — |
| [ ] | WEB-126 | Image and Media Optimization | 🆕 New | — | — |
| [ ] | WEB-127 | Frontend Optimization | 🆕 New | — | — |
| [ ] | WEB-128 | Backend and API Optimization | 🆕 New | — | — |
| [ ] | WEB-129 | Database Optimization | 🆕 New | — | — |
| [ ] | WEB-130 | Caching Strategy | 🆕 New | — | — |
| [ ] | WEB-131 | CDN Configuration | 🆕 New | — | — |
| [ ] | WEB-132 | Scalability Assessment | 🆕 New | — | — |
| [ ] | WEB-133 | Load and Stress Testing | 🆕 New | — | — |

### T-WEB-12

#### Accessibility & Inclusive Web Development

- **Slug:** `accessibility-and-inclusive-web-development`  
- **Services on this page:** 8 (WEB-134 – WEB-141)  
- **Problem it solves:** Some people cannot use the website.  
- **Example (illustrative):** Forms are made usable with a keyboard and screen reader.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-134 | Accessibility Assessment | 🆕 New | — | — |
| [ ] | WEB-135 | Semantic HTML | 🆕 New | — | — |
| [ ] | WEB-136 | Keyboard Navigation | 🆕 New | — | — |
| [ ] | WEB-137 | Screen Reader Support | 🆕 New | — | — |
| [ ] | WEB-138 | Color, Contrast and Typography | 🆕 New | — | — |
| [ ] | WEB-139 | Accessible Forms | 🆕 New | — | — |
| [ ] | WEB-140 | Media Accessibility | 🆕 New | — | — |
| [ ] | WEB-141 | Accessibility Testing and Remediation | 🆕 New | — | — |

### T-WEB-13

#### Website Security & Application Assurance

- **Slug:** `website-security-and-application-assurance`  
- **Services on this page:** 12 (WEB-142 – WEB-153)  
- **Problem it solves:** Weak settings expose data or cause downtime.  
- **Example (illustrative):** Login and file upload checks are reviewed and fixed.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-142 | Website Security Review | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-143 | Web Application Security Testing | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-144 | Vulnerability Assessment | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-145 | Authentication and Authorization | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-146 | API Security | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-147 | Secure File Uploads | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-148 | Data Protection | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-149 | Security Headers and HTTPS | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-150 | Dependency and Patch Management | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-151 | Logging and Security Monitoring | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-152 | Backup and Recovery | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |
| [ ] | WEB-153 | Security Hardening | 🟡 Partly | Web: Cloud, Security & Care (partly) | — |

### T-WEB-14

#### Cloud Hosting, Infrastructure & DevOps

- **Slug:** `cloud-hosting-infrastructure-and-devops`  
- **Services on this page:** 14 (WEB-154 – WEB-167)  
- **Problem it solves:** Hosting is unreliable and releases are risky.  
- **Example (illustrative):** Releases are automated with backups and monitoring.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-154 | Hosting Architecture and Setup | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-155 | Cloud Deployment | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-156 | VPS and Server Configuration | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-157 | Database Hosting and Management | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-158 | Domain and DNS Configuration | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-159 | SSL and HTTPS Configuration | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-160 | Containerization | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-161 | CI/CD Pipeline Development | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-162 | Infrastructure as Code | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-163 | Environment Management | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-164 | Monitoring and Alerting | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-165 | Cloud Migration | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-166 | Backup and Disaster Recovery Planning | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-167 | Infrastructure Cost Optimization | ✅ Exists | Web: Cloud, Security & Care | — |

### T-WEB-15

#### Website Maintenance, Support & Managed Services

- **Slug:** `website-maintenance-support-and-managed-services`  
- **Services on this page:** 13 (WEB-168 – WEB-180)  
- **Problem it solves:** Nobody owns updates and fixes.  
- **Example (illustrative):** Monthly updates, backups and fixes are handled.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-168 | Routine Website Maintenance | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-169 | Software and Dependency Updates | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-170 | Bug Fixing and Troubleshooting | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-171 | Content and Page Updates | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-172 | Feature Enhancements | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-173 | Uptime and Availability Monitoring | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-174 | Error and Log Monitoring | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-175 | Backup Management | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-176 | Security Maintenance | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-177 | Performance Reviews | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-178 | Technical Support | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-179 | Website Administration | ✅ Exists | Web: Cloud, Security & Care | — |
| [ ] | WEB-180 | Maintenance Documentation | ✅ Exists | Web: Cloud, Security & Care | — |

### T-WEB-16

#### Website Redesign, Migration & Digital Transformation

- **Slug:** `website-redesign-migration-and-digital-transformation`  
- **Services on this page:** 10 (WEB-181 – WEB-190)  
- **Problem it solves:** An old website limits the business.  
- **Example (illustrative):** An old site is rebuilt while keeping important page addresses.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-181 | Complete Website Redesign | 🆕 New | — | — |
| [ ] | WEB-182 | Legacy Website Modernization | 🆕 New | — | — |
| [ ] | WEB-183 | Frontend Modernization | 🆕 New | — | — |
| [ ] | WEB-184 | Backend Modernization | 🆕 New | — | — |
| [ ] | WEB-185 | CMS Migration | 🆕 New | — | WEB-055 |
| [ ] | WEB-186 | E-Commerce Migration | 🆕 New | — | — |
| [ ] | WEB-187 | Database Migration | 🆕 New | — | — |
| [ ] | WEB-188 | Domain and Hosting Migration | 🆕 New | — | — |
| [ ] | WEB-189 | Digital Workflow Transformation | 🆕 New | — | — |
| [ ] | WEB-190 | Product and Platform Evolution | 🆕 New | — | — |

### T-WEB-17

#### Supporting Software Engineering Capabilities

- **Slug:** `supporting-software-engineering-capabilities`  
- **Services on this page:** 9 (WEB-191 – WEB-199)  
- **Problem it solves:** Projects need reliable engineering support.  
- **Example (illustrative):** Code is reviewed and documented before handover.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | WEB-191 | Frontend Engineering | 🆕 New | — | — |
| [ ] | WEB-192 | Backend Engineering | 🆕 New | — | — |
| [ ] | WEB-193 | Database Design | 🆕 New | — | — |
| [ ] | WEB-194 | Authentication and User Management | 🆕 New | — | — |
| [ ] | WEB-195 | Testing and Quality Assurance | 🆕 New | — | — |
| [ ] | WEB-196 | Technical Documentation | 🆕 New | — | — |
| [ ] | WEB-197 | Code Review and Refactoring | 🆕 New | — | — |
| [ ] | WEB-198 | Software Integration | 🆕 New | — | — |
| [ ] | WEB-199 | Release and Deployment Management | 🆕 New | — | — |

---

## 4. Product Development  (`PRD-`)

Area hub page: `/services/product-development`. It lists the 19 category pages below as cards.

| Task | Category page | Slug | Services | Owner | Status |
|---|---|---|---|---|---|
| T-PRD-01 | [Product Strategy, Discovery & Consulting](#t-prd-01) | `product-strategy-discovery-and-consulting` | 17 | | Not started |
| T-PRD-02 | [Product Requirements & Documentation](#t-prd-02) | `product-requirements-and-documentation` | 17 | | Not started |
| T-PRD-03 | [Product UI/UX Design & Experience Engineering](#t-prd-03) | `product-ui-ux-design-and-experience-engineering` | 21 | | Not started |
| T-PRD-04 | [MVP, Proof of Concept & Prototype Development](#t-prd-04) | `mvp-proof-of-concept-and-prototype-development` | 15 | | Not started |
| T-PRD-05 | [SaaS Product Development](#t-prd-05) | `saas-product-development` | 17 | | Not started |
| T-PRD-06 | [Web-Based Product & Application Development](#t-prd-06) | `web-based-product-and-application-development` | 18 | | Not started |
| T-PRD-07 | [Mobile Product Development](#t-prd-07) | `mobile-product-development` | 19 | | Not started |
| T-PRD-08 | [AI-Powered Product Development](#t-prd-08) | `ai-powered-product-development` | 22 | | Not started |
| T-PRD-09 | [Automation Product Development](#t-prd-09) | `automation-product-development` | 18 | | Not started |
| T-PRD-10 | [Marketplace & Multi-Sided Platform Development](#t-prd-10) | `marketplace-and-multi-sided-platform-development` | 19 | | Not started |
| T-PRD-11 | [Enterprise Software & Business Platforms](#t-prd-11) | `enterprise-software-and-business-platforms` | 17 | | Not started |
| T-PRD-12 | [API, Backend & Systems Integration](#t-prd-12) | `api-backend-and-systems-integration` | 18 | | Not started |
| T-PRD-13 | [Data Engineering, Analytics & Business Intelligence Products](#t-prd-13) | `data-engineering-analytics-and-business-intelligence-products` | 17 | | Not started |
| T-PRD-14 | [Cloud-Native Engineering & DevOps](#t-prd-14) | `cloud-native-engineering-and-devops` | 17 | | Not started |
| T-PRD-15 | [Product Security, Testing & Quality Engineering](#t-prd-15) | `product-security-testing-and-quality-engineering` | 17 | | Not started |
| T-PRD-16 | [Product Deployment, Release & Launch](#t-prd-16) | `product-deployment-release-and-launch` | 14 | | Not started |
| T-PRD-17 | [Product Maintenance, Support & Continuous Engineering](#t-prd-17) | `product-maintenance-support-and-continuous-engineering` | 15 | | Not started |
| T-PRD-18 | [Product Growth, Analytics & Optimization](#t-prd-18) | `product-growth-analytics-and-optimization` | 14 | | Not started |
| T-PRD-19 | [Product Modernization & Digital Transformation](#t-prd-19) | `product-modernization-and-digital-transformation` | 16 | | Not started |

### T-PRD-01

#### Product Strategy, Discovery & Consulting

- **Slug:** `product-strategy-discovery-and-consulting`  
- **Services on this page:** 17 (PRD-001 – PRD-017)  
- **Problem it solves:** An idea is unclear or untested.  
- **Example (illustrative):** Interviews and a roadmap narrow the first release.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-001 | Product idea consultation and evaluation | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-002 | Product discovery workshops | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-003 | Business problem and opportunity analysis | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-004 | Market and competitor research | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-005 | Target audience and user research | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-006 | User persona development | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-007 | Customer problem identification | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-008 | Product vision, mission and positioning | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-009 | Product differentiation strategy | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-010 | Product-market fit research | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-011 | Product feasibility assessment | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-012 | Technical feasibility assessment | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-013 | Business model and monetization planning | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-014 | Product roadmap development | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-015 | Feature prioritization and release planning | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-016 | Go-to-market and product launch planning | ✅ Exists | Product: Discovery & Consulting | — |
| [ ] | PRD-017 | Product risk and dependency assessment | ✅ Exists | Product: Discovery & Consulting | — |

### T-PRD-02

#### Product Requirements & Documentation

- **Slug:** `product-requirements-and-documentation`  
- **Services on this page:** 17 (PRD-018 – PRD-034)  
- **Problem it solves:** Teams understand the scope differently.  
- **Example (illustrative):** User stories and acceptance criteria are agreed.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-018 | Product Requirement Document (PRD) | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-019 | Business Requirement Document (BRD) | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-020 | Software Requirement Specification (SRS) | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-021 | Functional and non-functional requirements | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-022 | Product scope and boundary definition | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-023 | Feature lists and feature breakdown | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-024 | User stories and acceptance criteria | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-025 | User journeys and workflow documentation | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-026 | Use-case documentation | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-027 | Business rules and validation requirements | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-028 | System requirements and technical specifications | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-029 | MVP scope and release definition | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-030 | Product architecture documentation | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-031 | API and integration specifications | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-032 | Data requirements and entity definitions | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-033 | Test scenarios and acceptance plans | 🟡 Partly | Product: Discovery & Consulting (partly) | — |
| [ ] | PRD-034 | Product handover and technical documentation | 🟡 Partly | Product: Discovery & Consulting (partly) | — |

### T-PRD-03

#### Product UI/UX Design & Experience Engineering

- **Slug:** `product-ui-ux-design-and-experience-engineering`  
- **Services on this page:** 21 (PRD-035 – PRD-055)  
- **Problem it solves:** Users may find the product confusing.  
- **Example (illustrative):** A clickable prototype is tested before coding.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-035 | Product UX research | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-036 | User experience strategy | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-037 | User interface design | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-038 | Information architecture | ✅ Exists | Product: UI/UX Design | WEB-004 |
| [ ] | PRD-039 | User journey mapping | ✅ Exists | Product: UI/UX Design | WEB-005 |
| [ ] | PRD-040 | User flow and task-flow design | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-041 | Wireframing and screen planning | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-042 | Low-fidelity and high-fidelity prototypes | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-043 | Interactive prototyping | ✅ Exists | Product: UI/UX Design | WEB-014 |
| [ ] | PRD-044 | Web application UI/UX | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-045 | Mobile application UI/UX | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-046 | SaaS product interface design | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-047 | Enterprise dashboard and admin-panel design | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-048 | Responsive interface design | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-049 | Design system creation | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-050 | Reusable component library design | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-051 | Design tokens and UI guidelines | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-052 | Accessibility-aware design | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-053 | Usability testing and design validation | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-054 | UX audits and experience improvement | ✅ Exists | Product: UI/UX Design | — |
| [ ] | PRD-055 | Developer handoff and design specifications | ✅ Exists | Product: UI/UX Design | — |

### T-PRD-04

#### MVP, Proof of Concept & Prototype Development

- **Slug:** `mvp-proof-of-concept-and-prototype-development`  
- **Services on this page:** 15 (PRD-056 – PRD-070)  
- **Problem it solves:** Building everything first risks money and time.  
- **Example (illustrative):** A small first version tests one main workflow.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-056 | Startup MVP development | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-057 | SaaS MVP development | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-058 | Web application MVP development | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-059 | Mobile application MVP development | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-060 | AI product MVP development | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-061 | Marketplace MVP development | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-062 | E-commerce MVP development | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-063 | Internal business-tool MVP development | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-064 | Clickable and interactive prototype development | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-065 | Technical proof of concept (PoC) | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-066 | Feasibility prototypes | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-067 | Core-feature implementation | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-068 | MVP testing and user validation | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-069 | MVP deployment and launch support | ✅ Exists | Product: MVP Development | — |
| [ ] | PRD-070 | Post-validation product iteration | ✅ Exists | Product: MVP Development | — |

### T-PRD-05

#### SaaS Product Development

- **Slug:** `saas-product-development`  
- **Services on this page:** 17 (PRD-071 – PRD-087)  
- **Problem it solves:** A software idea must serve many subscribers.  
- **Example (illustrative):** A subscription app manages separate customer accounts.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-071 | Custom SaaS product development | ✅ Exists | Product: SaaS Platforms | WEB-058 |
| [ ] | PRD-072 | B2B and B2C SaaS applications | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-073 | Enterprise SaaS platforms | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-074 | Multi-tenant and single-tenant architecture | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-075 | SaaS user, organization and role management | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-076 | Authentication and authorization | ✅ Exists | Product: SaaS Platforms | WEB-145 |
| [ ] | PRD-077 | Subscription and plan management | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-078 | Billing and payment gateway integration | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-079 | SaaS dashboards and administration panels | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-080 | Usage tracking and account limits | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-081 | Notifications and communication workflows | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-082 | SaaS API development and integrations | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-083 | Reporting and analytics | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-084 | SaaS security and access controls | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-085 | Cloud deployment and infrastructure setup | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-086 | Performance, reliability and scalability engineering | ✅ Exists | Product: SaaS Platforms | — |
| [ ] | PRD-087 | SaaS maintenance and feature evolution | ✅ Exists | Product: SaaS Platforms | — |

### T-PRD-06

#### Web-Based Product & Application Development

- **Slug:** `web-based-product-and-application-development`  
- **Services on this page:** 18 (PRD-088 – PRD-105)  
- **Problem it solves:** A product must work in the browser.  
- **Example (illustrative):** A booking platform is used by staff and customers.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-088 | Custom web product development | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-089 | Business web applications | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-090 | Enterprise web applications | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-091 | Customer and client portals | 🟡 Partly | Product: Business Software (partly) | AI-056 |
| [ ] | PRD-092 | Employee and internal portals | 🟡 Partly | Product: Business Software (partly) | WEB-061 |
| [ ] | PRD-093 | Vendor and partner portals | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-094 | Admin panels and management consoles | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-095 | Business management platforms | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-096 | Booking and appointment systems | 🟡 Partly | Product: Business Software (partly) | WEB-067 |
| [ ] | PRD-097 | Project and task management platforms | 🟡 Partly | Product: Business Software (partly) | WEB-066 |
| [ ] | PRD-098 | Workflow and approval systems | 🟡 Partly | Product: Business Software (partly) | WEB-071 |
| [ ] | PRD-099 | Inventory and order management applications | 🟡 Partly | Product: Business Software (partly) | WEB-042 |
| [ ] | PRD-100 | Document management systems | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-101 | Learning and training platforms | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-102 | Reporting and analytics applications | 🟡 Partly | Product: Business Software (partly) | PRD-083 |
| [ ] | PRD-103 | CRM and ERP-style business platforms | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-104 | Real-time and collaborative web applications | 🟡 Partly | Product: Business Software (partly) | — |
| [ ] | PRD-105 | Progressive web applications where appropriate | 🟡 Partly | Product: Business Software (partly) | — |

### T-PRD-07

#### Mobile Product Development

- **Slug:** `mobile-product-development`  
- **Services on this page:** 19 (PRD-106 – PRD-124)  
- **Problem it solves:** Users need the service on their phones.  
- **Example (illustrative):** A field staff app records visits.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-106 | Android application development | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-107 | iOS application development | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-108 | Cross-platform mobile application development | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-109 | Native mobile application development | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-110 | Flutter application development | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-111 | React Native application development | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-112 | Mobile SaaS applications | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-113 | Customer-facing mobile products | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-114 | Employee and field-service applications | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-115 | On-demand service applications | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-116 | Marketplace mobile applications | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-117 | Location-aware applications | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-118 | Mobile dashboards and reporting | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-119 | Mobile payment integration | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-120 | Push notification integration | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-121 | Mobile API and backend integration | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-122 | Mobile security and testing | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-123 | App release and store-submission support | ✅ Exists | Product: Mobile Applications | — |
| [ ] | PRD-124 | Mobile maintenance and enhancement | ✅ Exists | Product: Mobile Applications | — |

### T-PRD-08

#### AI-Powered Product Development

- **Slug:** `ai-powered-product-development`  
- **Services on this page:** 22 (PRD-125 – PRD-146)  
- **Problem it solves:** A product needs intelligent features.  
- **Example (illustrative):** An app summarises uploaded documents.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-125 | AI-powered product development | 🆕 New | — | — |
| [ ] | PRD-126 | Generative AI applications | 🆕 New | — | — |
| [ ] | PRD-127 | LLM-powered product features | 🆕 New | — | — |
| [ ] | PRD-128 | AI chatbot and conversational product development | 🆕 New | — | — |
| [ ] | PRD-129 | AI assistants and copilots | 🆕 New | — | — |
| [ ] | PRD-130 | AI agent and multi-agent systems | 🆕 New | — | — |
| [ ] | PRD-131 | Retrieval-Augmented Generation (RAG) applications | 🆕 New | — | AI-014 |
| [ ] | PRD-132 | Enterprise knowledge assistants | 🆕 New | — | — |
| [ ] | PRD-133 | AI-powered search and discovery | 🆕 New | — | AI-058 |
| [ ] | PRD-134 | Intelligent document processing | 🆕 New | — | AI-045 |
| [ ] | PRD-135 | Document extraction, classification and summarization | 🆕 New | — | — |
| [ ] | PRD-136 | AI report and content generation | 🆕 New | — | — |
| [ ] | PRD-137 | Recommendation and personalization systems | 🆕 New | — | — |
| [ ] | PRD-138 | Natural Language Processing (NLP) applications | 🆕 New | — | AI-027 |
| [ ] | PRD-139 | Computer vision applications | 🆕 New | — | — |
| [ ] | PRD-140 | Image and video intelligence features | 🆕 New | — | — |
| [ ] | PRD-141 | Speech and voice-enabled applications | 🆕 New | — | — |
| [ ] | PRD-142 | Machine learning product development | 🆕 New | — | — |
| [ ] | PRD-143 | Predictive analytics and forecasting features | 🆕 New | — | — |
| [ ] | PRD-144 | Model integration, deployment and monitoring | 🆕 New | — | — |
| [ ] | PRD-145 | AI evaluation, quality and safety testing | 🆕 New | — | — |
| [ ] | PRD-146 | AI feature optimization and maintenance | 🆕 New | — | — |

### T-PRD-09

#### Automation Product Development

- **Slug:** `automation-product-development`  
- **Services on this page:** 18 (PRD-147 – PRD-164)  
- **Problem it solves:** A repeat process needs its own software.  
- **Example (illustrative):** A tool collects, checks and routes applications.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-147 | Business process automation products | 🆕 New | — | — |
| [ ] | PRD-148 | Workflow automation platforms | 🆕 New | — | — |
| [ ] | PRD-149 | AI-powered workflow products | 🆕 New | — | — |
| [ ] | PRD-150 | Robotic Process Automation (RPA) solutions | 🆕 New | — | AI-005 |
| [ ] | PRD-151 | Low-code and no-code workflow products | 🆕 New | — | — |
| [ ] | PRD-152 | Document and data-entry automation | 🆕 New | — | — |
| [ ] | PRD-153 | Email and notification automation | 🆕 New | — | — |
| [ ] | PRD-154 | WhatsApp and customer communication automation | 🆕 New | — | — |
| [ ] | PRD-155 | Lead and sales process automation | 🆕 New | — | — |
| [ ] | PRD-156 | Marketing workflow automation | 🆕 New | — | — |
| [ ] | PRD-157 | HR and recruitment workflow automation | 🆕 New | — | — |
| [ ] | PRD-158 | Finance and invoice workflow automation | 🆕 New | — | — |
| [ ] | PRD-159 | Approval and escalation systems | 🆕 New | — | — |
| [ ] | PRD-160 | Task scheduling and orchestration | 🆕 New | — | — |
| [ ] | PRD-161 | Third-party application automation | 🆕 New | — | — |
| [ ] | PRD-162 | Integration and synchronization workflows | 🆕 New | — | — |
| [ ] | PRD-163 | Automation monitoring and exception handling | 🆕 New | — | — |
| [ ] | PRD-164 | Custom automation software products | 🆕 New | — | — |

### T-PRD-10

#### Marketplace & Multi-Sided Platform Development

- **Slug:** `marketplace-and-multi-sided-platform-development`  
- **Services on this page:** 19 (PRD-165 – PRD-183)  
- **Problem it solves:** Buyers and providers need one platform.  
- **Example (illustrative):** Customers compare and book listed service providers.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-165 | B2B marketplace development | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-166 | B2C marketplace development | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-167 | C2C marketplace development | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-168 | Multi-vendor marketplace development | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | WEB-036 |
| [ ] | PRD-169 | Product marketplace development | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-170 | Service marketplace development | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | WEB-073 |
| [ ] | PRD-171 | Freelance and talent marketplace development | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-172 | Job and recruitment platforms | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-173 | Rental and property platforms | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-174 | Booking and appointment marketplaces | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-175 | On-demand service platforms | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | PRD-115 |
| [ ] | PRD-176 | Vendor and partner management | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-177 | Seller onboarding and verification workflows | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-178 | Listings, catalogues and search | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-179 | Order, booking and fulfilment management | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-180 | Commission and transaction management | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-181 | Payment and payout integration | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-182 | Ratings, reviews and dispute workflows | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |
| [ ] | PRD-183 | Marketplace analytics and administration | 🟡 Partly | Web: E-commerce & Marketplaces (partly) | — |

### T-PRD-11

#### Enterprise Software & Business Platforms

- **Slug:** `enterprise-software-and-business-platforms`  
- **Services on this page:** 17 (PRD-184 – PRD-200)  
- **Problem it solves:** Departments use disconnected records.  
- **Example (illustrative):** One system manages requests across teams.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-184 | Enterprise software development | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-185 | Enterprise Resource Planning (ERP) solutions | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-186 | Customer Relationship Management (CRM) systems | ✅ Exists | Product: Business Software | WEB-063 |
| [ ] | PRD-187 | Human Resource Management Systems (HRMS) | ✅ Exists | Product: Business Software | WEB-065 |
| [ ] | PRD-188 | Employee and workforce management platforms | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-189 | Enterprise workflow and approval management | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-190 | Enterprise document management | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-191 | Knowledge and collaboration platforms | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-192 | Asset and equipment management | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-193 | Inventory and warehouse management | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-194 | Procurement and vendor management | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-195 | Operations and service management | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-196 | Enterprise reporting and dashboards | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-197 | Business process management systems | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-198 | Enterprise data management | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-199 | Role-based access and administration | ✅ Exists | Product: Business Software | — |
| [ ] | PRD-200 | Enterprise integrations and modernization | ✅ Exists | Product: Business Software | — |

### T-PRD-12

#### API, Backend & Systems Integration

- **Slug:** `api-backend-and-systems-integration`  
- **Services on this page:** 18 (PRD-201 – PRD-218)  
- **Problem it solves:** Products cannot exchange data safely.  
- **Example (illustrative):** A mobile app and billing system share records through an API.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-201 | Custom backend development | 🆕 New | — | — |
| [ ] | PRD-202 | REST API development | 🆕 New | — | — |
| [ ] | PRD-203 | GraphQL API development | 🆕 New | — | — |
| [ ] | PRD-204 | API design, documentation and versioning | 🆕 New | — | — |
| [ ] | PRD-205 | Third-party API integration | 🆕 New | — | WEB-089 |
| [ ] | PRD-206 | Payment gateway integration | 🆕 New | — | WEB-041 |
| [ ] | PRD-207 | Authentication and identity integrations | 🆕 New | — | — |
| [ ] | PRD-208 | CRM, ERP and business-system integration | 🆕 New | — | — |
| [ ] | PRD-209 | Microservices architecture | 🆕 New | — | — |
| [ ] | PRD-210 | Event-driven system design | 🆕 New | — | — |
| [ ] | PRD-211 | API gateway implementation | 🆕 New | — | — |
| [ ] | PRD-212 | Webhook development and integration | 🆕 New | — | — |
| [ ] | PRD-213 | Real-time communication and WebSocket systems | 🆕 New | — | — |
| [ ] | PRD-214 | Database design and optimization | 🆕 New | — | — |
| [ ] | PRD-215 | Data synchronization and migration | 🆕 New | — | — |
| [ ] | PRD-216 | Integration middleware and connectors | 🆕 New | — | — |
| [ ] | PRD-217 | Legacy system integration | 🆕 New | — | WEB-102 |
| [ ] | PRD-218 | API security and access management | 🆕 New | — | — |

### T-PRD-13

#### Data Engineering, Analytics & Business Intelligence Products

- **Slug:** `data-engineering-analytics-and-business-intelligence-products`  
- **Services on this page:** 17 (PRD-219 – PRD-235)  
- **Problem it solves:** Data is hard to collect and use.  
- **Example (illustrative):** A reporting product combines data from several sources.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-219 | Business Intelligence (BI) platform development | 🆕 New | — | — |
| [ ] | PRD-220 | Data analytics application development | 🆕 New | — | — |
| [ ] | PRD-221 | Custom analytics dashboards | 🆕 New | — | — |
| [ ] | PRD-222 | Data visualization products | 🆕 New | — | — |
| [ ] | PRD-223 | Real-time reporting and monitoring | 🆕 New | — | — |
| [ ] | PRD-224 | Data collection and processing systems | 🆕 New | — | — |
| [ ] | PRD-225 | ETL and ELT pipeline development | 🆕 New | — | — |
| [ ] | PRD-226 | Data warehouse solutions | 🆕 New | — | — |
| [ ] | PRD-227 | Data lake solutions | 🆕 New | — | — |
| [ ] | PRD-228 | Customer and user analytics | 🆕 New | — | — |
| [ ] | PRD-229 | Sales and marketing analytics | 🆕 New | — | — |
| [ ] | PRD-230 | Financial and operational analytics | 🆕 New | — | — |
| [ ] | PRD-231 | KPI monitoring platforms | 🆕 New | — | — |
| [ ] | PRD-232 | Predictive analytics applications | 🆕 New | — | AI-031 |
| [ ] | PRD-233 | Forecasting and decision-support tools | 🆕 New | — | — |
| [ ] | PRD-234 | Machine learning data pipelines | 🆕 New | — | — |
| [ ] | PRD-235 | Data quality and governance capabilities | 🆕 New | — | — |

### T-PRD-14

#### Cloud-Native Engineering & DevOps

- **Slug:** `cloud-native-engineering-and-devops`  
- **Services on this page:** 17 (PRD-236 – PRD-252)  
- **Problem it solves:** Releases and scaling are difficult.  
- **Example (illustrative):** Automated pipelines deploy tested changes.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-236 | Cloud-based product engineering | 🆕 New | — | — |
| [ ] | PRD-237 | Cloud-native application architecture | 🆕 New | — | — |
| [ ] | PRD-238 | AWS, Microsoft Azure and Google Cloud implementation | 🆕 New | — | — |
| [ ] | PRD-239 | Cloud environment and account setup | 🆕 New | — | — |
| [ ] | PRD-240 | Containerization with Docker | 🆕 New | — | — |
| [ ] | PRD-241 | Kubernetes-based orchestration where appropriate | 🆕 New | — | — |
| [ ] | PRD-242 | Serverless application development | 🆕 New | — | — |
| [ ] | PRD-243 | Cloud database and storage integration | 🆕 New | — | — |
| [ ] | PRD-244 | Infrastructure as Code (IaC) | 🆕 New | — | WEB-162 |
| [ ] | PRD-245 | CI/CD pipeline implementation | 🆕 New | — | — |
| [ ] | PRD-246 | Build, release and deployment automation | 🆕 New | — | — |
| [ ] | PRD-247 | Monitoring, logging and alerting | 🆕 New | — | — |
| [ ] | PRD-248 | High-availability architecture | 🆕 New | — | — |
| [ ] | PRD-249 | Backup and disaster recovery planning | 🆕 New | — | WEB-166 |
| [ ] | PRD-250 | Cloud cost and resource optimization | 🆕 New | — | — |
| [ ] | PRD-251 | Environment management and configuration | 🆕 New | — | — |
| [ ] | PRD-252 | Scalability and reliability engineering | 🆕 New | — | — |

### T-PRD-15

#### Product Security, Testing & Quality Engineering

- **Slug:** `product-security-testing-and-quality-engineering`  
- **Services on this page:** 17 (PRD-253 – PRD-269)  
- **Problem it solves:** Defects and weaknesses reach users.  
- **Example (illustrative):** Key journeys are tested before each release.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-253 | Quality assurance planning | 🆕 New | — | — |
| [ ] | PRD-254 | Manual and exploratory testing | 🆕 New | — | — |
| [ ] | PRD-255 | Automated test development | 🆕 New | — | — |
| [ ] | PRD-256 | Functional and regression testing | 🆕 New | — | — |
| [ ] | PRD-257 | API and integration testing | 🆕 New | — | — |
| [ ] | PRD-258 | Database testing | 🆕 New | — | — |
| [ ] | PRD-259 | Web and mobile application testing | 🆕 New | — | — |
| [ ] | PRD-260 | Cross-browser and device testing | 🆕 New | — | — |
| [ ] | PRD-261 | Performance and load testing | 🆕 New | — | — |
| [ ] | PRD-262 | Stress and reliability testing | 🆕 New | — | — |
| [ ] | PRD-263 | Security testing and vulnerability assessment | 🆕 New | — | — |
| [ ] | PRD-264 | Authentication and authorization testing | 🆕 New | — | — |
| [ ] | PRD-265 | Accessibility testing | 🆕 New | — | — |
| [ ] | PRD-266 | User acceptance testing (UAT) support | 🆕 New | — | — |
| [ ] | PRD-267 | Code quality and maintainability review | 🆕 New | — | — |
| [ ] | PRD-268 | Release-readiness validation | 🆕 New | — | — |
| [ ] | PRD-269 | Defect tracking and resolution support | 🆕 New | — | — |

### T-PRD-16

#### Product Deployment, Release & Launch

- **Slug:** `product-deployment-release-and-launch`  
- **Services on this page:** 14 (PRD-270 – PRD-283)  
- **Problem it solves:** Launch steps are unplanned.  
- **Example (illustrative):** A checklist covers release, rollback and monitoring.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-270 | Production-readiness assessment | 🆕 New | — | — |
| [ ] | PRD-271 | Deployment planning and execution | 🆕 New | — | — |
| [ ] | PRD-272 | Cloud and server deployment | 🆕 New | — | — |
| [ ] | PRD-273 | Domain, DNS and SSL/TLS configuration | 🆕 New | — | — |
| [ ] | PRD-274 | Production database setup and migration | 🆕 New | — | — |
| [ ] | PRD-275 | CI/CD and release pipeline setup | 🆕 New | — | — |
| [ ] | PRD-276 | Web application launch support | 🆕 New | — | — |
| [ ] | PRD-277 | Mobile application publishing support | 🆕 New | — | — |
| [ ] | PRD-278 | Google Play and Apple App Store submission assistance | 🆕 New | — | — |
| [ ] | PRD-279 | Environment and configuration management | 🆕 New | — | — |
| [ ] | PRD-280 | Release and version management | 🆕 New | — | — |
| [ ] | PRD-281 | Production monitoring setup | 🆕 New | — | — |
| [ ] | PRD-282 | Post-deployment validation | 🆕 New | — | — |
| [ ] | PRD-283 | Launch documentation and handover | 🆕 New | — | — |

### T-PRD-17

#### Product Maintenance, Support & Continuous Engineering

- **Slug:** `product-maintenance-support-and-continuous-engineering`  
- **Services on this page:** 15 (PRD-284 – PRD-298)  
- **Problem it solves:** The product degrades after launch.  
- **Example (illustrative):** Reported problems are tracked and fixed in cycles.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-284 | Ongoing product maintenance | 🆕 New | — | — |
| [ ] | PRD-285 | Bug investigation and resolution | 🆕 New | — | — |
| [ ] | PRD-286 | Security patches and dependency updates | 🆕 New | — | — |
| [ ] | PRD-287 | Framework and platform upgrades | 🆕 New | — | — |
| [ ] | PRD-288 | Performance optimization | 🆕 New | — | — |
| [ ] | PRD-289 | Database and infrastructure maintenance | 🆕 New | — | — |
| [ ] | PRD-290 | Third-party integration maintenance | 🆕 New | — | — |
| [ ] | PRD-291 | Product monitoring and incident support | 🆕 New | — | — |
| [ ] | PRD-292 | Feature enhancements and new releases | 🆕 New | — | — |
| [ ] | PRD-293 | Technical debt reduction and refactoring | 🆕 New | — | — |
| [ ] | PRD-294 | Compatibility updates | 🆕 New | — | — |
| [ ] | PRD-295 | Backup and recovery support | 🆕 New | — | — |
| [ ] | PRD-296 | Documentation updates | 🆕 New | — | — |
| [ ] | PRD-297 | Product stability and scalability improvements | 🆕 New | — | — |
| [ ] | PRD-298 | Continuous engineering support | 🆕 New | — | — |

### T-PRD-18

#### Product Growth, Analytics & Optimization

- **Slug:** `product-growth-analytics-and-optimization`  
- **Services on this page:** 14 (PRD-299 – PRD-312)  
- **Problem it solves:** The team cannot see how users behave.  
- **Example (illustrative):** Sign-up drop-off is measured and improved.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-299 | Product analytics implementation | 🆕 New | — | — |
| [ ] | PRD-300 | User behaviour analysis | 🆕 New | — | — |
| [ ] | PRD-301 | Product funnel analysis | 🆕 New | — | — |
| [ ] | PRD-302 | Activation and onboarding optimization | 🆕 New | — | — |
| [ ] | PRD-303 | User engagement analysis | 🆕 New | — | — |
| [ ] | PRD-304 | Retention and churn analysis | 🆕 New | — | — |
| [ ] | PRD-305 | Feature adoption measurement | 🆕 New | — | — |
| [ ] | PRD-306 | Conversion rate optimization | 🆕 New | — | WEB-119 |
| [ ] | PRD-307 | A/B and product experimentation support | 🆕 New | — | — |
| [ ] | PRD-308 | Customer feedback analysis | 🆕 New | — | — |
| [ ] | PRD-309 | Product usability improvement | 🆕 New | — | — |
| [ ] | PRD-310 | Product-led growth consulting | 🆕 New | — | — |
| [ ] | PRD-311 | Product KPI and performance reporting | 🆕 New | — | — |
| [ ] | PRD-312 | Roadmap review and optimization | 🆕 New | — | — |

### T-PRD-19

#### Product Modernization & Digital Transformation

- **Slug:** `product-modernization-and-digital-transformation`  
- **Services on this page:** 16 (PRD-313 – PRD-328)  
- **Problem it solves:** Old software is costly to change.  
- **Example (illustrative):** One legacy module is rebuilt at a time.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | PRD-313 | Legacy software modernization | 🆕 New | — | — |
| [ ] | PRD-314 | Legacy application migration | 🆕 New | — | — |
| [ ] | PRD-315 | Monolith modernization and service decomposition | 🆕 New | — | — |
| [ ] | PRD-316 | Desktop-to-web application transformation | 🆕 New | — | — |
| [ ] | PRD-317 | Web-to-mobile product extension | 🆕 New | — | — |
| [ ] | PRD-318 | Manual-process digitization | 🆕 New | — | — |
| [ ] | PRD-319 | Custom software-to-SaaS transformation | 🆕 New | — | — |
| [ ] | PRD-320 | AI integration into existing products | 🆕 New | — | — |
| [ ] | PRD-321 | Automation integration into existing systems | 🆕 New | — | — |
| [ ] | PRD-322 | Database modernization | 🆕 New | — | — |
| [ ] | PRD-323 | API modernization | 🆕 New | — | — |
| [ ] | PRD-324 | UI/UX redesign and modernization | 🆕 New | — | — |
| [ ] | PRD-325 | Cloud migration | 🆕 New | — | WEB-165 |
| [ ] | PRD-326 | Application re-engineering | 🆕 New | — | — |
| [ ] | PRD-327 | Platform performance and scalability improvement | 🆕 New | — | — |
| [ ] | PRD-328 | System consolidation and integration | 🆕 New | — | — |

---

## 5. AI & Automation  (`AI-`)

Area hub page: `/services/ai-automation`. It lists the 10 category pages below as cards.

| Task | Category page | Slug | Services | Owner | Status |
|---|---|---|---|---|---|
| T-AI-01 | [AI Automation & Intelligent Agents](#t-ai-01) | `ai-automation-and-intelligent-agents` | 6 | | Not started |
| T-AI-02 | [Conversational AI, WhatsApp Automation & Voice AI](#t-ai-02) | `conversational-ai-whatsapp-automation-and-voice-ai` | 6 | | Not started |
| T-AI-03 | [Generative AI & Enterprise Knowledge Systems](#t-ai-03) | `generative-ai-and-enterprise-knowledge-systems` | 8 | | Not started |
| T-AI-04 | [Custom AI & Machine Learning Development](#t-ai-04) | `custom-ai-and-machine-learning-development` | 8 | | Not started |
| T-AI-05 | [Data Science, Analytics & Business Intelligence](#t-ai-05) | `data-science-analytics-and-business-intelligence` | 8 | | Not started |
| T-AI-06 | [Computer Vision & Image Intelligence](#t-ai-06) | `computer-vision-and-image-intelligence` | 8 | | Not started |
| T-AI-07 | [Document AI & Intelligent Data Processing](#t-ai-07) | `document-ai-and-intelligent-data-processing` | 8 | | Not started |
| T-AI-08 | [AI-Powered Software, Web & Mobile Applications](#t-ai-08) | `ai-powered-software-web-and-mobile-applications` | 8 | | Not started |
| T-AI-09 | [Enterprise Integration & API Engineering](#t-ai-09) | `enterprise-integration-and-api-engineering` | 8 | | Not started |
| T-AI-10 | [AI Consulting, Governance, Security & Support](#t-ai-10) | `ai-consulting-governance-security-and-support` | 10 | | Not started |

### T-AI-01

#### AI Automation & Intelligent Agents

- **Slug:** `ai-automation-and-intelligent-agents`  
- **Services on this page:** 6 (AI-001 – AI-006)  
- **Problem it solves:** Staff repeat the same multi-step tasks by hand.  
- **Example (illustrative):** A purchase request is routed, approved and recorded automatically.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-001 | Business Workflow Automation | ✅ Exists | AI: AI Agents; Internal Company Automation | — |
| [ ] | AI-002 | AI-Powered Process Automation | ✅ Exists | AI: AI Agents; Internal Company Automation | — |
| [ ] | AI-003 | AI Agent Development | ✅ Exists | AI: AI Agents; Internal Company Automation | — |
| [ ] | AI-004 | Multi-Agent Systems | ✅ Exists | AI: AI Agents; Internal Company Automation | — |
| [ ] | AI-005 | Robotic Process Automation (RPA) | ✅ Exists | AI: AI Agents; Internal Company Automation | — |
| [ ] | AI-006 | Business Process Optimization | ✅ Exists | AI: AI Agents; Internal Company Automation | — |

### T-AI-02

#### Conversational AI, WhatsApp Automation & Voice AI

- **Slug:** `conversational-ai-whatsapp-automation-and-voice-ai`  
- **Services on this page:** 6 (AI-007 – AI-012)  
- **Problem it solves:** Enquiries and calls wait for a person.  
- **Example (illustrative):** A clinic assistant collects appointment requests after hours.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-007 | WhatsApp Business Automation | ✅ Exists | AI: Assistants & Chatbots; Voice Solutions | — |
| [ ] | AI-008 | Website Chatbots | ✅ Exists | AI: Assistants & Chatbots; Voice Solutions | — |
| [ ] | AI-009 | Customer Support AI | ✅ Exists | AI: Assistants & Chatbots; Voice Solutions | — |
| [ ] | AI-010 | AI Voice Agents | ✅ Exists | AI: Assistants & Chatbots; Voice Solutions | — |
| [ ] | AI-011 | Voice-to-Text and Speech Solutions | ✅ Exists | AI: Assistants & Chatbots; Voice Solutions | — |
| [ ] | AI-012 | Omnichannel Conversational Systems | ✅ Exists | AI: Assistants & Chatbots; Voice Solutions | — |

### T-AI-03

#### Generative AI & Enterprise Knowledge Systems

- **Slug:** `generative-ai-and-enterprise-knowledge-systems`  
- **Services on this page:** 8 (AI-013 – AI-020)  
- **Problem it solves:** Staff lose time finding or writing information.  
- **Example (illustrative):** An employee asks a policy question and gets an answer with its source.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-013 | Custom AI Assistants | 🟡 Partly | AI: Knowledge Systems (partly) | — |
| [ ] | AI-014 | Retrieval-Augmented Generation (RAG) | 🟡 Partly | AI: Knowledge Systems (partly) | — |
| [ ] | AI-015 | Enterprise Knowledge Management | 🟡 Partly | AI: Knowledge Systems (partly) | — |
| [ ] | AI-016 | Generative Content Solutions | 🟡 Partly | AI: Knowledge Systems (partly) | — |
| [ ] | AI-017 | AI Research Assistants | 🟡 Partly | AI: Knowledge Systems (partly) | — |
| [ ] | AI-018 | Private and Customized LLM Solutions | 🟡 Partly | AI: Knowledge Systems (partly) | — |
| [ ] | AI-019 | LLM Fine-Tuning and Adaptation | 🟡 Partly | AI: Knowledge Systems (partly) | — |
| [ ] | AI-020 | AI Copilots | 🟡 Partly | AI: Knowledge Systems (partly) | — |

### T-AI-04

#### Custom AI & Machine Learning Development

- **Slug:** `custom-ai-and-machine-learning-development`  
- **Services on this page:** 8 (AI-021 – AI-028)  
- **Problem it solves:** Decisions rely on guesswork although past data exists.  
- **Example (illustrative):** A shop estimates next month's demand from sales history.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-021 | Predictive Modeling | 🆕 New | — | — |
| [ ] | AI-022 | Classification and Pattern Recognition | 🆕 New | — | — |
| [ ] | AI-023 | Forecasting Systems | 🆕 New | — | — |
| [ ] | AI-024 | Recommendation Engines | 🆕 New | — | — |
| [ ] | AI-025 | Anomaly Detection | 🆕 New | — | — |
| [ ] | AI-026 | Customer Analytics and Segmentation | 🆕 New | — | — |
| [ ] | AI-027 | Natural Language Processing (NLP) | 🆕 New | — | — |
| [ ] | AI-028 | Model Development and Deployment | 🆕 New | — | — |

### T-AI-05

#### Data Science, Analytics & Business Intelligence

- **Slug:** `data-science-analytics-and-business-intelligence`  
- **Services on this page:** 8 (AI-029 – AI-036)  
- **Problem it solves:** Figures are scattered and reports are slow.  
- **Example (illustrative):** A manager sees sales and dues on one dashboard.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-029 | Data Analysis | 🆕 New | — | — |
| [ ] | AI-030 | Business Intelligence Dashboards | 🆕 New | — | — |
| [ ] | AI-031 | Predictive Analytics | 🆕 New | — | — |
| [ ] | AI-032 | Prescriptive and Decision Analytics | 🆕 New | — | — |
| [ ] | AI-033 | Data Engineering and ETL | 🆕 New | — | — |
| [ ] | AI-034 | Data Warehousing | 🆕 New | — | — |
| [ ] | AI-035 | KPI and Performance Reporting | 🆕 New | — | — |
| [ ] | AI-036 | Data Quality and Governance | 🆕 New | — | — |

### T-AI-06

#### Computer Vision & Image Intelligence

- **Slug:** `computer-vision-and-image-intelligence`  
- **Services on this page:** 8 (AI-037 – AI-044)  
- **Problem it solves:** Visual checks are slow or inconsistent.  
- **Example (illustrative):** A camera flags possibly defective items for a person to check.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-037 | Image Classification | 🆕 New | — | — |
| [ ] | AI-038 | Object Detection and Tracking | 🆕 New | — | — |
| [ ] | AI-039 | Visual Quality Inspection | 🆕 New | — | — |
| [ ] | AI-040 | OCR and Image Text Extraction | 🆕 New | — | — |
| [ ] | AI-041 | Video Analytics | 🆕 New | — | — |
| [ ] | AI-042 | Safety and Compliance Monitoring | 🆕 New | — | — |
| [ ] | AI-043 | Retail and Facility Analytics | 🆕 New | — | — |
| [ ] | AI-044 | Medical and Scientific Image Analysis | 🆕 New | — | — |

### T-AI-07

#### Document AI & Intelligent Data Processing

- **Slug:** `document-ai-and-intelligent-data-processing`  
- **Services on this page:** 8 (AI-045 – AI-052)  
- **Problem it solves:** Details are typed from documents by hand.  
- **Example (illustrative):** Invoice details are extracted and sent for approval.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-045 | Intelligent Document Processing | ✅ Exists | AI: Document Processing | — |
| [ ] | AI-046 | Invoice and Receipt Processing | ✅ Exists | AI: Document Processing | — |
| [ ] | AI-047 | Form Processing | ✅ Exists | AI: Document Processing | — |
| [ ] | AI-048 | Contract and Agreement Analysis | ✅ Exists | AI: Document Processing | — |
| [ ] | AI-049 | Resume and Application Parsing | ✅ Exists | AI: Document Processing | — |
| [ ] | AI-050 | Document Classification | ✅ Exists | AI: Document Processing | — |
| [ ] | AI-051 | Data Extraction and Validation | ✅ Exists | AI: Document Processing | — |
| [ ] | AI-052 | Document Search and Summarization | ✅ Exists | AI: Document Processing | — |

### T-AI-08

#### AI-Powered Software, Web & Mobile Applications

- **Slug:** `ai-powered-software-web-and-mobile-applications`  
- **Services on this page:** 8 (AI-053 – AI-060)  
- **Problem it solves:** A business needs software with intelligent features.  
- **Example (illustrative):** A portal lets customers search records in plain language.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-053 | Custom Web Application Development | 🟡 Partly | Product catalogue (partly) | — |
| [ ] | AI-054 | Mobile Application Development | 🟡 Partly | Product catalogue (partly) | — |
| [ ] | AI-055 | AI SaaS Product Development | 🟡 Partly | Product catalogue (partly) | — |
| [ ] | AI-056 | Customer and Client Portals | 🟡 Partly | Product catalogue (partly) | — |
| [ ] | AI-057 | Internal Business Platforms | 🟡 Partly | Product catalogue (partly) | — |
| [ ] | AI-058 | AI-Powered Search and Discovery | 🟡 Partly | Product catalogue (partly) | — |
| [ ] | AI-059 | AI Product Features | 🟡 Partly | Product catalogue (partly) | — |
| [ ] | AI-060 | MVP and Prototype Development | 🟡 Partly | Product catalogue (partly) | — |

### T-AI-09

#### Enterprise Integration & API Engineering

- **Slug:** `enterprise-integration-and-api-engineering`  
- **Services on this page:** 8 (AI-061 – AI-068)  
- **Problem it solves:** Systems do not share data.  
- **Example (illustrative):** A new enquiry is created in the CRM automatically.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-061 | API Development and Integration | 🟡 Partly | AI and Web catalogues (partly) | — |
| [ ] | AI-062 | CRM Integration and Automation | 🟡 Partly | AI and Web catalogues (partly) | — |
| [ ] | AI-063 | ERP Integration | 🟡 Partly | AI and Web catalogues (partly) | — |
| [ ] | AI-064 | Helpdesk and Ticketing Integration | 🟡 Partly | AI and Web catalogues (partly) | — |
| [ ] | AI-065 | Database Integration | 🟡 Partly | AI and Web catalogues (partly) | — |
| [ ] | AI-066 | Third-Party SaaS Integration | 🟡 Partly | AI and Web catalogues (partly) | — |
| [ ] | AI-067 | Legacy System Modernization | 🟡 Partly | AI and Web catalogues (partly) | — |
| [ ] | AI-068 | Event-Driven and Real-Time Workflows | 🟡 Partly | AI and Web catalogues (partly) | — |

### T-AI-10

#### AI Consulting, Governance, Security & Support

- **Slug:** `ai-consulting-governance-security-and-support`  
- **Services on this page:** 10 (AI-069 – AI-078)  
- **Problem it solves:** The business is unsure where AI fits or how to control it.  
- **Example (illustrative):** A readiness review ranks three processes to try first.  
- **Owner:** _____  **Status:** Not started

| ✓ | ID | Service | Site status | Current catalogue | Same as |
|---|---|---|---|---|---|
| [ ] | AI-069 | AI Readiness Assessment | 🆕 New | — | — |
| [ ] | AI-070 | AI Strategy and Roadmap | 🆕 New | — | — |
| [ ] | AI-071 | Process Discovery and Automation Assessment | 🆕 New | — | — |
| [ ] | AI-072 | Proof of Concept (PoC) | 🆕 New | — | — |
| [ ] | AI-073 | AI Evaluation and Quality Testing | 🆕 New | — | — |
| [ ] | AI-074 | AI Security and Guardrails | 🆕 New | — | — |
| [ ] | AI-075 | AI Governance Support | 🆕 New | — | — |
| [ ] | AI-076 | MLOps and LLMOps | 🆕 New | — | — |
| [ ] | AI-077 | Maintenance and Optimization | 🆕 New | — | — |
| [ ] | AI-078 | Training and Enablement | 🆕 New | — | — |

---

## 6. Notes for the lead

- The PDF cuts off the *Simple description* column, so this file leaves it out. Send interns the original `.xlsx` for the full descriptions.
- *Delivery status* and *Priority* are **To confirm** for every row. Fill them in before the interns start, if you want them to work by priority.
- *Industries* is **Confirm per lead** for every row, so industry tagging is out of scope for these tasks.
- The *Your notes* column in the sheet is empty.

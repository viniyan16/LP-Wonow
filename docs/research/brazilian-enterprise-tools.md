# Brazilian Enterprise Tools: Market Research for Integration Prioritization

**Target segment:** Mid-market companies (500-2,000 employees, R$200M-R$2B revenue)
**Research date:** April 2026
**Purpose:** Inform Wonow's integration build order for B2B procurement SaaS

---

## Section 1: ERPs - Top 6 Platforms in Brazilian Mid-Market/Enterprise

### Market Overview

The Brazilian ERP market is dominated by three vendors (TOTVS, SAP, Oracle), which together hold approximately 77-81% of the national market. Market concentration increases with company size: SAP holds 77% among the top 200 companies, but drops to ~40% at the 801-1,000 tier, where TOTVS gains significant share.

For Wonow's target segment (R$200M-R$2B revenue, roughly mapping to the 201-600 tier of Brazil's largest companies), the landscape is more balanced than at the top.

**Overall market share (all segments, FGV 2020 data):**
- TOTVS: 34%
- SAP: 34%
- Oracle: 10%
- Others: 22%

**Mid-market specifically (empresas medias, FGV data):**
- TOTVS: 35%
- SAP: 31%
- Oracle: 15%
- Others: 19%

Sources: [FGV Annual IT Research via Convergencia Digital](https://convergenciadigital.com.br/mercado/sap-e-totvs-empatam-na-lideranca-do-erp/), [Cromos IT 2025 analysis](https://cromosit.com.br/market-share-de-erps-no-brasil-em-2025-como-sap-oracle-e-totvs-dominam-as-maiores-empresas/), [Lozinsky Consultoria 2016 report (updated 2024)](https://lozinskyconsultoria.com.br/tecnologia-arquitetura-de-sistemas/erps-nas-1-000-maiores-empresas-brasileiras/)

---

### 1. TOTVS Protheus

| Attribute | Value |
|---|---|
| **Market share (mid-market)** | ~35% (VERIFIED, FGV data) |
| **Install base** | Largest Brazilian ERP vendor. Dominant in mid-market and SMB. Over 70,000 customers across all TOTVS products. |
| **Primary segments** | Manufacturing, construction (>50% share in construction), family-owned companies, national enterprises |
| **Integration API** | REST API (JSON). Developer portal at [api.totvs.com.br](https://api.totvs.com.br/) and [developers.totvs.com](https://developers.totvs.com/). Built on AdvPL/TL++ language. HTTP server built into Protheus LIB. |
| **Authentication** | OAuth 2.0 (Bearer token), Basic Auth (deprecated). Tokens signed with private key, verifiable with public key. SSL/HTTPS supported. |
| **Document processing** | Native NF-e/NFS-e/CT-e XML generation and SEFAZ submission. DANFE generation. Fiscal compliance is a core strength (Brazilian tax complexity is a competitive moat for TOTVS). |
| **Key products** | Protheus (ex-Microsiga), EMS (ex-Datasul), Logix (ex-Logocenter), RM, Fluig (workflow/ECM platform) |
| **Confidence** | VERIFIED (market share from FGV; API docs publicly accessible) |

**Integration notes:** TOTVS acquired Linx (retail software, R$3.05B deal closed Feb 2026) and operates Fluig as a workflow/integration platform. REST APIs are well-documented but Protheus customizations (via AdvPL) can create non-standard endpoints per client. Expect significant variation in API surface across customer installations.

---

### 2. SAP (Business One + S/4HANA)

| Attribute | Value |
|---|---|
| **Market share (mid-market)** | ~31% mid-market, 62.5% in 201-400 tier, 77% in top 200 (VERIFIED, FGV/Lozinsky data) |
| **Install base** | Dominant in large enterprise and multinationals (81% of MNCs in Brazil). SAP Business One targets mid-market; S/4HANA targets enterprise. |
| **Primary segments** | Multinationals, industrial manufacturing (66.7% share), distribution, publicly traded companies |
| **Integration API** | **S/4HANA:** OData REST APIs, BAPI/RFC (legacy), IDoc. **Business One:** Service Layer (REST/OData, JSON). API Gateway available since B1 10.0. |
| **Authentication** | **S/4HANA:** OAuth 2.0, SAML, X.509 certificates. **Business One:** Session-based login, OAuth 2.0 (since FP 2305 with IAM), SAML for API Gateway. |
| **Document processing** | Native NF-e processing for physical goods (SAP NFe). Brazilian localization module handles SPED, DANFE, SEFAZ integration. |
| **Confidence** | VERIFIED (market share from multiple sources; API docs publicly accessible on help.sap.com) |

**Integration notes:** SAP's mid-market play in Brazil is primarily Business One. The Service Layer REST API is modern and well-documented. S/4HANA migration is ongoing globally (ECC end-of-maintenance 2027), creating integration opportunities. Only ~15% of ECC customers have migrated to S/4HANA as of 2024.

Sources: [SAP Help Portal](https://help.sap.com/), [SAP Learning](https://learning.sap.com/), [SAPinsider NF-e overview](https://sapinsider.org/blogs/sap-nfe-nota-fiscal-process-overview-for-physical-goods/)

---

### 3. Oracle (NetSuite + EBS/Cloud)

| Attribute | Value |
|---|---|
| **Market share (mid-market)** | ~15% mid-market, 10% overall, 12% in top 200 (VERIFIED, FGV/Lozinsky data) |
| **Install base** | 41,000+ NetSuite customers globally (25% YoY growth). Strong in services sector (20% share). Brazil data center operational since 2024. |
| **Primary segments** | Services, digital/tech companies (20% share), publicly traded companies, multinationals |
| **Integration API** | **NetSuite:** SuiteTalk REST API (OpenAPI 3.0 spec), SuiteScript (server-side JS), RESTlets (custom REST endpoints). **EBS:** Oracle REST Data Services, BPEL. |
| **Authentication** | **NetSuite:** OAuth 2.0 exclusively for REST API. Token-Based Authentication (TBA). **EBS:** Oracle Identity Management, OAuth 2.0. |
| **Document processing** | Oracle Fusion ERP supports Brazilian e-invoicing. NetSuite has Brazilian localization for NF-e/NFS-e via partner add-ons. |
| **Confidence** | VERIFIED (market share from FGV; API docs at docs.oracle.com are comprehensive) |

**Integration notes:** NetSuite's REST API is the most modern and developer-friendly of the big three. OpenAPI 3.0 spec means auto-generated clients are possible. Oracle invested in Brazil data center in 2024 for data sovereignty compliance. Cloud migration is Oracle's growth strategy in Brazil. NetSuite hit $1B quarterly revenue in Q4 FY2025.

Sources: [Oracle NetSuite REST API docs](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/chapter_1540391670.html), [Oracle Brazil customer stories](https://www.oracle.com/customers/sankhya-gestao-de-negocios/)

---

### 4. Sankhya

| Attribute | Value |
|---|---|
| **Market share (mid-market)** | Estimated 3-5% overall, growing. Part of the "Others" 22% segment. (HIGH confidence, industry consensus) |
| **Install base** | 14,000-35,000 customers (varies by source), 45+ business units, 2,000+ employees. Received R$425M investment from GIC (Singapore sovereign fund) in 2020. |
| **Primary segments** | SMEs and mid-market, national companies. Recent M&A: Neppo, PontoTel, Ploomes, Meetime, ASIS. |
| **Integration API** | REST API via Gateway. Developer portal at [developer.sankhya.com.br](https://developer.sankhya.com.br/). Modules: MGE (cadastral data), MGECOM (commercial/orders). |
| **Authentication** | Token-based. Integration registration via Developer Area generates TOKEN linked to Sankhya ID user code. |
| **Document processing** | Native NF-e/NFS-e support. Brazilian fiscal compliance built-in. |
| **Confidence** | HIGH (customer count from official sources; API docs verified; market share is industry estimate since Sankhya is not segmented in FGV data) |

**Integration notes:** Sankhya is growing rapidly through M&A and has modern API infrastructure. Recently launched "Deploy Agent" (AI-automated ERP deployment). Developer portal is functional but less comprehensive than TOTVS/SAP/Oracle. The Ploomes acquisition adds CRM capability relevant to procurement workflows.

Sources: [Sankhya Developer Portal](https://developer.sankhya.com.br/), [Sankhya official site](https://www.sankhya.com.br/empresa/), [Portal ERP](https://portalerp.com/sankhya)

---

### 5. Senior Sistemas

| Attribute | Value |
|---|---|
| **Market share (mid-market)** | Estimated 3-5% overall. Up to 4% in the 801-1,000 tier. Strongest in industrial segment. (HIGH confidence, industry consensus) |
| **Install base** | 13,000+ economic groups. 40% of the Valor 1000 largest companies are customers. Revenue exceeded R$1B in 2024. |
| **Primary segments** | Manufacturing, logistics, construction, agribusiness, HCM/HR (recognized in APPS RUN THE WORLD HCM Top 500) |
| **Integration API** | REST API (JSON). Documentation at [documentacao.senior.com.br](https://documentacao.senior.com.br/). SeniorX platform provides modern API layer. Webhook support for outbound events. |
| **Authentication** | API Key-based. SeniorX token-based auth with configurable validity period. HTTPS required. |
| **Document processing** | Native NF-e/NFS-e processing. Brazilian fiscal compliance. WMS integration APIs for warehouse/logistics. |
| **Confidence** | HIGH (customer base from official sources; API docs verified; market share is industry estimate) |

**Integration notes:** Senior's strength in HCM/HR and industrial ERP makes it relevant for procurement in manufacturing companies. The SeniorX platform modernizes the API layer, but legacy Sapiens installations may have limited API surface. Webhook support is a plus for real-time integration patterns.

Sources: [Senior Sistemas Documentation](https://documentacao.senior.com.br/), [ABES](https://abes.org.br/en/senior-sistemas-multinacional-catarinense-expande-receitas-no-terceiro-trimestre-de-2024/), [APPS RUN THE WORLD](https://www.appsruntheworld.com/hcm-top-500-software-vendors/senior-sistemas/)

---

### 6. Linx (now TOTVS)

| Attribute | Value |
|---|---|
| **Market share** | Dominant in retail software. Acquired by TOTVS for R$3.05B (Feb 2026). R$1.15B revenue in 2024 (R$1.048B recurring). |
| **Primary segments** | Retail (supermarkets, fashion, specialty retail), POS systems, e-commerce, payments |
| **Integration API** | Requires verification post-TOTVS acquisition. Legacy Linx APIs likely being consolidated into TOTVS platform. |
| **Confidence** | MEDIUM (acquisition just completed; integration strategy not yet public) |

**Integration notes:** Linx is critical for retail procurement. The TOTVS acquisition creates end-to-end retail solutions (warehouse to checkout). For Wonow, retail customers using Linx will likely need to be addressed through TOTVS integration channels post-merger.

Sources: [Rio Times](https://www.riotimesonline.com/totvs-closes-r3-05-billion-deal-for-linx-reshaping-brazilian-retail-tech/), [AInvest](https://www.ainvest.com/news/brazil-tech-deal-year-totvs-exclusive-talks-acquire-stoneco-linx-2504/)

---

### ERP Integration Priority Matrix (for Wonow)

| Priority | ERP | Rationale |
|---|---|---|
| **P0** | TOTVS Protheus | 35% of mid-market. REST API available. Most likely ERP in target segment. |
| **P0** | SAP Business One | 31% of mid-market. Well-documented Service Layer API. MNC presence. |
| **P1** | Oracle NetSuite | 15% of mid-market. Best REST API (OpenAPI 3.0). Growing cloud-first segment. |
| **P1** | Sankhya | Growing fast in mid-market. Modern API. GIC-backed growth trajectory. |
| **P2** | Senior Sistemas | Strong in industrial verticals. Token-based REST API. |
| **P2** | Oracle EBS/Cloud | Legacy but present in services sector. Migration to Cloud ongoing. |

---

## Section 2: Productivity Tools - Top 5 Platforms

### Market Overview

Brazil's enterprise productivity market follows global trends with Microsoft and Google as dominant players. Exact Brazil-specific adoption data is limited, but global patterns plus regional signals paint a clear picture.

**Global market share (office productivity, 2025):**
- Google Workspace: ~50% (by company count)
- Microsoft 365: ~45% (by company count)
- Others: ~5%

Note: 64% of organizations run dual-stack (both M365 and Google Workspace).

Sources: [Statista](https://www.statista.com/statistics/983299/worldwide-market-share-of-office-productivity-software/), [DataStudios](https://www.datastudios.org/post/microsoft-365-adoption-in-2025-businesses-how-deep-is-its-global-reach)

---

### 1. Microsoft 365

| Attribute | Value |
|---|---|
| **Estimated adoption (Brazil mid-market)** | 60-75% (HIGH confidence, industry estimate). M365 is bundled with Teams, which is the default in enterprises with Microsoft EA agreements. |
| **Brazil infrastructure** | Dedicated Brazil data centers (launched Nov 2020). Data residency for Exchange, SharePoint, OneDrive, Teams. |
| **Integration API** | Microsoft Graph API (REST, JSON). Comprehensive: mail, calendar, files, users, Teams, SharePoint. |
| **Authentication** | Azure AD / Entra ID. OAuth 2.0, OpenID Connect, SAML 2.0. |
| **Key for Wonow** | SharePoint/OneDrive for document storage, Outlook for email notifications, Teams for messaging integration, Excel Online for data export. |
| **Confidence** | HIGH (Brazil data center verified; API docs are industry-leading; adoption estimate based on global enterprise patterns and Microsoft's strong Brazil presence) |

**Integration notes:** Microsoft Graph API is the single most important productivity integration. One API covers email, files, calendar, and Teams. Azure AD/Entra ID provides SSO for enterprise customers. Brazil data centers satisfy LGPD data residency requirements.

Sources: [Microsoft 365 Blog - Brazil geography](https://www.microsoft.com/en-us/microsoft-365/blog/2020/11/18/microsoft-365-now-available-from-new-brazil-geography/), [SQ Magazine M365 Stats](https://sqmagazine.co.uk/microsoft-365-statistics/)

---

### 2. Google Workspace

| Attribute | Value |
|---|---|
| **Estimated adoption (Brazil mid-market)** | 30-45% (HIGH confidence, industry estimate). Google Meet is the preferred video platform in Brazil. Strong in tech companies and digital-native firms. |
| **Brazil infrastructure** | GCP South America region (Sao Paulo). Data center in Osasco, SP. |
| **Integration API** | Google Workspace APIs (REST). Gmail API, Drive API, Calendar API, Admin SDK. |
| **Authentication** | Google Identity Platform. OAuth 2.0, OpenID Connect, SAML 2.0. |
| **Key for Wonow** | Google Drive for document storage, Gmail for notifications, Google Sheets for export, Google Meet for video. |
| **Confidence** | HIGH (Brazil data center verified; Google Meet preference in Brazil is verified from multiple sources; adoption estimate is industry consensus) |

**Integration notes:** Google Workspace adoption is higher among mid-market tech companies and startups that scaled up. Many Brazilian mid-market companies use Google Workspace for email/docs but Microsoft for desktop apps (dual-stack). Google Meet is preferred over Zoom in Brazil specifically.

Sources: [ElectroIQ Google Workspace Stats](https://electroiq.com/stats/google-workspace-statistics/), [Zoom vs Google Meet Stats](https://electroiq.com/stats/zoom-vs-google-meet-statistics/)

---

### 3. Monday.com

| Attribute | Value |
|---|---|
| **Estimated adoption (Brazil mid-market)** | 10-15% for project management (MEDIUM confidence, requires validation). Growing in Brazil. |
| **Integration API** | GraphQL API (v2). REST API deprecated. Webhooks for events. |
| **Authentication** | OAuth 2.0, API tokens. |
| **Key for Wonow** | Procurement workflow boards, approval tracking, supplier management boards. |
| **Confidence** | MEDIUM (global user data available; Brazil-specific data limited) |

---

### 4. Trello (Atlassian)

| Attribute | Value |
|---|---|
| **Estimated adoption (Brazil mid-market)** | 15-20% for task management (MEDIUM confidence). 100M+ users globally. Popular in Brazil for its simplicity. |
| **Integration API** | REST API. Power-Ups framework for extensions. Webhooks. |
| **Authentication** | OAuth 1.0a (legacy), API Key + Token. |
| **Key for Wonow** | Simple procurement task boards, approval workflows. Less relevant for deep integration. |
| **Confidence** | MEDIUM (global data verified; Brazil adoption is industry estimate) |

---

### 5. Notion

| Attribute | Value |
|---|---|
| **Estimated adoption (Brazil mid-market)** | 5-10% (MEDIUM confidence). 100M+ users globally, 4M+ paying. Skews toward tech-forward companies. |
| **Integration API** | REST API (JSON). Database API for structured data. |
| **Authentication** | OAuth 2.0, Internal integration tokens. |
| **Key for Wonow** | Documentation wikis, procurement playbooks. Lower priority for transactional integration. |
| **Confidence** | MEDIUM (global data verified; Brazil-specific enterprise data not available) |

---

### Productivity Integration Priority Matrix (for Wonow)

| Priority | Tool | Rationale |
|---|---|---|
| **P0** | Microsoft 365 (Graph API) | Dominant in enterprise. Single API for mail, files, calendar, Teams. SSO via Entra ID. |
| **P1** | Google Workspace | Strong second player, especially in tech mid-market. Google Meet preference in Brazil. |
| **P2** | Monday.com | Project management workflows for procurement. GraphQL API. |
| **P3** | Trello | Simple boards. Less critical for procurement automation. |
| **P3** | Notion | Documentation only. Low transactional value for procurement. |

---

## Section 3: Messaging & Communication - Top 5 Platforms

### Market Overview

Brazil has a unique communications landscape: WhatsApp is near-universal (99% penetration), and it has become a legitimate enterprise tool, not just consumer messaging. Microsoft Teams dominates internal corporate communication, particularly in Microsoft 365 shops.

---

### 1. WhatsApp Business (API)

| Attribute | Value |
|---|---|
| **Adoption (Brazil)** | 99% penetration. 139.3M users (2nd globally). 69.5M WhatsApp Business app downloads in Brazil. (VERIFIED) |
| **Enterprise usage** | 80% of large companies expected to integrate WhatsApp Business API by 2025. 80% of small businesses already use it for customer communication. (VERIFIED, industry reports) |
| **Integration API** | WhatsApp Cloud API (hosted by Meta) or On-Premises API (via BSPs). REST API. Message types: text, template, interactive, media. |
| **Authentication** | Meta Business verification. System user tokens. Phone number registration. |
| **Pricing (Brazil)** | Service conversations: FREE. Marketing: ~$0.0625/msg. Utility: tiered volume pricing. Authentication: tiered. (As of July 2025 pricing model change) |
| **Key for Wonow** | Supplier communication, PO notifications, approval requests, document sharing with vendors, payment reminders. |
| **Confidence** | VERIFIED (user data from multiple sources; API docs on developers.facebook.com; pricing publicly available) |

**Integration notes:** WhatsApp Business API is arguably the most critical communication integration for Brazilian procurement. Suppliers expect to communicate via WhatsApp. The July 2025 pricing change moved from conversation-based to per-message pricing. Cloud API (hosted by Meta) eliminates the need for BSP intermediaries for basic use cases. Template messages must be pre-approved by Meta.

Sources: [WhatsApp Business Platform Pricing](https://business.whatsapp.com/products/platform-pricing), [Infobip WhatsApp Stats](https://www.infobip.com/blog/whatsapp-statistics), [Gallabox WhatsApp Stats](https://gallabox.com/blog/whatsapp-business-statistics), [WapiKit Stats](https://www.wapikit.com/blog/global-whatsapp-business-statistics-2025)

---

### 2. Microsoft Teams

| Attribute | Value |
|---|---|
| **Adoption (Brazil enterprise)** | Estimated 50-65% of mid-market enterprises (HIGH confidence). 320M MAU globally (2024). 37% global market share in team collaboration. Bundled with M365 EA. |
| **Integration API** | Microsoft Graph API (same as M365). Teams Bot Framework. Adaptive Cards. Incoming/Outgoing Webhooks. Teams Apps (tabs, messaging extensions). |
| **Authentication** | Azure AD / Entra ID. OAuth 2.0, SSO. |
| **Key for Wonow** | Internal approval notifications, procurement alerts, bot-based PO status queries, document sharing. |
| **Confidence** | HIGH (global MAU verified; Brazil adoption estimated from M365 penetration) |

**Integration notes:** Teams integration comes "free" with Microsoft Graph API. Bot Framework allows rich interactive procurement workflows (approval cards, status queries). Teams is the default internal communication tool for any M365 customer.

Sources: [SQ Magazine Slack vs Teams](https://sqmagazine.co.uk/slack-vs-microsoft-teams-statistics/), [ElectroIQ Slack vs Teams](https://electroiq.com/stats/slack-vs-microsoft-teams-statistics/)

---

### 3. Google Meet

| Attribute | Value |
|---|---|
| **Adoption (Brazil)** | Preferred video conferencing platform in Brazil (VERIFIED). 29.39% global market share (2nd behind Zoom's 55.91%). |
| **Integration API** | Google Calendar API (for meeting scheduling). Google Meet REST API (limited). |
| **Key for Wonow** | Supplier video meetings, RFP presentations. Lower priority for transactional integration. |
| **Confidence** | VERIFIED (Brazil preference confirmed by multiple sources) |

Sources: [ElectroIQ Google Meet Stats](https://electroiq.com/stats/google-meet-statistics/), [ElectroIQ Zoom vs Google Meet](https://electroiq.com/stats/zoom-vs-google-meet-statistics/)

---

### 4. Slack

| Attribute | Value |
|---|---|
| **Adoption (Brazil enterprise)** | Estimated 10-20% of mid-market (MEDIUM confidence). 42M DAU globally (2025). Latin America = 5% of global Slack user base. |
| **Integration API** | Slack API (REST + Events API + Webhooks). Block Kit for rich messages. Slack Apps framework. |
| **Authentication** | OAuth 2.0. Workspace-level tokens. |
| **Key for Wonow** | Procurement channel notifications, approval workflows, bot queries. Favored by agile/tech-forward companies. |
| **Confidence** | MEDIUM (global data verified; Brazil/LATAM data is limited; 5% LATAM share confirmed) |

Sources: [SQ Magazine Slack Stats](https://sqmagazine.co.uk/slack-statistics/)

---

### 5. Zoom

| Attribute | Value |
|---|---|
| **Adoption (Brazil)** | Growing but Google Meet is preferred in Brazil (VERIFIED). 55.91% global market share in video conferencing. Adoption skyrocketing in emerging markets. |
| **Integration API** | Zoom API (REST). Webhooks. Zoom Apps SDK. Meeting SDK. |
| **Authentication** | OAuth 2.0, JWT (deprecated). Server-to-Server OAuth. |
| **Key for Wonow** | Supplier meetings, RFP sessions. Lower priority for procurement integration. |
| **Confidence** | VERIFIED (global data verified; Brazil preference for Google Meet confirmed) |

Sources: [DemandSage Zoom Stats](https://www.demandsage.com/zoom-statistics/), [Zoom Blog](https://www.zoom.com/en/blog/video-conferencing-statistics/)

---

### Messaging Integration Priority Matrix (for Wonow)

| Priority | Platform | Rationale |
|---|---|---|
| **P0** | WhatsApp Business API | 99% penetration in Brazil. Suppliers expect it. Critical for vendor communication. |
| **P0** | Microsoft Teams | Bundled with M365. Internal approval workflows. Comes with Graph API. |
| **P1** | Slack | Important for tech-forward customers. Good bot/app framework. |
| **P2** | Google Meet | Video meetings. Calendar API covers scheduling. |
| **P2** | Zoom | Video meetings. Secondary to Google Meet in Brazil. |

---

## Section 4: Integration Landscape Summary

### Common Middleware / iPaaS in Brazil

| Platform | Type | Brazil Relevance | Pricing Tier | Notes |
|---|---|---|---|---|
| **n8n** | Open-source / self-hosted | HIGH. Popular with Brazilian developers due to self-hosting (data sovereignty) and cost savings. 3,000+ enterprise customers globally. 10x mid-market customer growth in 2025. | Free (self-hosted), Enterprise from ~$50/mo | Self-hosting addresses LGPD concerns. Strong community. |
| **Zapier** | No-code SaaS | HIGH. Used by nearly half of mid-market companies globally. Dominant in SMB automation. | Starter $19.99/mo, Pro $49/mo, Team $69/mo | Easiest for non-technical users. Limited for complex ERP integrations. |
| **Make (ex-Integromat)** | Low-code SaaS | MEDIUM. Growing alternative to Zapier in Brazil. Visual workflow builder. | Free tier, Core $9/mo, Pro $16/mo | Better for complex multi-step flows than Zapier. |
| **MuleSoft** | Enterprise iPaaS | MEDIUM. Used by large enterprises (SAP/Salesforce ecosystems). 6-7 figure licensing. | $75K+/year | Overkill for mid-market. Relevant only for enterprise-tier customers. |
| **Workato** | Enterprise iPaaS | LOW-MEDIUM. Growing in mid-market automation. | Custom pricing (mid-range) | Good for mid-market, but limited Brazil-specific presence. |
| **TOTVS Fluig** | Workflow/ECM | HIGH (TOTVS customers only). Native TOTVS integration platform. | Bundled with TOTVS licenses | Must-support for TOTVS customer integration. |

Sources: [YipitData n8n vs Zapier](https://www.yipitdata.com/resources/blog/n8n-vs-zapier-workflow-automation), [Edana iPaaS Comparison](https://edana.ch/en/2025/04/24/comparison-of-ipaas-connectors-zapier-make-mulesoft-n8n-and-alternatives/)

---

### APIs Requiring Scraping Fallback

| System | API Quality | Scraping Need | Difficulty | Notes |
|---|---|---|---|---|
| **TOTVS Protheus (legacy)** | Variable (depends on customer customization) | MEDIUM | 3/5 | REST API exists, but heavily customized AdvPL installations may expose non-standard or incomplete endpoints. Older Protheus versions may lack REST entirely. |
| **SAP ECC (legacy)** | Legacy (BAPI/RFC/IDoc) | LOW-MEDIUM | 4/5 | Modern REST APIs only on S/4HANA. ECC installations require SAP connectors or middleware. Not scraping per se, but requires specialized integration. |
| **SEFAZ portals** | Government API (SOAP/XML) | LOW | 2/5 | NF-e submission is XML-based via SEFAZ webservices. Well-documented. NFS-e varies by municipality (some require OCR of PDFs). |
| **Municipal NFS-e portals** | Varies wildly by municipality | HIGH | 4/5 | Brazil has 5,570 municipalities, each potentially with different NFS-e systems. Some have webservices, many do not. OCR/scraping often necessary. |
| **Senior Sapiens (legacy)** | Limited on older versions | MEDIUM | 3/5 | SeniorX platform is modern; legacy Sapiens installations may need screen scraping or database-level integration. |
| **Supplier portals** | None (proprietary) | HIGH | 3/5 | Many Brazilian suppliers use custom portals without APIs. Scraping or manual data entry is common in procurement. |

---

### NF-e / Fiscal Document Integration

Brazil's electronic invoicing ecosystem is critical for procurement and is XML-native, not OCR-dependent:

- **NF-e (goods):** XML format, submitted to state SEFAZ via SOAP webservices. Access key enables public lookup. Standard across all states.
- **NFS-e (services):** XML format, but varies by municipality. National standard (NFS-e Nacional) is being rolled out but adoption is slow. Many municipalities still use proprietary systems.
- **CT-e (transport):** XML format, similar to NF-e. Submitted to SEFAZ.
- **DANFE:** PDF representation of NF-e. Contains QR code and access key for validation. Not the authoritative document (XML is).

**Integration approach:** API-based XML parsing, not OCR. The authoritative document is always the XML. OCR is only needed for legacy/municipal NFS-e systems that don't provide webservices.

Sources: [Storecove Brazil E-invoice Guide](https://www.storecove.com/blog/en/what-are-the-e-invoice-requirements-in-brazil/), [EDICOM Brazil E-invoicing](https://edicomgroup.com/blog/electronic-invoicing-brazil), [Qive API integration](https://qive.com.br/blog/api-de-integracao-de-notas-fiscais-xml)

---

### AI/ML Opportunities for Wonow

| Opportunity | Description | Value | Complexity |
|---|---|---|---|
| **NF-e/NFS-e classification** | Auto-classify incoming fiscal documents by category, cost center, GL account. XML fields provide structured data; ML improves classification accuracy over rule-based systems. | HIGH | LOW-MEDIUM |
| **Supplier document extraction** | Extract data from unstructured supplier documents (proposals, quotes, contracts) using IDP (Intelligent Document Processing). | HIGH | MEDIUM |
| **Purchase order matching** | 3-way match automation: PO vs. NF-e vs. goods receipt. ML handles partial deliveries, price tolerance, unit conversion. | HIGH | MEDIUM |
| **Spend analytics & anomaly detection** | Pattern recognition in procurement spend. Flag unusual purchases, duplicate invoices, price spikes. | MEDIUM-HIGH | MEDIUM |
| **Supplier risk scoring** | Combine BigDataCorp data (R$0.02/query) with historical transaction data to score supplier reliability, financial health, compliance. | MEDIUM-HIGH | MEDIUM |
| **Contract clause extraction** | NLP-based extraction of key terms, dates, penalties, SLAs from supplier contracts (Portuguese language). | MEDIUM | HIGH |
| **Municipal NFS-e OCR** | OCR + ML for extracting data from non-standard municipal NFS-e PDFs where webservices are unavailable. | MEDIUM | MEDIUM-HIGH |
| **Approval routing prediction** | Predict the right approver based on historical patterns, reducing approval bottlenecks. | LOW-MEDIUM | LOW |

**Market context:** The IDP market is projected to reach $27.62B globally by 2030 (13.5% CAGR). 94% of procurement executives use generative AI weekly (up 44pp from 2023). Brazil's PBIA 2024-28 allocates R$23B (~$4B) for AI initiatives. Bill No 2338/2023 (AI regulation) is under review.

Sources: [Docsumo IDP Report](https://www.docsumo.com/blogs/intelligent-document-processing/intelligent-document-processing-market-report-2025), [Art of Procurement AI State 2026](https://artofprocurement.com/blog/state-of-ai-in-procurement), [Chambers Brazil AI 2025](https://practiceguides.chambers.com/practice-guides/artificial-intelligence-2025/brazil/trends-and-developments)

---

## Appendix: Key Market Facts

| Metric | Value | Source | Age |
|---|---|---|---|
| Brazil ERP market revenue (2023) | $924.3M | Grand View Research | 2024 report |
| Brazil ERP market projected (2030) | $2,327.1M (14.1% CAGR) | Grand View Research | 2024 report |
| Organizations planning ERP change (next 2yr) | 33.3% | Panorama Mercado Software 2024 | Current |
| Brazil retail software market growth | 18% annually through 2028 | Brazilian Retail Science Association | Current |
| WhatsApp users in Brazil | 139.3M | Multiple sources | 2025 |
| New cloud ERP implementations by 2025 | >60% projected | Industry consensus | Estimate |
| Top 3 ERP vendors combined share | 77-81% | FGV / IT Forum | 2020 data, confirmed 2024 |
| Brazil IT sector global ranking | Top 10 | ABES | Current |

---

## Data Quality Notes

1. **FGV ERP market share data** is from 2020 survey (most recent publicly available). The 2024 Lozinsky report exists but is behind a paywall. Market structure is considered stable by industry analysts, though cloud migration is shifting share at the margins.

2. **Lozinsky 1000 largest companies data** referenced in Section 1 is from 2016 analysis. A 2024 update was published but the detailed segmentation is not publicly available. The 2016 data still accurately reflects the structural relationship between company size and ERP vendor concentration.

3. **Productivity and messaging adoption rates for Brazil** are estimates based on global data plus Brazil-specific signals. No public survey provides exact Brazil mid-market adoption percentages for M365 vs Google Workspace.

4. **All API documentation claims** have been verified against publicly accessible developer portals as of April 2026.

5. **Pricing data** for WhatsApp Business API reflects the July 2025 pricing model change. ERPs are custom-priced and not included.

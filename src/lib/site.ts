export const site = {
  name: "ThoughtsWin Systems",
  short: "ThoughtsWin",
  tagline: "Turn enterprise data into decisions.",
  mission:
    "Accelerate the journey from data to decision support for our customers and deliver business value using data and AI.",
  /**
   * Canonical origin for sitemap, robots, and OG tags.
   *
   * Defaults to the production domain. The Pages deploy sets
   * NEXT_PUBLIC_SITE_URL to its own origin so the generated sitemap does not
   * advertise URLs that only exist on the live site.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thoughtswinsystems.com",
  email: "info@thoughtswinsystems.com",
  support: "support@thoughtswinsystems.com",
};

export const offices = [
  { region: "Canada", city: "Surrey, British Columbia", phone: "+1 (604) 496-1799" },
  { region: "Canada", city: "Calgary, Alberta", phone: "+1 (604) 496-1799" },
  { region: "United States", city: "Houston, Texas", phone: "+1 (281) 849-3150" },
  { region: "India", city: "Jaipur, Rajasthan", phone: "+91 9001965135" },
];

export const values = [
  { name: "Building Lasting Relationships", body: "We measure engagements in years, not deliverables." },
  { name: "Beyond Duty Attitude", body: "The brief is the floor, not the ceiling." },
  { name: "Benchmark Quality", body: "Work that holds up under audit, load, and time." },
  { name: "Customer Centricity", body: "Your operating reality sets the roadmap." },
  { name: "Integrity", body: "Plain answers about what data can and cannot do." },
];

export const leadership = [
  { name: "Kumar Surender Sinwar", title: "Founder & Chief Executive Officer" },
  { name: "Karthik Jayaram", title: "Chief AI and Product Advisor" },
  { name: "Michael Holzer", title: "VP, US Operations & Business Development" },
  { name: "Vinay Sinwar", title: "Head of India Operations" },
  { name: "Sulekha Yadav", title: "Director, IT Service Delivery" },
  { name: "Tejo Adusumilli", title: "Director, Healthtech Services" },
  { name: "Arjun Banga", title: "Director, Energy & Resources" },
  { name: "Mahesh Shankar", title: "Head of Engineering" },
  { name: "Rinku Sinwar", title: "Head of Finance" },
  { name: "Hanna Deo", title: "Manager, HR and Corporate Services" },
];

export const partners = [
  {
    name: "Databricks",
    body: "The Lakehouse platform underpins our data engineering and machine learning lifecycle work, from ingestion through model serving.",
  },
  {
    name: "Microsoft",
    body: "Azure cloud services, advanced analytics platforms, and machine learning services across migration and modernization engagements.",
  },
  {
    name: "Fivetran",
    body: "Automated extraction and loading that complements our data integration and warehousing practice.",
  },
];

/* ---------------------------------- Products ---------------------------------- */

export type Product = {
  slug: string;
  name: string;
  kicker: string;
  headline: string;
  summary: string;
  problem: { title: string; body: string };
  features: { name: string; body: string }[];
  benefits: string[];
  useCases: string[];
};

/**
 * A distinct colour family per product, so each reads as its own thing — the
 * reference posters' one-colour-per-piece system.
 *
 *   deep   — text on light surfaces; every value is AA (>=4.5:1) on white
 *   bright — graphics, glows, the hue rule on a card
 *   soft   — a tint background
 *   glow   — the same bright colour as an "r,g,b" triplet for radial gradients
 */
export type Palette = {
  name: string;
  deep: string;
  bright: string;
  soft: string;
  glow: string;
};

export const productPalettes: Record<string, Palette> = {
  amplifi: { name: "blue", deep: "#1d4ed8", bright: "#3b82f6", soft: "#eff4ff", glow: "37,99,235" },
  drex: { name: "orange", deep: "#c2410b", bright: "#f97316", soft: "#fff4ec", glow: "249,115,22" },
  scaida: { name: "teal", deep: "#0f766e", bright: "#14b8a6", soft: "#eafaf6", glow: "20,184,166" },
  authentify: { name: "red", deep: "#b91c1c", bright: "#ef4444", soft: "#fff0f0", glow: "239,68,68" },
  "voice-ai": { name: "violet", deep: "#6d28d9", bright: "#8b5cf6", soft: "#f5f0ff", glow: "139,92,246" },
};

export const paletteFor = (slug: string): Palette =>
  productPalettes[slug] ?? productPalettes.amplifi;

export const products: Product[] = [
  {
    slug: "amplifi",
    name: "Amplifi",
    kicker: "Enterprise AI platform",
    headline: "Every document, every database, one queryable *mind*.",
    summary:
      "Amplifi unifies the documents, video, audio, and databases scattered across your organization into a single knowledge base — then lets you deploy agents that reason over it and act.",
    problem: {
      title: "Your context is fragmented across systems that never talk.",
      body: "The answer usually exists already — split across a contract in SharePoint, a reading in a historian, and a decision nobody transcribed. Retrieval alone does not close that gap. Amplifi builds a knowledge graph over both structured and unstructured sources, so an agent can follow a question across all of it and show its work.",
    },
    features: [
      { name: "Contextualization engine", body: "Unifies scattered sources into one queryable knowledge base." },
      { name: "Domain-specific framework", body: "Infuses agents with industry and organizational context." },
      { name: "Agentic AI", body: "Deploy agents through a no-code interface with minimal backend work." },
      { name: "Tool integration", body: "Model Context Protocol support for third-party tools and systems." },
      { name: "Knowledge graph", body: "Maps relationships and context to enrich every retrieval." },
      { name: "Conversational interface", body: "Natural language interaction with multilingual support." },
      { name: "Full traceability", body: "Audit trails and step-by-step reasoning for every answer." },
      { name: "Model flexibility", body: "Swap LLMs without rebuilding. Cloud-agnostic, no vendor lock-in." },
    ],
    benefits: [
      "Accelerate AI deployment from pilot to production",
      "Improve decisions through unified data visibility",
      "Cut the overhead of in-house platform development",
      "Hold compliance and data sovereignty requirements",
      "Deploy to private cloud with end-to-end encryption",
    ],
    useCases: [
      "Enterprise knowledge search across siloed repositories",
      "Agentic workflows over operational and document data",
      "Regulatory and compliance question answering",
      "Engineering and asset context retrieval",
    ],
  },
  {
    slug: "drex",
    name: "DREX",
    kicker: "Engineering document extraction",
    headline: "Forty years of drawings, turned into an *asset registry*.",
    summary:
      "DREX reads engineering drawings the way an engineer does — title grids, revision blocks, asset tags, and the relationships between them — and returns structured data your systems can use.",
    problem: {
      title: "Asset data is trapped in drawings nobody can query.",
      body: "Digital twin and asset registry programs stall in the same place: decades of P&IDs and isometrics that exist only as scans. Manual extraction is slow and inconsistent between technicians. DREX does it at volume, with minimal training per drawing set.",
    },
    features: [
      { name: "Title grid extraction", body: "Drawing numbers, revision info, and facility details." },
      { name: "Revision grid capture", body: "Dates, descriptions, and project data across revisions." },
      { name: "Asset information retrieval", body: "Tags for piping, instrumentation, and electrical systems." },
      { name: "Relationship mapping", body: "Document-to-asset and parent-child connections." },
      { name: "Hybrid AI", body: "Computer vision and deep learning working against the same sheet." },
      { name: "Configurable output", body: "Excel, SQL, Power BI, or a direct API endpoint." },
    ],
    benefits: [
      "Feed digital twin and asset registry initiatives",
      "Support compliance through enterprise risk management integration",
      "Cut turnaround time against manual extraction",
      "Integrate cleanly with existing ERP systems",
    ],
    useCases: ["Energy", "Utilities", "Infrastructure", "Manufacturing", "Natural resources", "Public sector"],
  },
  {
    slug: "scaida",
    name: "Scaida",
    kicker: "Medical imaging AI",
    headline: "A diagnostic assistant that reads *alongside* the radiologist.",
    summary:
      "Scaida analyzes radiology studies for fractures, hemorrhages, and tumors, integrates with existing HIS and PACS, and prioritizes the worklist — while the clinical judgment stays with the clinician.",
    problem: {
      title: "Imaging volume is growing faster than radiology headcount.",
      body: "Queues lengthen, and the critical study waits behind the routine one. Scaida triages by findings so urgent cases surface first, and fills reporting templates so time goes to interpretation rather than transcription.",
    },
    features: [
      { name: "Scaida Flow", body: "Cloud case management with template-driven reporting." },
      { name: "Scaida DetectCT", body: "Detects abnormalities across anatomical regions." },
      { name: "Scaida BrainCT", body: "Neural networks specialized for brain CT analysis." },
      { name: "HIS and PACS integration", body: "Fits the systems your department already runs." },
      { name: "Remote access", body: "Read and consult from outside the hospital network." },
      { name: "Peer consultation", body: "Share a case and a second read without leaving the study." },
    ],
    benefits: [
      "Reduce manual effort in detection and measurement",
      "Prioritize critical cases in the reading queue",
      "Streamline reporting with automated template population",
      "Improve continuously as the model sees more studies",
    ],
    useCases: ["Triage prioritization", "Radiology reporting", "Brain CT diagnostics", "Case management"],
  },
  {
    slug: "authentify",
    name: "Authentify",
    kicker: "Deepfake detection",
    headline: "Tell a *real* face from a generated one.",
    summary:
      "Authentify detects synthetic audio and video and authenticates identity at the point of transaction — for enterprises defending against fraud and for investigators verifying digital evidence.",
    problem: {
      title: "Video is no longer proof of presence.",
      body: "Video KYC, insurance claims, and remote onboarding all assume the person on camera is real. Generated media has made that unsafe. Authentify scores a file with several detection models and reports where — and how confidently — it finds manipulation.",
    },
    features: [
      { name: "Multi-algorithm detection", body: "Several models score the same media independently." },
      { name: "Chunk-level analysis", body: "Locates manipulation within audio and video, not just at file level." },
      { name: "Multi-language support", body: "Built for global deployment across languages." },
      { name: "SDK and API", body: "Drops into existing enterprise verification workflows." },
      { name: "Forensic reporting", body: "Detailed findings suitable for investigation and review." },
    ],
    benefits: [
      "Protect against identity theft and synthetic fraud",
      "Preserve trust in remote verification flows",
      "Support civil and criminal investigation workflows",
      "Meet legal and compliance evidentiary needs",
    ],
    useCases: [
      "Video KYC verification",
      "Insurance claim authentication",
      "HR background and candidate verification",
      "Digital evidence validation",
    ],
  },
  {
    slug: "voice-ai",
    name: "Voice AI",
    kicker: "Conversational interface",
    headline: "Hands free, eyes free, still *in control*.",
    summary:
      "Voice AI adds natural-language search, navigation, ordering, and form completion to applications — widening access for users who cannot comfortably use a screen and shortening the path for those who can.",
    problem: {
      title: "The interface assumes a free hand and a steady screen.",
      body: "In a warehouse, a vehicle, or a clinic, that assumption breaks. Voice AI layers over existing applications so a task can be completed by speaking, with the visual interface staying in sync.",
    },
    features: [
      { name: "Voice search and navigation", body: "Move through an application by speaking." },
      { name: "Voice ordering", body: "Complete transactions and apply promotions hands free." },
      { name: "Voice forms", body: "Fill and submit structured forms by voice." },
      { name: "Multi-modal interface", body: "Voice and visual interface stay synchronized." },
    ],
    benefits: [
      "Widen accessibility for users who cannot use a touch interface",
      "Shorten task completion time in hands-busy environments",
      "Raise conversion on ordering and checkout flows",
      "Meet the majority preference for hands-free navigation",
    ],
    useCases: ["Financial services", "Healthcare", "Travel and logistics", "Food and beverage", "Retail", "Education"],
  },
];

/* ---------------------------------- Services ---------------------------------- */

export type Service = {
  slug: string;
  path: string;
  name: string;
  headline: string;
  summary: string;
  offerings: { name: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "data-services",
    path: "/services/data-services/",
    name: "Data Services",
    headline: "Integrate data with a dynamic framework.",
    summary:
      "The foundation layer: strategy, governance, warehousing, and engineering that turns disconnected sources into infrastructure the rest of the business can build on.",
    offerings: [
      { name: "Data & BI Strategy", body: "A plan that aligns data initiatives with business goals rather than tooling fashion." },
      { name: "Data Quality & Governance", body: "Monitoring, cleansing, and lineage so downstream numbers can be trusted." },
      { name: "Data Warehousing", body: "Consolidate disparate sources into centralized repositories built for analysis." },
      { name: "Data Engineering", body: "Scalable architectures for collection, transformation, and distribution." },
      { name: "IoT Data Integration", body: "Real-time telemetry from connected devices, joined to enterprise context." },
      { name: "Enterprise Information Management", body: "Govern organizational information assets across their lifecycle." },
    ],
    faqs: [
      { q: "Why invest in data engineering before analytics?", a: "Analytics built on unreliable pipelines produces confident wrong answers. Engineering is what makes the dashboard worth reading." },
      { q: "What does cloud migration actually buy us?", a: "Elastic capacity, lower fixed infrastructure cost, and access to managed analytics and ML services without procurement cycles for hardware." },
      { q: "How is data secured in transit and at rest?", a: "Encryption end to end, role-based access control, and audit logging, aligned to the regulatory regime of your sector and jurisdiction." },
      { q: "Do you work with our existing warehouse?", a: "Yes. Most engagements extend and stabilize what exists rather than starting over." },
    ],
  },
  {
    slug: "advanced-analytics",
    path: "/services/advanced-analytics/",
    name: "Advanced Analytics",
    headline: "Activate smart decision support.",
    summary:
      "Models that forecast, classify, and interpret — deployed into the workflows where decisions actually get made, not parked in a notebook.",
    offerings: [
      { name: "Predictive Analytics", body: "Forecast trends and behavior for demand, risk, and supply chain planning." },
      { name: "Computer Vision", body: "Image and video analysis, real-time object detection and classification." },
      { name: "Data Visualization", body: "Interactive dashboards that make pattern and exception legible." },
      { name: "Business Intelligence", body: "Warehousing, reporting, and OLAP for a complete operational view." },
      { name: "Deep Learning", body: "Neural networks for intricate patterns in large, high-dimensional datasets." },
      { name: "Natural Language Processing", body: "Sentiment analysis, chat, translation, and information extraction." },
    ],
    faqs: [
      { q: "How do you decide if a problem needs machine learning?", a: "If the rule is stable and expressible, we write the rule. ML earns its complexity when the pattern shifts or is too intricate to specify." },
      { q: "How long before a model is in production?", a: "A scoped predictive use case typically reaches production in one to two quarters, depending on data readiness rather than modeling time." },
      { q: "Who maintains the model after handover?", a: "Either team. Where you take ownership, we build the monitoring and retraining path with you before we step back." },
    ],
  },
  {
    slug: "digital-enterprise-services",
    path: "/services/digital-enterprise-services/",
    name: "Digital & Enterprise Services",
    headline: "Elevate modernization and digital enablement.",
    summary:
      "Moving platforms, products, and processes forward — cloud migration, generative AI in product development, and automation across the operational back office.",
    offerings: [
      { name: "Digital Strategy through AI", body: "Apply AI where it augments a real capability rather than where it demos well." },
      { name: "Product Development with Generative AI", body: "Accelerate design cycles and anticipate customer need." },
      { name: "Data Integrators & Accelerators", body: "Optimize how data moves through collection, transformation, and processing." },
      { name: "Cloud Platform Migration", body: "Move data infrastructure to cloud with minimal downtime." },
      { name: "Process Automation", body: "AI, RPA, and generative AI applied to routine workflow and manual error." },
    ],
    faqs: [
      { q: "Can migration happen without downtime?", a: "Most migrations run in parallel with cutover windows measured in hours. Zero-downtime is achievable where the source system supports change data capture." },
      { q: "Where does RPA end and AI begin?", a: "RPA handles the deterministic path. AI handles the exceptions that previously required a person to interpret and route." },
      { q: "How do you approach DevOps for data workflows?", a: "Version-controlled pipelines, environment parity, automated testing on transformations, and observability on freshness and volume." },
    ],
  },
  {
    slug: "it-services",
    path: "/services/it-services/",
    name: "Managed Services",
    headline: "Operate with a team that stays.",
    summary:
      "The unglamorous work that determines whether a platform survives its second year: support, maintenance, monitoring, and continuous improvement.",
    offerings: [
      { name: "Support Services", body: "Timely technical assistance focused on resolution and minimal downtime." },
      { name: "Maintenance", body: "Updates, patches, and performance tuning ahead of failure." },
      { name: "Monitoring", body: "Continuous surveillance to catch issues before users report them." },
      { name: "Project Management", body: "Delivery against timeline, scope, and budget from inception to close." },
      { name: "Continuous Improvement", body: "Regular assessment of processes, systems, and workflows." },
      { name: "Partner Affiliation", body: "Access to partner capability where specialist depth is needed." },
    ],
    faqs: [
      { q: "What response times do you commit to?", a: "Severity-based SLAs agreed per engagement, with escalation paths defined before go-live rather than during an incident." },
      { q: "Do you support platforms you did not build?", a: "Yes. Takeover engagements begin with a documentation and risk assessment phase." },
      { q: "How is coverage handled across time zones?", a: "Teams in Canada, the United States, and India provide overlapping coverage across business hours." },
    ],
  },
];

/* ---------------------------------- Sectors ---------------------------------- */

export type Sector = {
  slug: string;
  path: string;
  name: string;
  headline: string;
  summary: string;
  solutions: string[];
};

export const sectors: Sector[] = [
  {
    slug: "energy",
    path: "/sectors/energy-2/",
    name: "Energy",
    headline: "Operational excellence across the asset lifecycle.",
    summary:
      "Upstream through downstream, the constraint is rarely sensor coverage — it is that asset, maintenance, and production data never meet in one place long enough to act on.",
    solutions: [
      "Predictive maintenance analytics",
      "Asset management",
      "Process and workflow optimization",
      "Risk management",
      "Asset performance management",
      "Supply chain management",
      "Data integration and decision support",
      "Digitization of engineering records",
      "Managed services",
      "Turnaround planning",
      "Operational insight",
      "Enterprise content management migration",
    ],
  },
  {
    slug: "finance",
    path: "/sectors/finance/",
    name: "Finance",
    headline: "Decisions that stand up to audit.",
    summary:
      "Financial institutions carry the heaviest requirements for lineage, explainability, and control. Every model we deploy is built to be examined.",
    solutions: [
      "Accounts payable automation",
      "Customer 360 and churn analysis",
      "Fraud and anomaly detection",
      "Identity verification and video KYC",
      "Regulatory reporting automation",
      "Risk modeling",
      "Document data extraction",
      "Real-time decision support",
    ],
  },
  {
    slug: "healthcare",
    path: "/sectors/healthcare/",
    name: "Healthcare",
    headline: "Clinical time back to clinical work.",
    summary:
      "Imaging volume, reporting overhead, and fragmented records absorb capacity that should go to patients. We target the workflow, not the diagnosis.",
    solutions: [
      "Radiology screening and triage",
      "Diagnostic decision support",
      "Clinical reporting automation",
      "HIS and PACS integration",
      "Patient records unification",
      "Operational and capacity analytics",
      "Compliance and audit reporting",
      "Remote consultation workflows",
    ],
  },
  {
    slug: "infrastructure",
    path: "/sectors/infrastructure/",
    name: "Infrastructure",
    headline: "Assets that report their own condition.",
    summary:
      "Roads, facilities, and networks generate continuous condition data. The value is in joining it to maintenance history and usage patterns.",
    solutions: [
      "Electronic tolling systems",
      "Remote asset monitoring",
      "Centralized operations dashboards",
      "Predictive maintenance",
      "Engineering drawing digitization",
      "Digital twin foundations",
      "Capital planning analytics",
      "IoT sensor integration",
    ],
  },
  {
    slug: "retail",
    path: "/sectors/retail/",
    name: "Retail",
    headline: "Understand the customer you already have.",
    summary:
      "Acquisition analytics are well covered. The larger return is usually in explaining behavior and churn across the base you have already paid for.",
    solutions: [
      "Customer 360 view",
      "Churn prediction across segments",
      "Computer vision for in-store experience",
      "Demand forecasting",
      "Personalization engines",
      "Voice ordering interfaces",
      "Inventory and supply chain analytics",
      "Pricing and promotion analysis",
    ],
  },
  {
    slug: "utilities",
    path: "/sectors/utilities/",
    name: "Utilities",
    headline: "Match supply to a demand curve that keeps moving.",
    summary:
      "Distributed generation and shifting consumption have made forecasting harder at exactly the moment accuracy matters more.",
    solutions: [
      "Intelligent power demand forecasting",
      "Order-consumption gap analysis",
      "Grid and network analytics",
      "Outage prediction and response",
      "Smart meter data integration",
      "Asset performance management",
      "Regulatory reporting",
      "Load balancing decision support",
    ],
  },
  {
    slug: "natural-resources",
    path: "/natural-resources/",
    name: "Natural Resources",
    headline: "From exploration data to production decisions.",
    summary:
      "Subsurface, operational, and environmental data arrive in incompatible formats across decades. Unifying them is the precondition for everything else.",
    solutions: [
      "OSDU adoption and data foundations",
      "Exploration data unification",
      "Production optimization",
      "Environmental and emissions reporting",
      "Asset registry and digital twin",
      "Supply chain optimization",
      "Predictive maintenance",
      "Geospatial analytics",
    ],
  },
];

/* -------------------------------- Case studies -------------------------------- */

export type CaseStudy = {
  slug: string;
  title: string;
  sector: string;
  challenge: string;
  approach: string;
  outcome: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "intelligent-power-demand-forecast",
    title: "Intelligent power demand forecast to minimize the order-consumption gap",
    sector: "Utilities",
    challenge:
      "A utility was ordering power against forecasts that consistently diverged from actual consumption, absorbing the cost of the gap on both sides — penalties when short, waste when long.",
    approach:
      "We built a forecasting model over historical consumption, weather, and calendar effects, and delivered it into the existing ordering workflow so planners saw predicted demand alongside the order they were about to place.",
    outcome:
      "Forecast error narrowed materially against the prior baseline, reducing both shortfall penalties and over-ordering waste across the planning cycle.",
  },
  {
    slug: "barrier-free-electronic-tolling-system-for-efficient-road-usage",
    title: "Barrier-free electronic tolling for efficient road usage",
    sector: "Infrastructure",
    challenge:
      "Physical toll barriers throttled throughput and imposed maintenance and staffing cost on every lane of a busy corridor.",
    approach:
      "We implemented automated vehicle identification and charge assignment at highway speed, integrated with the account and billing systems behind it.",
    outcome:
      "Vehicles pass without slowing, throughput rose across the corridor, and per-lane operating cost fell with the barriers removed.",
  },
  {
    slug: "automation-data-extraction-reading-reporting-and-data-entry-for-account-payables",
    title: "Automating extraction, reading, and data entry for accounts payable",
    sector: "Finance",
    challenge:
      "An accounts payable team keyed invoice data by hand from documents arriving in inconsistent formats, creating a backlog and an error rate that surfaced downstream in reconciliation.",
    approach:
      "We combined document extraction with rule-based validation and routing, escalating only the exceptions that genuinely needed human judgment.",
    outcome:
      "Invoice processing time dropped sharply, keying errors fell, and the team moved from data entry to exception handling and supplier relationships.",
  },
  {
    slug: "enable-data-analytics-and-reporting-using-azure-services",
    title: "Enabling data analytics and reporting with Azure services",
    sector: "Enterprise",
    challenge:
      "Reporting was assembled manually from disconnected sources, so numbers arrived late and rarely reconciled between teams.",
    approach:
      "We built a centralized analytics platform on Azure — ingestion, warehousing, and semantic modeling — with Power BI reporting over a single governed layer.",
    outcome:
      "Reporting became self-service against one definition of each metric, and the manual assembly cycle disappeared entirely.",
  },
  {
    slug: "enhance-radiology-screening-processes-leveraging-deep-learning-technology",
    title: "Enhancing radiology screening with deep learning",
    sector: "Healthcare",
    challenge:
      "Growing imaging volume meant critical studies could wait behind routine ones in an undifferentiated reading queue.",
    approach:
      "We deployed deep learning models to detect abnormalities and prioritize the worklist, integrated with existing PACS so radiologists worked in familiar tools.",
    outcome:
      "Urgent findings surfaced earlier in the queue and reporting overhead fell, returning clinician time to interpretation.",
  },
  {
    slug: "utilize-computer-vision-to-personalize-customer-service-experience",
    title: "Computer vision to personalize the customer service experience",
    sector: "Retail",
    challenge:
      "In-store experience was designed against aggregate assumptions, with no reliable read on how customers actually moved and engaged.",
    approach:
      "We applied computer vision to anonymized in-store video to understand traffic flow, dwell, and engagement, then fed those patterns into service and layout decisions.",
    outcome:
      "Staffing and layout were tuned to observed behavior rather than assumption, improving engagement at the points that mattered most.",
  },
  {
    slug: "customer-360-view-that-explains-buying-behavior-and-churn-across-segments",
    title: "A customer 360 view that explains buying behavior and churn",
    sector: "Retail & Finance",
    challenge:
      "Customer data sat in separate systems per channel, so no one could see a full relationship or explain why segments were leaving.",
    approach:
      "We unified customer records across channels into a single profile and layered churn modeling over it, with segment-level drivers exposed rather than hidden in the model.",
    outcome:
      "Retention teams could see which segments were at risk and why, and target intervention where it changed the outcome.",
  },
  {
    slug: "asset-management-program",
    title: "Asset management program for a premium energy client",
    sector: "Energy",
    challenge:
      "Asset information was spread across drawings, maintenance records, and operational systems with no common registry, making lifecycle decisions guesswork.",
    approach:
      "We extracted asset data from engineering documentation, built a governed registry, and connected it to maintenance and operational history.",
    outcome:
      "The client gained a single authoritative asset record supporting maintenance planning, risk management, and digital twin work.",
  },
  {
    slug: "enable-customer-remote-monitoring-of-assets-through-centralized-dashboards-2",
    title: "Remote asset monitoring through centralized dashboards",
    sector: "Enterprise",
    challenge:
      "Asset condition could only be assessed on site, so problems were found during inspection rounds rather than as they developed.",
    approach:
      "We integrated sensor telemetry into a centralized monitoring platform with alerting on threshold and anomaly conditions.",
    outcome:
      "Operators see condition in real time from anywhere and respond to developing issues before they reach failure.",
  },
];

/* --------------------------------- Navigation --------------------------------- */

export const nav = [
  {
    label: "Platform",
    items: products.map((p) => ({
      label: p.name,
      href: `/${p.slug}/`,
      description: p.kicker,
    })),
  },
  {
    label: "Services",
    items: services.map((s) => ({
      label: s.name,
      href: s.path,
      description: s.summary.split("—")[0].trim().slice(0, 60),
    })),
  },
  {
    label: "Sectors",
    items: sectors.map((s) => ({
      label: s.name,
      href: s.path,
      description: s.headline,
    })),
  },
  {
    label: "Company",
    items: [
      { label: "About", href: "/about-us-2/", description: "Who we are and how we work" },
      { label: "Careers", href: "/careers/", description: "Open roles and co-op program" },
      { label: "Alliances", href: "/alliances/", description: "Databricks, Microsoft, Fivetran" },
      { label: "Security", href: "/security-practices/", description: "How we handle your data" },
      { label: "Blogs", href: "/blogs/", description: "Writing from our engineers" },
      { label: "Media", href: "/media/", description: "Press and announcements" },
    ],
  },
];

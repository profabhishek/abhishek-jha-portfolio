export const profile = {
  name: 'Abhishek Jha',
  first: 'Abhishek',
  last: 'Jha',
  role: 'AI Engineer & Software Developer',
  location: 'New Delhi, India',
  email: 'jhaabhishek910@gmail.com',
  phone: '+91 99998 32703',
  resume: '/Abhishek_Jha_AI_Engineer_Resume.pdf',
  tagline:
    'I build LLM systems that hold up in production — retrieval that stays inside its sources, agents that actually call tools, and inference bills that stay small.',
  summary: [
    'AI Engineer and Full-Stack Developer with nearly 3 years of experience building and managing production systems for Government of India platforms under the Ministry of External Affairs.',
    'I work on applied AI and LLM systems end to end — Retrieval-Augmented Generation, agent-based workflows with tool calling, vector search and FastAPI services — with a focus on cost-optimised deployments: efficient model selection, prompt and token optimisation, caching strategies, and cutting inference cost and latency.',
    'That sits on a strong full-stack foundation. I have built an alumni community platform with member profiles, social feeds, events and job postings, and I handle day-to-day production operations: debugging live issues, improving website performance, managing Linux servers and making releases more stable and reliable.',
  ],
}

export const socials = [
  { label: 'GitHub', short: 'GH', href: 'https://github.com/profabhishek' },
  { label: 'LinkedIn', short: 'IN', href: 'https://www.linkedin.com/in/profabhishek/' },
  { label: 'LeetCode', short: 'LC', href: 'https://leetcode.com/u/jhaabhishek910/' },
]

export const stats = [
  { value: '4×', unit: 'faster', label: 'ICCR page loads — 30s down to 7.5s' },
  { value: 'Gov. of India', unit: '', label: 'Ministry of External Affairs' },
  { value: '2', unit: 'systems', label: 'Shipped in a 48-hour hackathon' },
  { value: '3', unit: 'yrs', label: 'Shipping production systems' },
]

/* Hackathon credential — the certificate scan lives in /public. */
export const credential = {
  event: 'The Talent Hack',
  issuer: 'Deutsche Telekom Digital Labs × Cursor',
  kind: 'Certificate of Participation',
  place: 'DT Digital Labs, Gurgaon',
  date: '24–25 July 2026',
  note: 'Awarded for showcasing technical proficiency and innovative problem-solving.',
  image: '/talent-hack-certificate.jpeg',
  project: 'RuleFlow-AI & TelcoPilot',
}

export const focus = [
  {
    title: 'Retrieval-Augmented Generation',
    body: 'Chunking, embeddings and vector similarity search designed end to end, with answers constrained to indexed sources so a government-facing assistant never improvises policy.',
    tags: ['ChromaDB', 'Pinecone', 'pgVector'],
  },
  {
    title: 'Agentic Workflows',
    body: 'LangChain AgentExecutor systems that plan their own multi-step sequences purely from tool descriptions — no hardcoded flow, no brittle branching logic.',
    tags: ['Tool Calling', 'AgentExecutor', 'Planning'],
  },
  {
    title: 'Cost-Optimised Inference',
    body: 'Efficient model selection, prompt and token optimisation, and caching strategies that pull inference cost and latency down without giving up answer quality.',
    tags: ['Caching', 'Token Budget', 'Ollama'],
  },
  {
    title: 'Production Ownership',
    body: 'Release cycles, live debugging, performance tuning, RHEL server management and MEA security compliance across high-visibility public services.',
    tags: ['Linux / RHEL', 'Apache', 'Docker'],
  },
]

export const experience = [
  {
    org: 'Ministry of External Affairs, Government of India',
    sub: 'Indian Council for Cultural Relations (ICCR) · via Ardhas Technology India Pvt. Ltd.',
    role: 'AI Engineer & Software Developer',
    period: 'Jan 2024 — Present',
    place: 'New Delhi',
    current: true,
    points: [
      'Designed and built an LLM-based chatbot with retrieval over ICCR content for Indian Embassy and Cultural Centre websites, answering public queries on scholarships, cultural programmes and events directly from indexed official material.',
      'Designed the retrieval layer end to end — content chunking, embeddings and vector similarity search — with answers constrained to indexed sources, so a government-facing assistant never improvises policy or eligibility information.',
      'Own and maintain the official ICCR platforms across Drupal and Laravel, covering release cycles, performance optimisation and MEA security compliance for high-visibility public services.',
      'Revamped the complete ICCR website UI, improving load speed by 300% and aligning the design with current Government of India web guidelines.',
      'Partner with cross-functional teams to ship new features, run website audits and enforce MEA security standards across production infrastructure.',
    ],
    stack: ['Python', 'FastAPI', 'RAG', 'Laravel', 'Drupal', 'RHEL'],
  },
  /* Kept deliberately brief — listed for continuity, not emphasis. */
  {
    compact: true,
    org: 'VHL Group',
    role: 'Full-Stack Developer',
    sub: 'Internship · Delhi',
    period: 'Jul 2023 — Jan 2024',
    stack: ['Next.js', 'React', 'JavaScript'],
  },
  {
    compact: true,
    org: 'Alishu Infotech Pvt. Ltd.',
    role: 'Full-Stack Developer',
    sub: 'Internship · Delhi',
    period: 'Apr 2023 — Jul 2023',
    stack: ['JavaScript', 'React'],
  },
  {
    compact: true,
    org: 'XpenseBuk',
    role: 'Backend Developer Intern',
    sub: 'Internship · Delhi',
    period: 'Sep 2021 — Nov 2021',
    stack: ['Java', 'Spring Boot', 'MySQL', 'REST'],
  },
]

export const projects = [
  {
    index: '01',
    name: 'RuleFlow-AI',
    kicker: 'Fintech · Decision Systems',
    blurb: 'LLM-Driven Loan Decisioning Engine',
    points: [
      'An AI decision system for lending and fintech workflows where credit policy is authored in plain English and parsed by an LLM into executable decision logic — business teams add, modify or retire rules with no backend code change and no redeployment.',
      'Every approval, rejection or referral returns a structured, auditable outcome naming the specific rules that fired, keeping an LLM-driven decision defensible in a regulated domain.',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'LLM Rule Parsing'],
    link: 'https://github.com/profabhishek/RuleFlow-AI_public',
    award: 'The Talent Hack — DT Digital Labs × Cursor',
  },
  {
    index: '02',
    name: 'TelcoPilot',
    kicker: 'Telecom · Agentic Operations',
    blurb: 'Multi-Domain Agentic Assistant',
    points: [
      'An agent that acts rather than answers — it looks up accounts, runs line diagnostics, checks regional outages, monitors stream health, raises on-call escalations and issues refunds through six backend APIs, planning its own multi-step sequence purely from tool descriptions with no hardcoded flow.',
      'Three isolated ChromaDB vector stores (billing, network, streaming ops) exposed as separate retrieval tools, so domain context stays clean instead of collapsing into one index.',
      'Diagnosed and fixed a silent hallucination bug where the model reported fabricated escalation ticket IDs without invoking the tool; ran the full stack on local models via Ollama, removing cloud API cost and quota dependency entirely.',
    ],
    stack: ['Python', 'LangChain', 'ChromaDB', 'Ollama', 'RAG', 'Tool Calling'],
    link: 'https://github.com/profabhishek/telcopilot',
    award: 'The Talent Hack — DT Digital Labs × Cursor',
  },
]

export const skills = [
  {
    group: 'AI & LLM',
    items: [
      'RAG',
      'LangChain',
      'AgentExecutor',
      'Tool Calling',
      'Agentic Workflows',
      'Prompt Engineering',
      'Embeddings',
      'Semantic & Vector Search',
      'LLM Guardrails',
      'Ollama',
      'Generative AI',
    ],
  },
  {
    group: 'Vector & Data',
    items: ['ChromaDB', 'FAISS', 'Pinecone', 'pgVector', 'MySQL', 'MongoDB'],
  },
  {
    group: 'Backend & APIs',
    items: ['FastAPI', 'REST APIs', 'Spring Boot', 'Laravel', 'Next.js / React'],
  },
  {
    group: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'PHP', 'SQL'],
  },
  {
    group: 'Infra & Tools',
    items: ['Linux (RHEL)', 'Apache', 'Docker', 'Git', 'Cloud Deployment'],
  },
]

export const marqueeItems = [
  'RAG',
  'LangChain',
  'FastAPI',
  'ChromaDB',
  'Pinecone',
  'pgVector',
  'Ollama',
  'Tool Calling',
  'Embeddings',
  'Python',
  'Java',
  'Spring Boot',
  'React',
  'Docker',
  'Linux / RHEL',
  'Prompt Engineering',
  'Vector Search',
  'LLM Guardrails',
]

export const education = {
  degree: 'B.Tech, Computer Science',
  school: 'Maharshi Dayanand University, Haryana',
  period: '2018 — 2022',
}

export const interests = [
  'Competitive problem solving on LeetCode',
  'Chess',
  'Cricket',
  'Video Games',
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

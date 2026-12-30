export const me = {
  name: "Midhun O",
  role: "Software engineer, GenAI and full-stack",
  city: "Bengaluru, India",
  email: "midhunprtz@gmail.com",
  phone: "+91 77363 10543",
  linkedin: "https://www.linkedin.com/in/midhun-oruvammal/",
  github: "https://github.com/midhun-o",
  summary:
    "GenAI and full-stack engineer with nearly 4 years of experience. I build RAG chatbots, LLM document pipelines and AI assistants, along with the React interfaces, Node.js and Python backends and AWS setup that run them.",
};

export const pipeline = [
  { name: "Upload", text: "Applicants submit bank statements and income documents. Files land in AWS S3 through a Node.js API." },
  { name: "Queue", text: "RabbitMQ takes over, so the request returns at once and many documents can be processed side by side." },
  { name: "Extract", text: "Python workers pick up each file and AI models read the fields into structured data." },
  { name: "Validate", text: "Pandas checks compare what the document says with what the applicant entered, and flag any mismatch." },
  { name: "Report", text: "A First Time Report is generated for the reviewer, cutting manual verification by about 70%." },
];

export const about = {
  title: "Reliable systems, practical AI",
  text: [
    "I work across the whole product: database design, APIs, background processing, the React screens on top, and deployment on AWS. Most of my work has been for banking and financial services teams, where the data is messy and the answer has to be right.",
    "Lately I have focused on generative AI: RAG pipelines, document extraction, and AI-driven test automation. I like it best when a model is one dependable step inside a well-built system.",
  ],
  facts: [
    ["Role", "Software Engineer, MetaZ Digital"],
    ["Based in", "Bengaluru, India"],
    ["Domains", "Banking and lending, CRM, test automation, e-commerce"],
    ["Availability", "Open to opportunities"],
  ],
};

export const jobs = [
  {
    company: "MetaZ Digital",
    title: "Software Engineer",
    place: "Bengaluru",
    dates: "Nov 2024 – present",
    projects: [
      {
        name: "Test Suite AI",
        points: [
          "Built an AI-powered test automation platform with Node.js, FastAPI, MongoDB and AWS S3 that turns requirement documents and captured user journeys into manual and automated tests, cutting manual test creation time by 80%.",
          "Built the RAG pipeline for test case generation with LangChain, ChromaDB, Claude and Gemini.",
          "Integrated the OpenAI Codex SDK with Playwright MCP for web inspection, locator discovery and Page Object Model generation, reaching 90% accuracy in generated Playwright scripts.",
          "Created a Chrome extension that records user workflows, and Redis/RQ workers that run generation, execution and reporting in the background.",
        ],
      },
      {
        name: "Loan origination system",
        points: [
          "Designed Node.js and Express microservices and REST APIs for loan processing, document verification, applicant validation and approval workflows.",
          "Architected an event-driven document pipeline with RabbitMQ, AWS S3 and Python workers, separating document intake from AI extraction and validation.",
          "Built Python and Pandas checks that compare extracted financial data with the application and flag discrepancies.",
          "Integrated GST, Udyam and LinkedIn APIs for identity and business verification.",
          "Automated First Time Report generation, reducing manual verification effort by about 70%.",
        ],
      },
      {
        name: "Banking transaction analysis",
        points: [
          "Developed backend services and pipelines that analyse large banking transaction datasets for credit assessment and financial-risk review.",
          "Used language models to extract parties, references, dates and amounts from bank statements.",
          "Built classification and anomaly detection for recurring payments, self-transfers and related-party transactions, reducing analysis time by 40%.",
        ],
      },
    ],
  },
  {
    company: "Coddle Technologies",
    title: "Software Engineer",
    place: "Kozhikode",
    dates: "Jun 2023 – Oct 2024",
    projects: [
      {
        name: "CRM platform",
        points: [
          "Developed Node.js and Express APIs for lead management, customer onboarding and CRM workflows, integrated with React.",
          "Automated PDF generation and Yousign e-signatures, with webhooks that sync signing status and trigger the next CRM step.",
          "Automated customer emails and onboarding messages with SendGrid.",
        ],
      },
      {
        name: "E-commerce RAG chatbot",
        points: [
          "Built the backend for a RAG chatbot that answers product questions, with LangChain ingestion and embedding pipelines and Pinecone vector search.",
          "Used OpenAI function calling and custom LangChain tools to connect the assistant to REST APIs.",
        ],
      },
    ],
  },
];

export const skills = [
  { group: "Backend", items: ["Node.js", "NestJS", "Express", "TypeScript", "Python", "FastAPI", "Flask", "REST APIs"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TanStack Query", "Zustand"] },
  { group: "Generative AI", items: ["RAG", "LangChain", "MCP", "Claude", "OpenAI", "Gemini", "Codex SDK", "Ollama"] },
  { group: "Data", items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Pinecone", "ChromaDB", "Pandas"] },
  { group: "Systems", items: ["Microservices", "RabbitMQ", "Background workers", "Webhooks"] },
  { group: "Cloud and tools", items: ["AWS ECS", "EC2", "S3", "Lambda", "CloudFront", "Docker", "Playwright", "Jest", "Chrome extensions", "Postman", "Jira", "Git"] },
];

export const workIntro = {
  title: "Projects I have worked on",
  text: "These are products I helped build in my jobs at two companies. The code is private, so here is what each one does and the part I built.",
  companies: [
    {
      name: "MetaZ Digital",
      dates: "Nov 2024 – present",
      projects: [
        { id: "loans", name: "Loan origination system", text: "Processes loan applications, from documents to review" },
        { id: "tests", name: "Test Suite AI", text: "Writes and runs software tests with AI" },
        { id: "bank", name: "Bank statement analysis", text: "Finds patterns and risks in transactions" },
      ],
    },
    {
      name: "Coddle Technologies",
      dates: "Jun 2023 – Oct 2024",
      projects: [
        { id: "crm", name: "CRM onboarding", text: "Takes a new lead to a signed customer" },
        { id: "chatbot", name: "E-commerce RAG chatbot", text: "Answers shoppers’ product questions" },
      ],
    },
  ],
};

export const work = {
  tests: {
    id: "tests",
    company: "MetaZ Digital",
    title: "Test Suite AI",
    text: "A platform that turns requirements and recorded browser sessions into working tests. A Chrome extension captures the flow, a RAG pipeline writes the test cases, and Codex SDK with Playwright MCP inspects the page and generates the scripts.",
    stack: "Node.js, FastAPI, MongoDB, LangChain, ChromaDB, Redis/RQ, AWS S3",
    stats: [
      { value: 80, label: "less time creating tests by hand" },
      { value: 90, label: "accuracy in generated Playwright scripts" },
    ],
  },
  bank: {
    id: "bank",
    company: "MetaZ Digital",
    title: "Bank statement analysis",
    text: "Backend pipelines that read large sets of banking transactions for credit assessment. They pull out parties, dates and amounts, then spot recurring payments, self-transfers and related-party transactions.",
    stack: "Python, Pandas, LLM-assisted classification",
    stats: [{ value: 40, label: "less time analysing transactions" }],
  },
  crm: {
    id: "crm",
    company: "Coddle Technologies",
    title: "CRM onboarding",
    text: "The path from new lead to signed customer. The system generates the contract as a PDF, sends it for e-signature, listens for the signing webhook and moves the customer to the next step by itself.",
    stack: "Node.js, Express, React, Yousign, SendGrid",
    stats: [],
  },
  chatbot: {
    id: "chatbot",
    company: "Coddle Technologies",
    title: "E-commerce RAG chatbot",
    text: "An AI assistant that answers shoppers’ product questions. I built the backend: product content is split, embedded and searched in Pinecone, so replies come from real store data. OpenAI function calling and custom LangChain tools let it call the store’s REST APIs.",
    stack: "OpenAI, LangChain, Pinecone, REST APIs",
    stats: [],
  },
};

export const education = [
  { name: "Bachelor of Computer Science", from: "University of Calicut", date: "March 2023", note: "" },
  { name: "Develop Generative AI Applications: Get Started", from: "IBM, via Coursera", date: "February 2026", note: "Covered LangChain, prompt engineering, chains and AI agents, and built a Flask app with structured LLM outputs." },
];

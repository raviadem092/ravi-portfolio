export const site = {
  name: "A. Ravi Kumar Yadav",
  shortName: "AR",
  role: "Full Stack Developer",
  location: "Hyderabad, India",
  email: "ravikumaradem1792@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/ravikumaradem/",
  phone: "+91 63006 86036",
  phoneUrl: "tel:+916300686036",
  whatsappUrl: "https://wa.me/916300686036",
  resumeUrl: "",
  githubUrl: "https://github.com/raviadem092",
  repositoryUrl: "https://github.com/raviadem092/ask-ravi-service",
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Approach", href: "#approach" },
    { label: "Contact", href: "#contact", featured: true },
  ],
} as const;

export const projects = [
  {
    number: "01",
    category: "AI · Portfolio agent",
    title: "Ask Ravi",
    description:
      "A conversational portfolio agent that uses retrieval-augmented generation, semantic search and source citations to answer questions about my work.",
    tags: ["RAG", "Gemini", "Node.js", "Express"],
    href: site.repositoryUrl,
    linkLabel: "Explore Ask Ravi",
    tone: "violet",
  },
  {
    number: "02",
    category: "Recordent · Collections & credit risk",
    title: "Collections & Credit Risk Platform",
    description:
      "Business application features for payment recovery and credit risk, including reminders, disputes, credit reports, invoice analytics, subscriptions and financial integrations.",
    tags: ["Angular", "Node.js", "MySQL", "Redis"],
    href: "https://recordent.com",
    linkLabel: "Visit Recordent",
    tone: "blue",
  },
  {
    number: "03",
    category: "Recordent · Microfinance",
    title: "MFI Credit Registry",
    description:
      "Lender and Admin modules for microfinance institutions, with bulk data validation, upload logs, user administration, automated reports and document workflows.",
    tags: ["Angular", "Node.js", "MySQL", "Redis", "Bulk processing", "Reporting", "Admin tools"],
    href: "https://recordent.com",
    linkLabel: "Visit Recordent",
    tone: "indigo",
  },
  {
    number: "04",
    category: "Recordent · Cloud modernization",
    title: "Azure-to-AWS Migration",
    description:
      "Contributed to VPC and environment setup, DMS full-load and CDC replication to RDS, Azure Blob to S3 document migration, ECS task definitions, secrets and deployments, reusable Terraform modules, and cross-region disaster recovery failover validation.",
    tags: ["VPC", "DMS & CDC", "RDS", "S3", "ECS & ECR", "Terraform", "Secrets Manager", "CloudWatch", "IAM", "DR"],
    href: "https://recordent.com",
    linkLabel: "Visit Recordent",
    tone: "violet",
  },
] as const;

export const skills = [
  {
    category: "Frontend Development",
    tags: ["Angular", "React", "Next.js", "TypeScript"],
  },
  {
    category: "Backend Development",
    tags: ["Node.js", "Express.js", "NestJS"],
  },
  {
    category: "Database & Caching",
    tags: ["MySQL", "Redis"],
  },
  {
    category: "DevOps & CI/CD",
    tags: ["Docker", "GitHub Actions", "CI/CD", "Terraform", "Nginx"],
  },
  {
    category: "Cloud & Infrastructure",
    tags: ["AWS", "Microsoft Azure", "Linux", "Cloud Computing", "Serverless"],
  },
  {
    category: "Development Tools",
    tags: ["Git", "GitHub", "Postman"],
  },
] as const;

export const recordentHighlights = [
  {
    title: "Collections & payment recovery",
    detail: "Built workflows for reminders, disputes, subscriptions and follow-ups across email, SMS and WhatsApp.",
  },
  {
    title: "Analytics & reporting",
    detail: "Developed invoice analytics and reporting features that bring collections activity and business performance into view.",
  },
  {
    title: "Financial integrations",
    detail: "Connected business workflows with Tally, Zoho Books and ERP platforms to support data exchange.",
  },
  {
    title: "Credit risk & operations",
    detail: "Contributed to credit reports, user administration, bulk data processing and operational tools for business users.",
  },
] as const;

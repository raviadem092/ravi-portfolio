export type ArchitectureNode = {
  id: string;
  name: string;
  technology: string;
  icon: string;
  description: string;
  communicates: string;
  badges: readonly string[];
  x: number;
  y: number;
};

export type ProjectArchitecture = {
  nodes: readonly ArchitectureNode[];
  edges: readonly (readonly [string, string])[];
};

export const projectArchitectures: Record<string, ProjectArchitecture> = {
  "01": {
    nodes: [
      { id: "frontend", name: "Chat interface", technology: "Portfolio UI", icon: "monitor", description: "Collects a visitor's question and presents the answer in a conversational interface.", communicates: "Sends prompts to the Express chat endpoint and renders returned answers and citations.", badges: ["React", "Chat UI"], x: 150, y: 110 },
      { id: "api", name: "Chat API", technology: "Node.js · Express", icon: "server", description: "Accepts chat requests through the service's REST API and coordinates each response.", communicates: "Routes prompts through retrieval and the Gemini model, then streams or returns the response to the UI.", badges: ["Node.js", "Express", "REST"], x: 350, y: 110 },
      { id: "retrieval", name: "Knowledge retrieval", technology: "RAG · Semantic search", icon: "search", description: "Finds relevant context from the portfolio knowledge sources before the model generates an answer.", communicates: "Searches the Markdown knowledge base and provides relevant context to Gemini.", badges: ["RAG", "Semantic search"], x: 600, y: 110 },
      { id: "model", name: "Answer generation", technology: "Gemini 2.5 Flash", icon: "sparkles", description: "Generates a grounded response using the visitor's question and retrieved portfolio context.", communicates: "Receives the prompt and retrieved context, then sends its response back through the chat API.", badges: ["Gemini", "Source citations"], x: 850, y: 110 },
      { id: "knowledge", name: "Portfolio knowledge", technology: "Markdown files", icon: "files", description: "Structured project, skills, experience and resume content used as the agent's knowledge source.", communicates: "Provides searchable content to the retrieval layer.", badges: ["Markdown", "Knowledge base"], x: 600, y: 320 },
      { id: "limits", name: "Request protection", technology: "Rate limiting", icon: "shield", description: "Applies request limits to keep the public chat endpoint manageable.", communicates: "Guards incoming chat requests before they reach retrieval and generation.", badges: ["Rate limiting", "API safety"], x: 350, y: 320 },
      { id: "container", name: "Container delivery", technology: "Docker", icon: "box", description: "Packages the service with its runtime configuration for repeatable deployment.", communicates: "Builds the service artifact used by the deployment environment.", badges: ["Docker", "Deployment config"], x: 150, y: 455 },
    ],
    edges: [["frontend", "api"], ["api", "retrieval"], ["retrieval", "model"], ["retrieval", "knowledge"], ["api", "limits"], ["api", "model"], ["container", "api"]],
  },
  "02": {
    nodes: [
      { id: "frontend", name: "Business workspace", technology: "Angular", icon: "monitor", description: "Gives business users a place to manage invoices, collections, disputes and credit information.", communicates: "Calls application APIs and displays workflow status and analytics.", badges: ["Angular", "TypeScript"], x: 150, y: 110 },
      { id: "proxy", name: "Web entry point", technology: "Nginx", icon: "network", description: "Routes incoming web traffic toward the application services.", communicates: "Connects browser traffic with the API layer.", badges: ["Nginx", "Reverse proxy"], x: 350, y: 110 },
      { id: "api", name: "Application API", technology: "Node.js · Express", icon: "server", description: "Serves collections, payment recovery, credit risk and financial operations workflows.", communicates: "Receives UI requests and delegates them to business services and data stores.", badges: ["Node.js", "Express", "REST APIs"], x: 600, y: 110 },
      { id: "logic", name: "Business workflows", technology: "Collections · Credit risk", icon: "workflow", description: "Coordinates reminders, disputes, subscriptions, credit reports and financial integrations.", communicates: "Uses the API layer, MySQL and Redis to process and retrieve workflow data.", badges: ["Reminders", "Disputes", "Credit reports"], x: 850, y: 110 },
      { id: "mysql", name: "Operational data", technology: "MySQL", icon: "database", description: "Stores core business and invoice data used across application workflows.", communicates: "Read and updated by backend services for collections and reporting.", badges: ["MySQL", "Relational data"], x: 850, y: 320 },
      { id: "redis", name: "Fast data access", technology: "Redis", icon: "zap", description: "Provides a cache layer for frequently accessed application data.", communicates: "Works alongside backend services to reduce repeated data lookups.", badges: ["Redis", "Cache"], x: 600, y: 320 },
      { id: "docker", name: "Container runtime", technology: "Docker · ECS", icon: "box", description: "Packages and runs application services as containers in AWS ECS environments.", communicates: "Receives built application images and runs configured service tasks.", badges: ["Docker", "ECS Fargate"], x: 350, y: 320 },
      { id: "aws", name: "Cloud platform", technology: "AWS", icon: "cloud", description: "Hosts application and database environments as part of the Azure-to-AWS modernization.", communicates: "Connects deployed containers with database, storage and network resources.", badges: ["AWS", "VPC", "ECR"], x: 150, y: 455 },
      { id: "cicd", name: "Delivery pipeline", technology: "GitHub Actions · Terraform", icon: "git", description: "Supports repeatable infrastructure provisioning and application delivery.", communicates: "Builds deployment artifacts and provisions infrastructure used by AWS services.", badges: ["GitHub Actions", "Terraform"], x: 600, y: 455 },
    ],
    edges: [["frontend", "proxy"], ["proxy", "api"], ["api", "logic"], ["logic", "mysql"], ["logic", "redis"], ["api", "docker"], ["docker", "aws"], ["cicd", "docker"], ["cicd", "aws"]],
  },
  "03": {
    nodes: [
      { id: "frontend", name: "Lender & Admin apps", technology: "Angular", icon: "monitor", description: "Provides MFI lender and administrator modules for lending data and registry operations.", communicates: "Sends user actions and bulk upload requests to the application API.", badges: ["Angular", "Lender module", "Admin module"], x: 150, y: 110 },
      { id: "proxy", name: "Web entry point", technology: "Nginx", icon: "network", description: "Routes incoming application requests to the backend services.", communicates: "Forwards authenticated app traffic to the API layer.", badges: ["Nginx", "Routing"], x: 350, y: 110 },
      { id: "api", name: "Registry API", technology: "Node.js · Express", icon: "server", description: "Coordinates lending data, user administration and reporting operations.", communicates: "Connects the app modules to validation, reporting and persistence services.", badges: ["Node.js", "Express", "REST APIs"], x: 600, y: 110 },
      { id: "processing", name: "Bulk processing", technology: "Validation · File logs", icon: "workflow", description: "Validates uploaded data and records processing outcomes so users can identify issues.", communicates: "Receives uploads from the API, validates records and stores results for review.", badges: ["Bulk uploads", "Validation", "Processing logs"], x: 850, y: 110 },
      { id: "mysql", name: "Registry data", technology: "MySQL", icon: "database", description: "Persists lending and registry data used by lender and administrator workflows.", communicates: "Read and updated by API and bulk-processing services.", badges: ["MySQL", "Lending data"], x: 850, y: 320 },
      { id: "redis", name: "Fast data access", technology: "Redis", icon: "zap", description: "Supports fast access to frequently used application data.", communicates: "Used by backend workflows alongside the primary relational store.", badges: ["Redis", "Cache"], x: 600, y: 320 },
      { id: "docker", name: "Container runtime", technology: "Docker · ECS", icon: "box", description: "Runs packaged application services as part of the cloud deployment environment.", communicates: "Deploys application services and processing workloads.", badges: ["Docker", "ECS"], x: 350, y: 320 },
      { id: "aws", name: "Cloud platform", technology: "AWS", icon: "cloud", description: "Supports application deployment, database infrastructure and document storage modernization.", communicates: "Hosts application services and connects them to data and document resources.", badges: ["AWS", "S3", "RDS"], x: 150, y: 455 },
      { id: "cicd", name: "Delivery pipeline", technology: "GitHub Actions · Terraform", icon: "git", description: "Helps make environment provisioning and deployments repeatable.", communicates: "Provisions cloud infrastructure and supports application delivery.", badges: ["GitHub Actions", "Terraform"], x: 600, y: 455 },
    ],
    edges: [["frontend", "proxy"], ["proxy", "api"], ["api", "processing"], ["processing", "mysql"], ["api", "redis"], ["api", "docker"], ["docker", "aws"], ["cicd", "docker"], ["cicd", "aws"]],
  },
  "04": {
    nodes: [
      { id: "apps", name: "Application workloads", technology: "Business applications", icon: "monitor", description: "Existing application services moved through the Azure-to-AWS modernization work.", communicates: "Run in AWS container services and connect to migrated data and documents.", badges: ["Application migration", "ECS tasks"], x: 150, y: 110 },
      { id: "vpc", name: "Network foundation", technology: "AWS VPC · IAM", icon: "network", description: "Environment and access foundations for hosting application and database resources in AWS.", communicates: "Provides network paths and identity permissions for deployed services.", badges: ["VPC", "IAM", "SSM"], x: 350, y: 110 },
      { id: "dms", name: "Database replication", technology: "AWS DMS · CDC", icon: "workflow", description: "Moves database contents with a full load, then captures ongoing changes during migration.", communicates: "Replicates source database changes into Amazon RDS.", badges: ["Full load", "CDC", "AWS DMS"], x: 600, y: 110 },
      { id: "rds", name: "Managed database", technology: "Amazon RDS", icon: "database", description: "Hosts the migrated application database in the AWS environment.", communicates: "Receives DMS replication and serves application data requests.", badges: ["Amazon RDS", "Database migration"], x: 850, y: 110 },
      { id: "blob", name: "Source documents", technology: "Azure Blob Storage", icon: "files", description: "Existing documents synchronized as part of the move to AWS object storage.", communicates: "Documents are copied into S3 and made available to the application through a storage abstraction.", badges: ["Azure Blob", "Document sync"], x: 850, y: 320 },
      { id: "s3", name: "Object storage", technology: "Amazon S3", icon: "cloud", description: "Stores migrated documents and files in AWS.", communicates: "Connected to the application through a reusable storage layer.", badges: ["Amazon S3", "Storage abstraction"], x: 600, y: 320 },
      { id: "ecs", name: "Container services", technology: "ECS · ECR", icon: "box", description: "Runs application containers with configured task definitions and service settings.", communicates: "Pulls container images from ECR and connects workloads with VPC, RDS and S3.", badges: ["ECS Fargate", "ECR", "Secrets Manager"], x: 350, y: 320 },
      { id: "terraform", name: "Infrastructure as code", technology: "Terraform", icon: "git", description: "Reusable resources and modules for repeatable AWS infrastructure and environment setup.", communicates: "Provisions cloud foundations and application resources used by ECS and data services.", badges: ["Terraform", "Reusable modules"], x: 150, y: 455 },
      { id: "recovery", name: "Recovery readiness", technology: "Cross-region DR", icon: "shield", description: "Failover exercises and cross-region resource checks used to assess disaster recovery readiness.", communicates: "Validates recovery paths and highlights infrastructure gaps across regions.", badges: ["Failover exercises", "CloudWatch"], x: 600, y: 455 },
    ],
    edges: [["apps", "vpc"], ["vpc", "dms"], ["dms", "rds"], ["apps", "blob"], ["blob", "s3"], ["s3", "ecs"], ["ecs", "vpc"], ["terraform", "vpc"], ["terraform", "ecs"], ["recovery", "vpc"], ["recovery", "rds"]],
  },
};

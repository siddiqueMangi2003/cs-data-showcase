export type ProjectCategory = "all" | "automation" | "data-science" | "software";
export type ProjectVisual =
  | "ai"
  | "food"
  | "game"
  | "health"
  | "jobs"
  | "nlp"
  | "payments"
  | "portal"
  | "qr"
  | "reviews"
  | "resume";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  description: string;
  tags: string[];
  visual: ProjectVisual;
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
}

export const projects: Project[] = [
  {
    id: "daily-job-collector",
    title: "Daily Job Collector",
    category: "automation",
    description:
      "Make workflow that collects remote jobs, checks Airtable for duplicates, enriches opportunities with Gemini, stores new records, and emails updates.",
    tags: ["Make", "Airtable", "Gemini", "Gmail", "HTTP APIs"],
    visual: "jobs",
    githubUrl: "https://github.com/siddiqueMangi2003/automation-workflows/tree/main/workflows",
  },
  {
    id: "payment-reconciliation",
    title: "Payment Reconciliation Alerts",
    category: "automation",
    description:
      "Scheduled n8n workflow that reconciles provider and internal records, detects mismatches, and sends actionable finance alerts to Slack.",
    tags: ["n8n", "JavaScript", "Data Reconciliation", "Slack"],
    visual: "payments",
    githubUrl:
      "https://github.com/siddiqueMangi2003/automation-workflows/blob/main/workflows/payment-reconciliation.n8n.json",
  },
  {
    id: "ai-review-triage",
    title: "AI App Review Triage",
    category: "automation",
    description:
      "Gemini-powered n8n workflow that removes duplicate reviews, returns structured classification, routes priority cases, and prepares Slack alerts.",
    tags: ["n8n", "Gemini", "Structured Output", "Slack"],
    visual: "reviews",
    githubUrl:
      "https://github.com/siddiqueMangi2003/automation-workflows/blob/main/workflows/ai-app-review-triage.n8n.json",
  },
  {
    id: "tap-electric-qr-recovery",
    title: "Tap Electric QR Recovery",
    category: "data-science",
    description:
      "Automated EV charger QR recovery service that combines image-quality analysis, OpenCV and ZXing decoding, TrOCR fallback, GPS matching, and verified data collection.",
    tags: ["Python", "FastAPI", "OpenCV", "TrOCR", "PostgreSQL"],
    visual: "qr",
    githubUrl: "https://github.com/siddiqueMangi2003/tap-electric-qr-recovery",
  },
  {
    id: "heart-attack-risk",
    title: "Heart Attack Risk Prediction",
    category: "data-science",
    description:
      "End-to-end AI web application with prediction APIs, database workflows, automated reports, and cloud-deployed machine learning services.",
    tags: ["Python", "FastAPI", "XGBoost", "Next.js"],
    visual: "health",
    githubUrl: "https://github.com/siddiqueMangi2003/Heart-Attack-Risk-Prediction-Software",
    liveUrl: "https://heart-attack-risk-prediction-software.vercel.app",
  },
  {
    id: "resume-tailor",
    title: "ResumeTailor",
    category: "data-science",
    description:
      "LLM-powered CV tailoring platform with structured document workflows, a FastAPI backend, and a Next.js interface deployed on AWS.",
    tags: ["Next.js", "FastAPI", "LLM APIs", "AWS"],
    visual: "resume",
  },
  {
    id: "nlp-transformers",
    title: "NLP Text Classification",
    category: "data-science",
    description:
      "Fine-tuned BERT-based transformer models for text classification and evaluated performance with accuracy, precision, recall, and F1-score.",
    tags: ["Python", "BERT", "HuggingFace", "PyTorch"],
    visual: "nlp",
    githubUrl: "https://github.com/siddiqueMangi2003/natural-language-processing",
  },
  {
    id: "patient-portal",
    title: "Patient Portal",
    category: "software",
    description:
      "Healthcare data management backend with authentication, CRUD operations, validation, modular API routes, and automated tests.",
    tags: ["FastAPI", "Flask", "PostgreSQL", "SQLAlchemy"],
    visual: "portal",
  },
  {
    id: "safari-game",
    title: "Safari Wildlife Management Game",
    category: "software",
    description:
      "Team-built Java simulation using OOP, MVC architecture, event-driven design, modular components, issue tracking, and CI/CD.",
    tags: ["Java", "FXGL", "MVC", "OOP", "CI/CD"],
    visual: "game",
  },
  {
    id: "biryani-restaurant",
    title: "Biryani Restaurant",
    category: "software",
    description:
      "A responsive restaurant web experience focused on clear navigation, visual storytelling, and a polished customer-facing interface.",
    tags: ["React", "TypeScript", "Responsive UI", "Web Design"],
    visual: "food",
    githubUrl: "https://github.com/siddiqueMangi2003/Biryani-Restaurant",
  },
];

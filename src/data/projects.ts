import heartRisk from "@/assets/projects/heart-risk-v2.png";
import resumeTailor from "@/assets/projects/resume-tailor-v2.png";
import nlpClassification from "@/assets/projects/nlp-classification-v2.png";
import patientPortal from "@/assets/projects/patient-portal-v2.png";
import safariGame from "@/assets/projects/safari-game-v2.png";
import biryaniRestaurant from "@/assets/projects/biryani-restaurant-v2.png";
import tapElectricQrRecovery from "@/assets/projects/tap-electric-qr-recovery.svg";

export type ProjectCategory = "all" | "data-science" | "software";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  description: string;
  tags: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
}

export const projects: Project[] = [
  {
    id: "tap-electric-qr-recovery",
    title: "Tap Electric QR Recovery",
    category: "data-science",
    description:
      "Automated EV charger QR recovery service that combines image-quality analysis, OpenCV and ZXing decoding, TrOCR fallback, GPS matching, and verified data collection.",
    tags: ["Python", "FastAPI", "OpenCV", "TrOCR", "PostgreSQL"],
    image: tapElectricQrRecovery,
    githubUrl: "https://github.com/siddiqueMangi2003/tap-electric-qr-recovery",
  },
  {
    id: "heart-attack-risk",
    title: "Heart Attack Risk Prediction",
    category: "data-science",
    description:
      "End-to-end AI web application with prediction APIs, database workflows, automated reports, and cloud-deployed machine learning services.",
    tags: ["Python", "FastAPI", "XGBoost", "Next.js"],
    image: heartRisk,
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
    image: resumeTailor,
  },
  {
    id: "nlp-transformers",
    title: "NLP Text Classification",
    category: "data-science",
    description:
      "Fine-tuned BERT-based transformer models for text classification and evaluated performance with accuracy, precision, recall, and F1-score.",
    tags: ["Python", "BERT", "HuggingFace", "PyTorch"],
    image: nlpClassification,
    githubUrl: "https://github.com/siddiqueMangi2003/natural-language-processing",
  },
  {
    id: "patient-portal",
    title: "Patient Portal",
    category: "software",
    description:
      "Healthcare data management backend with authentication, CRUD operations, validation, modular API routes, and automated tests.",
    tags: ["FastAPI", "Flask", "PostgreSQL", "SQLAlchemy"],
    image: patientPortal,
  },
  {
    id: "safari-game",
    title: "Safari Wildlife Management Game",
    category: "software",
    description:
      "Team-built Java simulation using OOP, MVC architecture, event-driven design, modular components, issue tracking, and CI/CD.",
    tags: ["Java", "FXGL", "MVC", "OOP", "CI/CD"],
    image: safariGame,
  },
  {
    id: "biryani-restaurant",
    title: "Biryani Restaurant",
    category: "software",
    description:
      "A responsive restaurant web experience focused on clear navigation, visual storytelling, and a polished customer-facing interface.",
    tags: ["React", "TypeScript", "Responsive UI", "Web Design"],
    image: biryaniRestaurant,
    githubUrl: "https://github.com/siddiqueMangi2003/Biryani-Restaurant",
  },
];

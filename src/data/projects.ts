import churnPrediction from "@/assets/projects/churn-prediction.jpg";
import salesDashboard from "@/assets/projects/sales-dashboard.jpg";
import movieRecommendation from "@/assets/projects/movie-recommendation.jpg";
import taskApi from "@/assets/projects/task-api.jpg";
import ecommerceApp from "@/assets/projects/ecommerce-app.jpg";
import algorithmVisualizer from "@/assets/projects/algorithm-visualizer.jpg";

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
    id: "churn-prediction",
    title: "Customer Churn Prediction",
    category: "data-science",
    description:
      "Built a classification pipeline to predict customer churn using historical usage data, achieving strong cross-validated performance with interpretable feature importance.",
    tags: ["Python", "scikit-learn", "pandas", "classification"],
    image: churnPrediction,
    githubUrl: "https://github.com",
    caseStudyUrl: "#",
  },
  {
    id: "sales-dashboard",
    title: "Sales Analytics Dashboard",
    category: "data-science",
    description:
      "An interactive dashboard that visualizes sales trends, regional performance, and product metrics from a cleaned SQL dataset.",
    tags: ["React", "Recharts", "SQL", "Data Viz"],
    image: salesDashboard,
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "movie-recommendation",
    title: "Movie Recommendation Engine",
    category: "data-science",
    description:
      "Implemented collaborative filtering and content-based techniques to recommend movies, with evaluation on a public ratings dataset.",
    tags: ["Python", "Recommendation", "Pandas", "NumPy"],
    image: movieRecommendation,
    githubUrl: "https://github.com",
  },
  {
    id: "task-api",
    title: "Task Management API",
    category: "software",
    description:
      "A RESTful API for task management with authentication, role-based access, and automated testing. Designed for clarity and extensibility.",
    tags: ["Node.js", "Express", "PostgreSQL", "REST"],
    image: taskApi,
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    id: "ecommerce-app",
    title: "E-Commerce Web App",
    category: "software",
    description:
      "A responsive online store frontend with product browsing, cart state, and checkout flow, built with modern React patterns.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    image: ecommerceApp,
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    id: "algorithm-visualizer",
    title: "Algorithm Visualizer",
    category: "software",
    description:
      "An educational tool that animates classic sorting and pathfinding algorithms to help students understand how they work.",
    tags: ["React", "Algorithms", "Canvas", "DSA"],
    image: algorithmVisualizer,
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
];

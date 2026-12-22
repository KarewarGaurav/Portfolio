import { SiReact, SiFirebase, SiExpress, SiPostgresql, SiVite, SiMongodb, SiNodedotjs, SiPython, SiFastapi, SiN8N, SiOpenai, SiGooglegemini } from "react-icons/si";
import { FaDatabase, FaCreditCard, FaRss, FaBrain, FaNetworkWired, FaSlack } from "react-icons/fa";

export interface TechIcon {
  name: string;
  icon: any;
  color: string;
}

export interface StatusBadge {
  label: string;
  color: string;
  bg: string;
  dot: string;
  border: string;
}

export interface Project {
  title: string;
  description: string;
  points?: string[];
  techIcons: TechIcon[];
  github?: string;
  website?: string;
  status: StatusBadge;
  imagePlaceholder?: string;
  coverImage?: string;
  imageAlt?: string;
  illustration?: boolean;
  video?: string | null;
  demos?: { label: string; url: string }[];
  category: 'AI' | 'Full Stack';
}

export const projects: Project[] = [
  {
    title: "AI Automation & n8n Workflows",
    description: "Built AI-powered workflows for CarOnPhone to automate research, data collection, and content operations.",
    points: [
      "Built 17 n8n workflows with AI integrations",
      "Reduced car-launch data collection from about half a day to at most 10 minutes per launch",
      "Automated launch monitoring, data extraction, and Gemini content workflows",
      "Added source verification, originality checks, retries, and duplicate detection",
      "Integrated RAG assistants and automated email, document extraction, and data synchronization"
    ],
    techIcons: [
      { name: "n8n", icon: SiN8N, color: "#FF6D5B" },
      { name: "Google Gemini", icon: SiGooglegemini, color: "#8E75FF" },
      { name: "APIs", icon: FaNetworkWired, color: "#60a5fa" }
    ],
    demos: [
      { label: "Watch demo 1", url: "https://drive.google.com/file/d/17iBAtP0ZvDVcVKxDBkHs_G2uDlAvWV5a/view" },
      { label: "Watch demo 2", url: "https://drive.google.com/file/d/1ggFC99_TuSIQwtAvpaH2Z9SGzHBSO_7_/view" }
    ],
    status: { label: "AI Automation", color: "text-blue-900 font-bold", bg: "bg-blue-100/80", dot: "bg-blue-600", border: "border-blue-200/50" },
    category: "AI",
    coverImage: "/n8n-workflow-illustration.png",
    imageAlt: "Illustration of an n8n-style workflow canvas",
    illustration: true
  },
  {
    title: "AI Daily News Briefing System",
    description: "Built an automated system that collects, filters, ranks, and summarizes news using LLMs, APIs, and RSS feeds.",
    points: [
      "Automated news ingestion from APIs and RSS",
      "Removed duplicates and categorized content",
      "Generated summaries using LLMs",
      "Delivered categorized PDF reports via email and a Streamlit dashboard",
      "Built a modular backend using FastAPI, a scheduler, and CLI"
    ],
    techIcons: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "FastAPI", icon: SiFastapi, color: "#05998B" },
      { name: "LLM APIs", icon: SiOpenai, color: "#412991" },
      { name: "n8n", icon: SiN8N, color: "#FF6D5B" },
      { name: "RSS", icon: FaRss, color: "#EE802F" }
    ],
    status: {
      label: "AI System",
      color: "text-blue-900 font-bold",
      bg: "bg-blue-100/80 backdrop-blur-sm",
      dot: "bg-blue-600",
      border: "border-blue-200/50"
    },
    category: "AI",
    imagePlaceholder: "bg-gradient-to-br from-blue-600 to-indigo-900",
    coverImage: "/ai-news-preview.png",
  },
  {
    title: "RAG Chatbot",
    description: "Built a retrieval based chatbot using LLMs, embeddings, and vector database for accurate context aware responses.",
    points: [
      "Implemented RAG pipeline with embeddings and retrieval",
      "Stored data in Pinecone vector database",
      "Used Google Gemini for chat and embeddings",
      "Built AI agent with memory and tool support",
      "Automated workflows using n8n",
      "Integrated with Slack for real time interaction"
    ],
    techIcons: [
      { name: "n8n", icon: SiN8N, color: "#FF6D5B" },
      { name: "Pinecone", icon: FaDatabase, color: "#27272a" },
      { name: "Google Gemini", icon: SiGooglegemini, color: "#8E75FF" },
      { name: "LLM", icon: FaBrain, color: "#FF69B4" },
      { name: "Vector DB", icon: FaDatabase, color: "#4479A1" }
    ],
    status: {
      label: "AI System",
      color: "text-blue-900 font-bold",
      bg: "bg-blue-100/80 backdrop-blur-sm",
      dot: "bg-blue-600",
      border: "border-blue-200/50"
    },
    category: "AI",
    imagePlaceholder: "bg-gradient-to-br from-purple-600 to-blue-900",
    coverImage: "/rag-preview.png",
  },
  {
    title: "ABGP Portal",
    description: "A multilingual consumer rights platform for a national organization with 38 regional chapters and support for nine languages.",
    points: ["Built membership, renewals, and donations with Razorpay", "Developed an admin dashboard for complaints, petitions, and workflows", "Implemented role-based access with Supabase and JWT"],
    techIcons: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" }
    ],
    status: { label: "Full Stack", color: "text-emerald-900 font-bold", bg: "bg-emerald-100/80", dot: "bg-emerald-600", border: "border-emerald-200/50" },
    category: "Full Stack",
    coverImage: "/abgp-preview.png",
    website: "https://abgpindia.in/"
  },
  {
    title: "Zica-Zima CRM",
    description: "Built a CRM system for managing students, leads, fees, and operations.",
    points: [
      "Role based access control",
      "Automated fee alerts and notifications",
      "End to end workflow system"
    ],
    techIcons: [
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Express", icon: SiExpress, color: "#ffffff" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" }
    ],
    github: "https://github.com/KarewarGaurav/Zica-Zima-CRM",
    status: {
      label: "Operational",
      color: "text-orange-900 font-bold",
      bg: "bg-orange-100/80 backdrop-blur-sm",
      dot: "bg-orange-600",
      border: "border-orange-200/50"
    },
    category: "Full Stack",
    coverImage: "/image.png",
    video: "/zica-zima-crm.mp4",
  },
  {
    title: "AstraClean",
    description: "Built a service booking platform with payment integration and real time data handling.",
    points: [
      "Booking system with real time updates",
      "Secure payment integration",
      "Smooth user experience"
    ],
    techIcons: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "Payment", icon: FaCreditCard, color: "#5F259F" }
    ],
    github: "",
    website: "https://astraclean.cleanto.in/",
    status: {
      label: "Live",
      color: "text-emerald-900 font-bold",
      bg: "bg-emerald-100/80 backdrop-blur-sm",
      dot: "bg-emerald-600",
      border: "border-emerald-200/50"
    },
    category: "Full Stack",
    coverImage: "/astraclean-preview.png",
  },
  {
    title: "Path2Placement",
    description: "Built an e learning platform with course purchases, test series, and internship applications.",
    techIcons: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" }
    ],
    github: "https://github.com/KarewarGaurav/Path2Placement",
    website: "https://www.path2placement.com/",
    status: {
      label: "Completed",
      color: "text-emerald-900 font-bold",
      bg: "bg-emerald-100/80 backdrop-blur-sm",
      dot: "bg-emerald-600",
      border: "border-emerald-200/50"
    },
    category: "Full Stack",
    coverImage: "/path2placement-preview.png",
  },
  {
    title: "Vitrag Lab System",
    description: "Built a lab management system with sample tracking and automated PDF report generation.",
    points: [
      "Manage concrete cube test requests and record sample details",
      "Capture test results, calculate measurements, and compare concrete strength",
      "Attach specimen photos and generate test reports"
    ],
    techIcons: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" }
    ],
    github: "https://github.com/KarewarGaurav/Vitrag-Lab-System",
    status: {
      label: "Completed",
      color: "text-emerald-900 font-bold",
      bg: "bg-emerald-100/80 backdrop-blur-sm",
      dot: "bg-emerald-600",
      border: "border-emerald-200/50"
    },
    category: "Full Stack",
    coverImage: "/vitrag-preview.png",
    video: "/vitrag-video1.mp4",
  }
];

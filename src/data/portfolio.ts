export type ProjectStatus = "live" | "concept";
export type ProjectCategory = "Full Stack" | "AI / ML";

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  accent: "blue" | "violet" | "cyan";
  skills: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  type: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  description: string;
  features: string[];
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  architectureNotes?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuerOrProgram: string;
  badge: string;
  category: "Open Source" | "Certification";
  summary: string;
  highlights: string[];
  link?: string;
}

export const PERSONAL_INFO = {
  name: "Md Ashad",
  initials: "MA",
  title: "Full Stack Developer | Python Developer | AI/ML Enthusiast",
  heroHeadlinePrefix: "Building Digital Experiences",
  heroHeadlineAccent: "Through Code & Intelligence.",
  location: "Kharadi, Pune, Maharashtra, India",
  email: "asadanwarr0@gmail.com",
  phone: "+91 7667065411",
  phoneHref: "tel:+917667065411",
  github: "https://github.com/mdashad0",
  linkedin: "https://www.linkedin.com/in/md-ashad-365686359",
  resumePath: "/Md_Ashad_Resume.pdf",
  availability: "Available for Internships & Full-Stack / AI Roles",
  intro:
    "I am a passionate Computer Science Engineering student and developer with hands-on experience in full-stack web development and a growing interest in Artificial Intelligence and Machine Learning. I enjoy building scalable applications, solving real-world problems, and exploring innovative technologies.",
  aboutParagraphs: [
    "I'm a fourth-year B.E. Computer Science Engineering student at Dhole Patil College of Engineering, Pune (CGPA: 8.23), focused on crafting reliable, scalable full-stack software and intelligent applications.",
    "Across full-stack web development, I work comfortably end-to-end—designing responsive React and Next.js interfaces, structuring RESTful Node.js, Express.js, and FastAPI backends, and modeling data in MongoDB and MySQL.",
    "In parallel, I'm actively building depth in Python, Machine Learning, Deep Learning, Neural Networks, and Computer Vision—driven by a problem-solving mindset, open-source collaboration, and continuous engineering growth.",
  ],
  rotatingFocus: [
    "Scalable Next.js & MERN Web Applications",
    "Python, FastAPI & Applied AI/ML Systems",
    "Clean Architecture & Open-Source Engineering",
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    subtitle: "Core languages for software, backend & algorithms",
    accent: "blue",
    skills: [
      { name: "Python", iconKey: "python" },
      { name: "Java", iconKey: "java" },
      { name: "C++", iconKey: "cpp" },
      { name: "JavaScript", iconKey: "javascript" },
    ],
  },
  {
    title: "Frontend",
    subtitle: "Responsive interfaces & modern React ecosystems",
    accent: "cyan",
    skills: [
      { name: "React.js", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "HTML", iconKey: "html" },
      { name: "CSS", iconKey: "css" },
      { name: "Bootstrap", iconKey: "bootstrap" },
    ],
  },
  {
    title: "Backend",
    subtitle: "APIs, server logic & scalable services",
    accent: "violet",
    skills: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Express.js", iconKey: "express" },
      { name: "FastAPI", iconKey: "fastapi" },
    ],
  },
  {
    title: "Databases",
    subtitle: "Document & relational data modeling",
    accent: "blue",
    skills: [
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "MySQL", iconKey: "mysql" },
    ],
  },
  {
    title: "AI/ML & Data Science",
    subtitle: "Model training, NLP, neural nets & analysis",
    accent: "violet",
    skills: [
      { name: "Machine Learning", iconKey: "ml" },
      { name: "Deep Learning", iconKey: "dl" },
      { name: "Neural Networks", iconKey: "neural" },
      { name: "Computer Vision", iconKey: "vision" },
      { name: "TensorFlow", iconKey: "tensorflow" },
      { name: "PyTorch", iconKey: "pytorch" },
      { name: "Scikit-learn", iconKey: "sklearn" },
      { name: "NumPy", iconKey: "numpy" },
      { name: "Pandas", iconKey: "pandas" },
    ],
  },
  {
    title: "Tools & Workflow",
    subtitle: "Version control, collaboration & IDE tooling",
    accent: "cyan",
    skills: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "VS Code", iconKey: "vscode" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Full Stack Development Intern",
    company: "SaiKet Systems",
    duration: "August 2026 – October 2026",
    location: "Pune, Maharashtra (Remote)",
    type: "Internship",
    highlights: [
      "Contributed to frontend and backend development of web applications across the application stack.",
      "Supported application feature development, bug resolution, and ongoing maintenance tasks.",
      "Collaborated across UI components, server endpoints, and data persistence layers.",
    ],
  },
  {
    role: "Open Source Contributor",
    company: "Open Source Connect",
    duration: "February 2026 – April 2026",
    location: "Remote",
    type: "Open Source",
    highlights: [
      "Contributed to Open Source Connect Global 2026 through community-driven software initiatives.",
      "Collaborated on code improvements, pull requests, and issue resolution using GitHub workflows.",
      "Gained hands-on experience in team development practices, code reviews, and mentorship.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "car-rental",
    title: "CarRental – Luxury Car Rental Platform",
    shortTitle: "CarRental",
    category: "Full Stack",
    status: "live",
    featured: true,
    description:
      "A full-stack luxury car rental platform where customers can browse curated vehicles, check real-time availability, and complete online bookings securely.",
    features: [
      "User authentication & protected accounts",
      "Secure booking management & reservation tracking",
      "Real-time car availability checking",
      "Admin dashboard with search and filtering",
    ],
    technologies: ["Next.js", "Node.js", "MongoDB"],
    image: "/images/projects/car-rental.png",
    liveUrl: "https://car-rental-three-beryl.vercel.app/",
    githubUrl: "https://github.com/mdashad0/Car-Rental",
  },
  {
    id: "ai-resume-analyzer",
    title: "AI-Powered Resume & Job Match Analyzer",
    shortTitle: "Resume & Job Match Analyzer",
    category: "AI / ML",
    status: "concept",
    featured: true,
    description:
      "An AI-powered application concept designed to parse resumes, extract candidate skills via NLP, and compute relevance match scores against target job descriptions.",
    features: [
      "Planned: Automated resume parsing & text normalization",
      "Planned: NLP-based skill extraction pipeline",
      "Planned: TF-IDF vectorization & cosine similarity scoring",
      "Planned: Resume–job match breakdown & MongoDB storage",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "NLP",
      "Scikit-learn",
      "Pandas",
      "React.js",
      "MongoDB",
    ],
    image: "/images/projects/ai-resume-analyzer.jpg",
    architectureNotes: [
      "Stage 1 — Ingestion: Upload candidate resume & target job description to FastAPI service.",
      "Stage 2 — NLP Pipeline: Clean text with Pandas, extract technical skills, and vectorize terms via Scikit-learn TF-IDF.",
      "Stage 3 — Similarity Scoring: Compute cosine similarity score and surface matched vs. missing skill keywords.",
      "Stage 4 — Persistence & UI: Store match evaluations in MongoDB and render interactive feedback in React.js.",
    ],
  },
  {
    id: "sensai-career-coach",
    title: "SensAI – AI Career Coach",
    shortTitle: "SensAI Career Coach",
    category: "AI / ML",
    status: "live",
    featured: true,
    description:
      "An AI-powered career development platform combining industry insights with intelligent resume building, adaptive interview preparation, and AI-generated cover letters.",
    features: [
      "AI-generated cover letters & career guidance",
      "Intelligent resume builder workflow",
      "Adaptive interview preparation & insights",
    ],
    technologies: ["Next.js", "React.js", "JavaScript", "Tailwind CSS"],
    image: "/images/projects/career-coach.png",
    liveUrl: "https://career-coach-navy.vercel.app/",
    githubUrl: "https://github.com/mdashad0/Career-Coach",
  },
  {
    id: "food-delivery",
    title: "QuickBite – Food Ordering Platform",
    shortTitle: "Food Delivery Platform",
    category: "Full Stack",
    status: "live",
    featured: false,
    description:
      "A modern full-stack food ordering web application enabling customers to explore categorized menus, manage cart items, and place meal orders from a clean interface.",
    features: [
      "Categorized menu browsing & dish discovery",
      "Interactive cart management & order checkout",
      "Responsive storefront UI with REST API integration",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    image: "/images/projects/food-delivery.jpg",
    liveUrl: "https://project-food-delivery-site-frontend.onrender.com",
    githubUrl: "https://github.com/mdashad0/Project-Food-delivery-site-",
  },
  {
    id: "wanderlust",
    title: "Wanderlust – Stays & Travel Marketplace",
    shortTitle: "Wanderlust",
    category: "Full Stack",
    status: "live",
    featured: false,
    description:
      "A full-stack accommodation discovery and listing platform inspired by modern travel marketplaces, allowing owners to showcase properties and travelers to book stays.",
    features: [
      "Property listing creation & management",
      "User authentication & session security",
      "Interactive stay exploration & reviews",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "JavaScript"],
    image: "/images/projects/wanderlust.jpg",
    liveUrl: "https://majorproject-5-hp15.onrender.com",
    githubUrl: "https://github.com/mdashad0/MajorProject",
  },
  {
    id: "gemini-clone",
    title: "Gemini Clone – Conversational AI App",
    shortTitle: "Gemini Clone",
    category: "AI / ML",
    status: "live",
    featured: false,
    description:
      "A responsive conversational AI web application built with React.js and the Google Generative AI API for real-time prompt responses and interactive session history.",
    features: [
      "Google Generative AI API integration",
      "Prompt history sidebar & clean dark/light responses",
      "Responsive conversational chat layout",
    ],
    technologies: ["React.js", "JavaScript", "CSS"],
    image: "/images/projects/gemini-clone.png",
    liveUrl: "https://gemini-clone-11.onrender.com/",
    githubUrl: "https://github.com/mdashad0/Gemini-Clone",
  },
  {
    id: "health-matters",
    title: "Health-Matters – Public Health Literacy Portal",
    shortTitle: "Health-Matters",
    category: "Full Stack",
    status: "live",
    featured: false,
    description:
      "A bilingual (English & Hindi) public health literacy portal built for educational health awareness, featuring interactive topic exploration, plate diet guides, and knowledge quizzes.",
    features: [
      "Bilingual EN / हिन्दी interface & topic search",
      "Interactive health literacy quizzes",
      "Structured condition, prevention & home-care guides",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
    image: "/images/projects/health-matters.png",
    liveUrl: "https://healthmatters1.vercel.app",
    githubUrl: "https://github.com/mdashad0/Health-Matters",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "apertre-3",
    title: "Ranked #6 in Apertre 3.0 Open Source Program",
    issuerOrProgram: "Apertre 3.0",
    badge: "Rank #6",
    category: "Open Source",
    summary:
      "Achieved 6th place overall on the Apertre 3.0 open-source leaderboard through consistent pull requests, bug fixes, and feature contributions.",
    highlights: [
      "Ranked #6 among participating open-source contributors",
      "Collaborated across repositories using Git & GitHub PR workflows",
      "Delivered code improvements and issue resolutions under review",
    ],
    link: "https://github.com/mdashad0",
  },
  {
    id: "osc-global-2026",
    title: "Open Source Connect Global 2026 Contributor",
    issuerOrProgram: "Open Source Connect",
    badge: "Feb – Apr 2026",
    category: "Open Source",
    summary:
      "Selected contributor for Open Source Connect Global 2026, shipping community-driven software enhancements with mentorship and peer reviews.",
    highlights: [
      "Community-driven software development initiatives",
      "Team-based issue triage and GitHub collaboration",
      "Code quality improvements across real-world projects",
    ],
    link: "https://github.com/mdashad0",
  },
  {
    id: "fullstack-cert",
    title: "Full Stack Development Certification",
    issuerOrProgram: "Verified Credential",
    badge: "Certified",
    category: "Certification",
    summary:
      "Certified in end-to-end full-stack web development covering modern frontend frameworks, RESTful backend APIs, authentication, and database integration.",
    highlights: [
      "Frontend architecture with React.js, Next.js, HTML & CSS",
      "Backend API development with Node.js & Express.js",
      "Database schema design and CRUD workflows with MongoDB & MySQL",
    ],
  },
  {
    id: "aiml-cert",
    title: "AI/ML Certification",
    issuerOrProgram: "Verified Credential",
    badge: "Certified",
    category: "Certification",
    summary:
      "Certified in Artificial Intelligence & Machine Learning foundations, covering supervised/unsupervised learning, neural networks, and Python data workflows.",
    highlights: [
      "Python data preprocessing with NumPy & Pandas",
      "Classical ML models and evaluation using Scikit-learn",
      "Deep learning & neural network fundamentals with TensorFlow & PyTorch",
    ],
  },
];

export const EDUCATION = {
  degree: "B.E. Computer Science Engineering",
  fullDegree: "Bachelor of Engineering (B.E.), Computer Science",
  institution: "Dhole Patil College of Engineering, Pune",
  year: "Fourth Year",
  location: "Pune, Maharashtra, India",
  cgpa: "8.23",
  jeePercentile: "82.86",
  focusAreas: [
    "Data Structures & Algorithms",
    "Full-Stack Web Engineering",
    "Database Management Systems",
    "Artificial Intelligence & Machine Learning",
    "Computer Vision & Deep Learning",
  ],
};

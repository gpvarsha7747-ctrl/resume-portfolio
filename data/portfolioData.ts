export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  category: string;
  level: number;
}

export interface TimelineItem {
  year: string;
  title: string;
  company: string;
  description: string;
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  avatar: string;
}

export interface PortfolioData {
  profile: ProfileData;
  projects: Project[];
  skills: Skill[];
  timeline: TimelineItem[];
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "G.P Varsha",
    role: "Full Stack Developer",
    tagline: "Building scalable web applications with React, Django, and Python.",
    bio: "Full Stack Developer with hands-on experience building scalable web applications using React, Redux, and Django. Developed production-level features including authentication, RBAC, and REST APIs with measurable improvements in performance and user experience. Strong in problem-solving, API integration, and building responsive UI.",
    email: "gpvarsha0930@gmail.com",
    github: "https://github.com/gpvarsha7747-ctrl",
    linkedin: "https://linkedin.com/in/gpvarsha",
    avatar: "/assets/profilepic.jpeg",
  },
  projects: [
    {
      id: "proj-1",
      title: "Appointment Booking Application",
      description: "Full-stack web application streamlining scheduling, reducing manual conflicts, and improving appointment management efficiency. Supports booking, updating, canceling, and tracking appointments through secure workflows.",
      tags: ["React", "Redux", "Python", "Django", "PostgreSQL"],
      image: "/assets/projectmain.jpg",
      liveUrl: "#",
      repoUrl: "https://github.com/gpvarsha7747-ctrl/salon-management-system",
      featured: true,
    },
  ],
  skills: [
    { name: "React.js", category: "Frontend", level: 85 },
     { name: "Next.js", category: "Frontend", level: 85 },
    { name: "JavaScript (ES6+)", category: "Frontend", level: 82 },
    { name: "HTML5", category: "Frontend", level: 90 },
    { name: "CSS3", category: "Frontend", level: 88 },
    { name: "Bootstrap", category: "Frontend", level: 80 },
    { name: "Python", category: "Backend", level: 85 },
    // { name: "FastAPI", category: "Backend", level: 75 },
    { name: "Django", category: "Backend", level: 88 },
    { name: "MySQL", category: "Database", level: 78 },
    { name: "PostgreSQL", category: "Database", level: 82 },
    { name: "SQLite", category: "Database", level: 80 },
    { name: "REST APIs", category: "Concepts", level: 85 },
    { name: "MVC Architecture", category: "Concepts", level: 82 },
    { name: "Authentication & RBAC", category: "Concepts", level: 80 },
    { name: "CRUD Operations", category: "Concepts", level: 88 },
    { name: "Git / GitHub", category: "Tools", level: 85 },
    { name: "Postman", category: "Tools", level: 82 },
    { name: "VS Code", category: "Tools", level: 90 },
  ],
  timeline: [
    {
      year: "Jul 2025 – Feb 2026",
      title: "Full Stack Developer",
      company: "NMIT Solutions Pvt Ltd, Bangalore",
      description: "Designed and developed a full-stack Appointment Booking Application used by 100+ test users, automating scheduling and reducing manual booking conflicts by 60%. Built 12+ RESTful APIs using Django and Python. Developed 15+ reusable responsive UI components with React and Redux, reducing re-renders by 35%. Implemented secure role-based authentication and protected routes.",
    },
    {
      year: "Feb 2024 – Jan 2025",
      title: "Service Desk Management",
      company: "Primus Global (Accenture), Bangalore",
      description: "Provided Level 2 technical support in a 24x7 rotational shift environment, resolving complex incidents escalated from L1 teams while consistently meeting SLA targets. Managed 35–45 tickets daily. Performed root cause analysis for recurring issues, reducing repeat incidents by 30%.",
    },
    {
      year: "2018 – 2022",
      title: "B.Tech – Information Science and Technology",
      company: "Presidency University, Bangalore",
      description: "Bachelor of Technology in Information Science and Technology. Built foundational knowledge in software engineering, data structures, databases, and web development.",
    },
  ],
};

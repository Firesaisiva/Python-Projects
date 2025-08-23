export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  level: number; // 1-5
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'other';
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  resumeUrl: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter?: string;
    portfolio?: string;
  };
}

export const personalInfo: PersonalInfo = {
  name: "Your Name",
  title: "Software Developer | Software Engineer",
  email: "your.email@example.com",
  phone: "+1 (555) 123-4567",
  location: "Your City, Country",
  bio: "Passionate software developer with a strong foundation in full-stack development. Recent graduate with hands-on experience in modern web technologies and a keen interest in creating efficient, scalable solutions. Seeking opportunities to contribute to innovative projects while continuing to grow as a developer.",
  resumeUrl: "/resume.pdf",
  socialLinks: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
    portfolio: "https://yourportfolio.com"
  }
};

export const skills: Skill[] = [
  // Frontend
  { name: "React", level: 4, category: "frontend" },
  { name: "Next.js", level: 4, category: "frontend" },
  { name: "TypeScript", level: 4, category: "frontend" },
  { name: "JavaScript", level: 5, category: "frontend" },
  { name: "HTML5", level: 5, category: "frontend" },
  { name: "CSS3", level: 4, category: "frontend" },
  { name: "Tailwind CSS", level: 4, category: "frontend" },
  { name: "Sass/SCSS", level: 3, category: "frontend" },
  
  // Backend
  { name: "Node.js", level: 4, category: "backend" },
  { name: "Express.js", level: 4, category: "backend" },
  { name: "Python", level: 3, category: "backend" },
  { name: "Django", level: 3, category: "backend" },
  { name: "RESTful APIs", level: 4, category: "backend" },
  { name: "GraphQL", level: 2, category: "backend" },
  
  // Database
  { name: "MongoDB", level: 3, category: "database" },
  { name: "PostgreSQL", level: 3, category: "database" },
  { name: "MySQL", level: 3, category: "database" },
  { name: "Firebase", level: 3, category: "database" },
  
  // Tools
  { name: "Git", level: 4, category: "tools" },
  { name: "Docker", level: 2, category: "tools" },
  { name: "VS Code", level: 5, category: "tools" },
  { name: "Postman", level: 4, category: "tools" },
  { name: "Figma", level: 3, category: "tools" },
  { name: "Vercel", level: 4, category: "tools" },
  { name: "Netlify", level: 3, category: "tools" },
];

export const projects: Project[] = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform with user authentication, payment integration, and admin dashboard.",
    longDescription: "Built a comprehensive e-commerce solution using Next.js and TypeScript. Features include user authentication, product catalog, shopping cart, payment processing with Stripe, order management, and an admin dashboard for inventory management.",
    image: "/projects/ecommerce.jpg",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Stripe", "Tailwind CSS", "NextAuth.js"],
    githubUrl: "https://github.com/yourusername/ecommerce-platform",
    liveUrl: "https://your-ecommerce.vercel.app",
    featured: true
  },
  {
    id: "task-management-app",
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team collaboration features.",
    longDescription: "Developed a task management application similar to Trello with drag-and-drop functionality, real-time collaboration, and team management. Used React, Node.js, and Socket.io for real-time updates.",
    image: "/projects/taskmanager.jpg",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Express.js", "CSS3"],
    githubUrl: "https://github.com/yourusername/task-manager",
    liveUrl: "https://your-taskmanager.vercel.app",
    featured: true
  },
  {
    id: "weather-dashboard",
    title: "Weather Dashboard",
    description: "A responsive weather application with location-based forecasts and interactive charts.",
    longDescription: "Created a weather dashboard that provides current conditions and 7-day forecasts. Features include geolocation, search functionality, interactive charts for weather data visualization, and responsive design.",
    image: "/projects/weather.jpg",
    technologies: ["React", "Chart.js", "OpenWeather API", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/yourusername/weather-dashboard",
    liveUrl: "https://your-weather.vercel.app",
    featured: false
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description: "A modern, responsive portfolio website showcasing projects and skills with dark/light theme.",
    longDescription: "Designed and developed this portfolio website using Next.js, TypeScript, and Tailwind CSS. Features include responsive design, dark/light theme toggle, contact form integration, and optimized performance.",
    image: "/projects/portfolio.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    githubUrl: "https://github.com/yourusername/portfolio",
    liveUrl: "https://yourportfolio.vercel.app",
    featured: false
  }
];

export const experiences: Experience[] = [
  {
    id: "frontend-intern",
    title: "Frontend Developer Intern",
    company: "Tech Startup Inc.",
    location: "Remote",
    duration: "Jun 2024 - Aug 2024",
    description: [
      "Developed responsive web applications using React and TypeScript",
      "Collaborated with design team to implement pixel-perfect UI components",
      "Optimized application performance, reducing load times by 30%",
      "Participated in code reviews and followed agile development practices"
    ],
    technologies: ["React", "TypeScript", "CSS3", "Git", "Figma"]
  },
  {
    id: "freelance-developer",
    title: "Freelance Web Developer",
    company: "Self-Employed",
    location: "Remote",
    duration: "Jan 2024 - Present",
    description: [
      "Built custom websites for small businesses using modern web technologies",
      "Delivered 5+ projects with 100% client satisfaction rate",
      "Managed end-to-end project development including requirements gathering, design, and deployment",
      "Provided ongoing maintenance and support for client websites"
    ],
    technologies: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"]
  },
  {
    id: "web-dev-trainee",
    title: "Web Development Trainee",
    company: "Digital Solutions Agency",
    location: "Your City",
    duration: "Sep 2023 - Dec 2023",
    description: [
      "Completed intensive training program in full-stack web development",
      "Built multiple projects including e-commerce sites and web applications",
      "Learned best practices for clean code, testing, and deployment",
      "Mentored junior trainees and contributed to team knowledge sharing"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "Express.js"]
  }
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  institution: "Your University",
  duration: "2020 - 2024",
  gpa: "3.8/4.0",
  relevantCourses: [
    "Data Structures and Algorithms",
    "Web Development",
    "Database Management Systems",
    "Software Engineering",
    "Computer Networks",
    "Operating Systems"
  ]
};
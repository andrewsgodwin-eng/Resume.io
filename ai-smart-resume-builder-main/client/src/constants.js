export const INITIAL_RESUME_DATA = {
  title: "Software Engineer Resume",
  personalInfo: {
    fullName: "Alex Chen",
    targetRole: "Full Stack Software Engineer",
    email: "alex.chen@example.com",
    phone: "+1 (555) 432-8765",
    location: "San Francisco, CA",
    website: "https://alexchen.dev",
    linkedin: "linkedin.com/in/alexchen",
    github: "github.com/alexchen",
    summary: "Dynamic and results-driven Full Stack Engineer with 4+ years of experience designing high-throughput web applications with React, Node.js, and MongoDB. Passionate about AI integrations, microservice architecture, and responsive user experiences."
  },
  experience: [
    {
      company: "TechNova Solutions",
      position: "Senior Full Stack Developer",
      location: "San Francisco, CA",
      startDate: "2022-03",
      endDate: "",
      current: true,
      bullets: [
        "Architected and deployed a distributed microservices platform processing 1.2M daily transactions with 99.98% uptime.",
        "Engineered AI-driven intelligent search features using vector embeddings, reducing user inquiry resolution time by 34%.",
        "Mentored 6 junior engineers on modern React best practices, test-driven development, and CI/CD automation pipelines."
      ]
    },
    {
      company: "Apex Digital Labs",
      position: "Frontend Software Engineer",
      location: "San Jose, CA",
      startDate: "2020-06",
      endDate: "2022-02",
      current: false,
      bullets: [
        "Revamped customer-facing web dashboard using React and Tailwind CSS, increasing Core Web Vitals performance score from 62 to 94.",
        "Collaborated with UX and backend teams to implement real-time analytics streaming with WebSockets and Redis.",
        "Eliminated legacy rendering bottlenecks, cutting page load times by 45% across mobile and desktop devices."
      ]
    }
  ],
  education: [
    {
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      location: "Berkeley, CA",
      startDate: "2016-08",
      endDate: "2020-05",
      gpa: "3.85 / 4.0",
      honors: "Dean's Honor List, Magna Cum Laude"
    }
  ],
  skills: {
    technical: [
      "JavaScript (ES6+)", "TypeScript", "React.js", "Node.js", "Express.js",
      "MongoDB", "PostgreSQL", "REST APIs", "GraphQL", "Tailwind CSS", "HTML5 & CSS3"
    ],
    tools: [
      "Git & GitHub", "Docker", "AWS (S3, EC2)", "Vite", "Postman", "Jest", "Linux / Bash"
    ],
    soft: [
      "Agile & Scrum", "Cross-Functional Collaboration", "Technical Mentorship", "System Design", "Problem Solving"
    ]
  },
  projects: [
    {
      title: "PulseAI - Automated Content Generator",
      description: "Full-stack SaaS application harnessing LLM APIs to generate SEO-optimized articles with automated social media scheduling.",
      techStack: ["React", "Node.js", "MongoDB", "OpenAI API", "Tailwind CSS"],
      githubUrl: "github.com/alexchen/pulse-ai",
      liveUrl: "pulseai-demo.web.app",
      highlights: [
        "Handled 10,000+ active beta users with zero downtime.",
        "Integrated secure Stripe payment gateways and webhook processing."
      ]
    },
    {
      title: "CloudTask - Kanban Collaboration Suite",
      description: "Real-time collaborative task management platform with drag-and-drop workflow boards and instant notification feeds.",
      techStack: ["React", "Express", "Socket.io", "Tailwind CSS"],
      githubUrl: "github.com/alexchen/cloudtask",
      liveUrl: "cloudtask-app.com",
      highlights: [
        "Reduced synchronization latency to under 30ms via WebSocket rooms."
      ]
    }
  ],
  certifications: [
    {
      name: "AWS Certified Solutions Architect — Associate",
      issuer: "Amazon Web Services",
      date: "2023-09",
      url: "aws.amazon.com/verify"
    },
    {
      name: "Meta Front-End Developer Professional Certificate",
      issuer: "Coursera / Meta",
      date: "2022-04",
      url: "coursera.org/verify"
    }
  ],
  design: {
    templateId: "modern", // "modern" | "executive" | "tech" | "minimal"
    primaryColor: "#4A5D46",
    fontFamily: "Inter",
    spacing: "normal"
  },
  atsAnalysis: {
    isSample: true,
    score: 88,
    targetJobTitle: "Full Stack Engineer",
    matchedKeywords: ["React.js", "Node.js", "MongoDB", "TypeScript", "Docker", "REST APIs", "CI/CD", "AWS"],
    missingKeywords: ["Kubernetes", "Redis", "Terraform"],
    suggestions: [
      "Explicitly mention your experience with caching mechanisms like Redis in your backend projects.",
      "Incorporate container orchestration keywords such as Kubernetes or ECS into your deployment bullets."
    ]
  }
};

export const TEMPLATES = [
  { id: "modern", name: "Modern Pro", description: "Clean dual-column header with badge tags and accent borders" },
  { id: "executive", name: "Executive", description: "Timeless traditional serif layout favored by Fortune 500 recruiters" },
  { id: "tech", name: "Tech Minimalist", description: "Developer-focused layout with monospace highlights and code badges" },
  { id: "compact", name: "Compact Clean", description: "Space-optimized single-column layout packed with high information density" }
];

export const COLOR_PALETTES = [
  { name: "Moss Green", value: "#4A5D46" },
  { name: "Obsidian", value: "#121210" },
  { name: "Espresso Brown", value: "#6B4F3B" },
  { name: "Charcoal", value: "#242320" },
  { name: "Royal Blue", value: "#2563eb" },
  { name: "Slate Navy", value: "#1e293b" }
];

export const FONT_OPTIONS = [
  { name: "Inter (Modern Sans)", value: "Inter", family: "font-sans" },
  { name: "Merriweather (Executive Serif)", value: "Merriweather", family: "font-serif" },
  { name: "JetBrains Mono (Tech Code)", value: "JetBrains Mono", family: "font-mono" }
];

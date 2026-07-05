export const personal = {
  name: "Saiful Islam",
  titles: [
    "Senior Software Engineer",
    "Android & iOS Developer",
    "Flutter Developer",
  ],
  summary:
    "I craft scalable, elegant mobile and backend experiences. 4+ years of shipping polished apps across Android, iOS, and Flutter — with a passion for clean architecture, performance, and thoughtful UX.",
  location: "Dhaka, Bangladesh",
  email: "saiful@example.com",
  phone: "+880 1XXX-XXXXXX",
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    facebook: "https://facebook.com/",
  },
};

export const stats = [
  { label: "Years Experience", value: 4, suffix: "+" },
  { label: "Projects Shipped", value: 20, suffix: "+" },
  { label: "Technologies", value: 10, suffix: "+" },
];

export const skills = {
  Languages: [
    { name: "Dart", level: 92 },
    { name: "Java", level: 90 },
    { name: "Kotlin", level: 88 },
    { name: "PHP", level: 78 },
  ],
  Frameworks: [
    { name: "Flutter", level: 94 },
    { name: "Spring Boot", level: 82 },
    { name: "Laravel", level: 78 },
  ],
  Architecture: [
    { name: "MVVM", level: 92 },
    { name: "MVC", level: 90 },
    { name: "BLoC", level: 88 },
    { name: "Riverpod", level: 85 },
    { name: "SOLID Principles", level: 90 },
  ],
  Tools: [
    { name: "Git / GitHub", level: 95 },
    { name: "Bitbucket", level: 85 },
    { name: "Jira / Asana", level: 88 },
    { name: "Firebase", level: 90 },
    { name: "Room Database", level: 85 },
    { name: "REST APIs", level: 92 },
  ],
} as const;

export const experiences = [
  {
    role: "Senior Android & iOS Developer",
    company: "Mojaru Education Technologies Limited",
    period: "Jul 2023 – Jan 2025",
    points: [
      "Developed LMS mobile applications with Flutter, Kotlin and Java.",
      "Integrated Firebase, Zoom SDK and third-party REST APIs.",
      "Optimized performance across low-end devices; reduced ANRs and startup time.",
      "Owned debugging, release management and code reviews.",
    ],
  },
  {
    role: "Senior Software Developer",
    company: "CYE Retail Tech Limited",
    period: "Dec 2020 – Jun 2023",
    points: [
      "Built Android apps in Java/Kotlin with MVVM architecture.",
      "Developed backend APIs in Spring Boot.",
      "Managed Google Play releases and staged rollouts.",
      "Led code reviews and mentored junior developers.",
    ],
  },
];

export const projects = [
  {
    title: "Mojaru LMS",
    description: "A Flutter-based learning platform with live classes, quizzes and course management.",
    tech: ["Flutter", "Firebase", "Zoom SDK", "REST API"],
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    github: "#",
    demo: "#",
  },
  {
    title: "Retail POS Suite",
    description: "Full-stack Android POS with inventory sync, offline mode, and reporting.",
    tech: ["Kotlin", "Spring Boot", "MVVM", "SQLite"],
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    github: "#",
    demo: "#",
  },
  {
    title: "FinFlow API",
    description: "Scalable financial transactions API with JWT auth and audit logging.",
    tech: ["Spring Boot", "PostgreSQL", "Docker"],
    category: "Backend",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=80",
    github: "#",
    demo: "#",
  },
  {
    title: "Habitly",
    description: "Cross-platform habit tracker built with Flutter and Riverpod, offline-first.",
    tech: ["Flutter", "Riverpod", "Hive"],
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
    github: "#",
    demo: "#",
  },
  {
    title: "MedTrack",
    description: "iOS medication reminder with HealthKit integration and secure sync.",
    tech: ["Flutter", "HealthKit", "Firebase"],
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80",
    github: "#",
    demo: "#",
  },
  {
    title: "Portfolio Engine",
    description: "Modular Laravel CMS powering marketing sites with headless APIs.",
    tech: ["Laravel", "PHP", "MySQL"],
    category: "Backend",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    github: "#",
    demo: "#",
  },
];

export const projectCategories = ["All", "Mobile", "Backend"] as const;

export const education = [
  {
    degree: "B.Sc in Computer Science & Engineering",
    school: "Bangladesh University of Business and Technology",
    period: "2020 – 2024",
  },
  {
    degree: "Diploma in Computer Technology",
    school: "Institute of Science and Technology",
    period: "2016 – 2020",
  },
  { degree: "HSC", school: "Higher Secondary Certificate", period: "2014 – 2016" },
  { degree: "SSC", school: "Secondary School Certificate", period: "2012 – 2014" },
];

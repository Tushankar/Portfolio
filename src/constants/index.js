export const navLinks = [
  { id: 1, name: "Home", href: "#home" },
  { id: 2, name: "About", href: "#about" },
  { id: 3, name: "Projects", href: "#projects" },
  { id: 4, name: "Experience", href: "#experience" },
  { id: 5, name: "Contact", href: "#contact" },
  { id: 6, name: "Resume", href: "/Tushankar_Saha_Resume.pdf", external: true },
];

export const RESUME_URL = "/Tushankar_Saha_Resume.pdf";

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/Tushankar" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tushankar-saha-5674a3254" },
  { name: "Email", href: "mailto:sahatushankar234@gmail.com" },
];

export const clientReviews = [
  {
    id: 1,
    name: "Pratyay Chatterjee",
    position: "Marketing Director at GreenLeaf",
    img: "assets/review1.png",
    review:
      "Working with Tushankar was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
  },
  {
    id: 2,
    name: "Subarna Mondal",
    position: "Founder of TechGear Shop",
    img: "assets/review2.png",
    review:
      "Tushankar’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.",
  },
  {
    id: 3,
    name: "Souvik ",
    position: "Project Manager at UrbanTech ",
    img: "assets/review3.png",
    review:
      "I can’t say enough good things about Tushankar. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
  },
  {
    id: 4,
    name: "Swarup Sardar",
    position: "CEO of BrightStar Enterprises",
    img: "assets/review4.png",
    review:
      "Tushankar was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.",
  },
];

const eujobsScreens = [
  { src: "/assets/projects/eujobs/home.webp", caption: "Home — job search across the EU and the UK" },
  { src: "/assets/projects/eujobs/jobs.webp", caption: "Public job board with work-mode filters & job detail" },
  { src: "/assets/projects/eujobs/agencies.webp", caption: "Agencies — place contract talent with your own agreement" },
  { src: "/assets/projects/eujobs/pricing.webp", caption: "Plans for job seekers, recruiters & agencies" },
  { src: "/assets/projects/eujobs/blog.webp", caption: "Blog with HR insights & career guides" },
  { src: "/assets/projects/eujobs/signup.webp", caption: "Sign-up — AI-powered matching, human decisions" },
];

const paisaScreens = [
  { src: "/assets/projects/paisa/cover.webp", caption: "Paisa — log a spend in two taps, on Android, iPhone & web" },
  { src: "/assets/projects/paisa/add.webp", caption: "Add an expense, income or transfer with category & payment method" },
  { src: "/assets/projects/paisa/spent.webp", caption: "Home — balance, savings and this month's budget at a glance" },
  { src: "/assets/projects/paisa/insights.webp", caption: "Insights — spending by category with daily trends" },
  { src: "/assets/projects/paisa/budgets.webp", caption: "Budgets, money owed, recurring bills & more" },
];

const karobarScreens = [
  { src: "/assets/projects/karobar-sathi/dashboard.webp", caption: "Live dashboard — today's sales, profit & quick actions" },
  { src: "/assets/projects/karobar-sathi/pos.webp", caption: "POS billing — tap, search or scan to add items" },
  { src: "/assets/projects/karobar-sathi/cart.webp", caption: "Review & pay with GST worked out automatically" },
  { src: "/assets/projects/karobar-sathi/invoice.webp", caption: "Invoices with item-level profit, shared as PDF or printed" },
  { src: "/assets/projects/karobar-sathi/khata.webp", caption: "Khata ledger — track udhaar and record payments" },
  { src: "/assets/projects/karobar-sathi/profit.webp", caption: "FIFO-costed profit & loss" },
  { src: "/assets/projects/karobar-sathi/stock.webp", caption: "Stock value, low-stock alerts & movement history" },
  { src: "/assets/projects/karobar-sathi/assistant.webp", caption: "Ask Sathi — AI assistant over the shop's own numbers" },
  { src: "/assets/projects/karobar-sathi/hindi.webp", caption: "Fully localised in 11 languages (Hindi shown)" },
  { src: "/assets/projects/karobar-sathi/tools.webp", caption: "Built-in GST, margin, EMI & interest calculators" },
  { src: "/assets/projects/karobar-sathi/welcome.webp", caption: "Onboarding with Sathi, the in-app mascot" },
];

export const myProjects = [
  {
    shortName: "EU Jobs",
    title: "EU Jobs — AI Job & Talent Matching Platform",
    category: "Web Platform",
    status: "Live",
    role: "Full Stack Developer · Built at Kyptronix LLP · 2026",
    desc: "A job portal for the EU and the UK that brings candidates, recruiters and staffing agencies together. Candidates build one profile and get AI-matched to roles, recruiters find and rank talent, and agencies place contract workers with their clients under their own agreements.",
    subdesc:
      "Built on React 19 and an Express 5 + MongoDB API with separate Candidate, Recruiter, Agency and Admin workspaces. OpenAI embeddings and models power match scores, match explanations, CV drafts and job summaries, all cached and capped per user. Stripe subscriptions run each plan, and the platform adds messaging, interviews, courses, GDPR data tools, and full English, Spanish and French support.",
    highlights: [
      "AI match scores with explanations",
      "Candidate, recruiter, agency & admin workspaces",
      "AI CV drafts, profile summaries & translation",
      "Agency placements with AI-read agreements",
      "Stripe plans for every role",
      "English, Spanish & French",
    ],
    tags: ["React 19", "Vite", "Redux Toolkit", "Node.js", "Express 5", "MongoDB", "OpenAI", "Stripe"],
    href: "https://eujobs-frontend.vercel.app",
    texture: "/textures/project/eujobs.mp4",
    logo: "/assets/projects/eujobs/logo-dark.svg",
    logoWide: true,
    logoStyle: {
      boxShadow: "0px 0px 60px 0px #447BBE4D",
    },
    screens: eujobsScreens,
  },
  {
    shortName: "Paisa",
    title: "Paisa — AI Personal Expense Tracker",
    category: "Mobile App + Web PWA",
    status: "Live",
    role: "Designed & built end to end — mobile app, web PWA and API · 2026",
    desc: "An India-first personal finance app that shows where every rupee goes. Log an expense in two taps, set budgets and recurring bills, and see spending by category, day and account — on Android, iPhone or the web.",
    subdesc:
      "Built with Expo and React Native (also shipped to the web as a PWA) on a Node.js, Express 5 and MongoDB API with JWT auth and rotating refresh tokens. A Groq-powered assistant answers questions about your own money, but every figure it states is computed by MongoDB aggregations first — replies with numbers the server didn't produce are rejected. Natural-text entry (“Petrol 1200”), receipt scanning and merchant memory keep logging fast, and 373 automated checks cover the stack.",
    highlights: [
      "Two-tap expense, income & transfer entry",
      "Budgets, recurring rules & spending alerts",
      "Insights by category, day & account",
      "AI assistant grounded on server-side numbers",
      "Natural-text entry & receipt scanning",
      "373 automated checks incl. data-isolation audit",
    ],
    tags: ["React Native", "Expo", "TypeScript", "Zustand", "TanStack Query", "Node.js", "Express 5", "MongoDB", "Groq"],
    href: "https://app.tushankar.online",
    texture: "/textures/project/paisa.mp4",
    logo: "/assets/projects/paisa/logo.png",
    logoStyle: {
      boxShadow: "0px 0px 60px 0px #2FB98A4D",
    },
    screens: paisaScreens,
  },
  {
    shortName: "Karobar Sathi",
    kind: "mobile",
    title: "Karobar Sathi — Billing, Khata & Stock App for Shops",
    category: "Mobile App · iOS & Android",
    status: "In Development",
    role: "Designed & built end to end — mobile app, API and admin console · 2026",
    desc: "A multi-business POS, inventory and profit-management app for independent Indian retailers — from kirana and hardware stores to pharmacies, restaurants and tea stalls. Owners bill at the counter, track udhaar in a khata ledger and always know their real profit.",
    subdesc:
      "Built with Expo and React Native (new architecture) on a Laravel 12 API. Stock moves on every sale and purchase using FIFO cost layers, sales queue offline and sync when the connection returns, invoices print to 58mm/80mm thermal or A4 PDF, and the whole app runs in 11 languages. “Ask Sathi”, an AI assistant, answers questions about the shop's own numbers within each user's permissions.",
    highlights: [
      "POS with cash, UPI, card & udhaar payments",
      "Khata ledgers for customers & suppliers",
      "FIFO-costed P&L and 12 business reports",
      "Offline sales queue with auto-sync",
      "11 languages · 22 business-type presets",
      "Staff roles with ~50 fine-grained permissions",
    ],
    tags: ["React Native", "Expo", "TypeScript", "Zustand", "TanStack Query", "Laravel 12", "MySQL", "Razorpay"],
    href: null,
    cta: "Coming soon to Play Store",
    comingSoonNote:
      "Karobar Sathi is in active development and testing ahead of its Play Store launch.",
    accent: "#4F46E5",
    logo: "/assets/projects/karobar-sathi/logo.png",
    logoStyle: {
      boxShadow: "0px 0px 60px 0px #4F46E54D",
    },
    screens: karobarScreens,
  },
  {
    shortName: "Al-Rasheed Academy",
    title: "Al-Rasheed Academy — School Management System",
    category: "Full Stack Web App",
    status: "Live",
    desc: "A comprehensive full-stack web application designed for Al-Rasheed Academy's complete school management. Features a public website with carousels and school information, role-based authentication for admins, staff, parents, and students, plus enrollment forms and student/parent surveys.",
    subdesc:
      "Built with modern web technologies, the system includes a calendar events module, photo gallery, contact forms, job and volunteer applications, and an administration dashboard. The comprehensive forms system handles health records, emergency contacts, picture authorizations, transfer records, and tuition contracts, providing complete school management in one integrated platform.",
    highlights: [
      "Role-based access for admins, staff, parents & students",
      "Online enrollment & survey forms",
      "Events calendar, gallery & applications",
      "Health, transfer & tuition record forms",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    href: "https://alrasheedacademy.org",
    texture: "/textures/project/alrasheed.mp4",
    logo: "/assets/projects/alrasheed/logo.png",
    logoStyle: {
      backgroundColor: "#FFFFFF",
      boxShadow: "0px 0px 60px 0px #14B8A64D",
    },
    screens: [
      { src: "/assets/projects/alrasheed/0.webp", caption: "Public website home" },
      { src: "/assets/projects/alrasheed/900.webp", caption: "About the academy & parent reviews" },
      { src: "/assets/projects/alrasheed/2700.webp", caption: "Core values, features & programs" },
      { src: "/assets/projects/alrasheed/3600.webp", caption: "Academics, admissions & news" },
    ],
  },
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Kyptronix LLP",
    companyUrl: "https://kyptronix.us/",
    period: "Sep 2025 — Present",
    location: "Kolkata · Full-time",
    points: [
      "Build React / Next.js frontends and React Native apps for international clients, from design hand-off to release.",
      "Design REST APIs with Node.js and Express and model the data in MongoDB.",
      "Built EU Jobs, an AI job-matching platform for the EU and the UK, with OpenAI match scoring and Stripe subscriptions.",
      "Ship payments, auth and admin tooling: Stripe checkout and webhooks, JWT sessions, role-based dashboards, TOTP MFA and audit logs.",
      "Deploy and run services on Linux VPS with nginx and PM2, with CI checks on every push.",
    ],
    note: "MVP of the Month, January 2026",
  },
  {
    role: "Development Intern",
    company: "Kyptronix LLP",
    companyUrl: "https://kyptronix.us/",
    period: "Jun 2025 — Aug 2025",
    location: "Kolkata",
    points: [
      "Shipped MERN-stack features and fixes on live client projects in an Agile team with daily stand-ups and code reviews.",
      "Converted the internship into a full-time role.",
    ],
  },
  {
    role: "B.Tech, Computer Science & Engineering",
    company: "University of Engineering & Management, Kolkata",
    period: "2022 — 2026",
    location: "CGPA 9.15",
    points: [
      "Coursework in data structures & algorithms, OOP with Java, DBMS, operating systems and system design.",
    ],
  },
];

export const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Tailwind CSS", "shadcn/ui"] },
  { title: "Mobile", items: ["React Native", "Expo", "Zustand", "TanStack Query", "Firebase", "PWA"] },
  { title: "Backend", items: ["Node.js", "Express", "Spring Boot", "Laravel", "REST APIs", "JWT & RBAC"] },
  { title: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL"] },
  { title: "AI & Payments", items: ["OpenAI API", "Groq", "Embeddings", "Stripe", "Razorpay", "PayPal"] },
  { title: "Cloud & DevOps", items: ["AWS (EC2, S3, CloudFront)", "Vercel", "Linux VPS", "nginx", "PM2", "Git & CI/CD"] },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall
      ? [4, -5, 0]
      : isMobile
      ? [5, -5, 0]
      : isTablet
      ? [5, -5, 0]
      : [9, -5.5, 0],
    reactLogoPosition: isSmall
      ? [3, 4, 0]
      : isMobile
      ? [5, 4, 0]
      : isTablet
      ? [5, 4, 0]
      : [12, 3, 0],
    ringPosition: isSmall
      ? [-5, 7, 0]
      : isMobile
      ? [-10, 10, 0]
      : isTablet
      ? [-12, 10, 0]
      : [-24, 10, 0],
    targetPosition: isSmall
      ? [-5, -10, -10]
      : isMobile
      ? [-9, -10, -10]
      : isTablet
      ? [-11, -7, -10]
      : [-13, -13, -10],
  };
};

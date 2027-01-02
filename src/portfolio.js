/* Arun Kumar Verma - Full Stack Developer Portfolio Configuration */

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen
const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 1600
};

// Summary And Greeting Section
const illustration = {
  animated: true
};

const greeting = {
  username: "Arun Kumar Verma",
  name: "Arun Kumar Verma",
  role: "Full Stack Developer",
  title: "Arun Kumar Verma",
  badge: "Available for Full Stack & Backend Projects",
  subTitle:
    "Full Stack Developer specializing in building scalable web applications, robust backend systems, REST APIs, database-driven applications, and production-ready solutions.",
  resumeLink: "/Arun_Kumar_Verma_Resume.pdf",
  resumeDriveBackup:
    "https://docs.google.com/document/d/1w6vn8AO222_DwfmGXMvJ7NJAmX7txl172ux-JQ9O-KQ/edit?tab=t.0",
  displayGreeting: true
};

// Social Media Links
const socialMediaLinks = {
  github: "https://github.com/arunv2003",
  linkedin: "https://www.linkedin.com/in/arun-kumar-verma-796435286/",
  facebook: "https://www.facebook.com/people/Arun-Verma/61578231356469/",
  instagram: "https://www.instagram.com/_suryavanshi_1007/",
  youtube: "https://www.youtube.com/@ArunBhaktiAmritDarshan",
  gmail: "arunv2074@gmail.com",
  phone: "+919648792390",
  location: "Okhla Phase 1 Delhi, India",
  display: true
};

// About Section
const aboutSection = {
  title: "About Me",
  description:
    "I am a passionate Full Stack Developer with strong expertise in modern JavaScript and TypeScript ecosystems, backend architecture, relational & NoSQL databases, RESTful APIs, and secure role-based systems. I take pride in engineering end-to-end applications—translating complex business requirements into high-performance web frontends and rock-solid, production-ready server infrastructures.",
  stats: [
    {
      id: "fullstack",
      title: "Full Stack Development",
      description: "MERN Stack, Next.js, and high-converting responsive interfaces.",
      icon: "fas fa-layer-group"
    },
    {
      id: "backend",
      title: "Backend Focused",
      description: "Node.js, Express.js, and NestJS microservices and API gateways.",
      icon: "fas fa-server"
    },
    {
      id: "api",
      title: "REST API & RBAC",
      description: "Secure JWT auth, OAuth, granular roles, and clean modular routes.",
      icon: "fas fa-shield-alt"
    },
    {
      id: "deployment",
      title: "Production Deployment",
      description: "Linux VPS, Nginx reverse proxy, PM2 process manager, and CI/CD.",
      icon: "fas fa-cloud-upload-alt"
    }
  ],
  display: true
};

// Categorized Skills Section
const skillsSection = {
  title: "Technical Skills & Technologies",
  subTitle:
    "A comprehensive toolset for architecting, building, and deploying modern full-stack web applications.",

  categories: [
    {
      name: "Frontend",
      icon: "fas fa-laptop-code",
      skills: [
        { name: "React.js", iconClass: "devicon-react-original colored" },
        { name: "Next.js", iconClass: "devicon-nextjs-plain" },
        { name: "JavaScript", iconClass: "devicon-javascript-plain colored" },
        { name: "TypeScript", iconClass: "devicon-typescript-plain colored" },
        { name: "Redux", iconClass: "devicon-redux-original colored" },
        { name: "Context API", iconClass: "devicon-react-original colored" },
        { name: "Tailwind CSS", iconClass: "devicon-tailwindcss-original colored" },
        { name: "Material UI", iconClass: "devicon-materialui-plain colored" },
        { name: "Ant Design", iconClass: "devicon-antdesign-plain colored" },
        { name: "Bootstrap", iconClass: "devicon-bootstrap-plain colored" }
      ]
    },
    {
      name: "Backend",
      icon: "fas fa-server",
      skills: [
        { name: "Node.js", iconClass: "devicon-nodejs-plain colored" },
        { name: "Express.js", iconClass: "devicon-express-original" },
        { name: "NestJS", iconClass: "devicon-nestjs-plain colored" },
        { name: "REST APIs", iconClass: "fas fa-network-wired" },
        { name: "Socket.IO", iconClass: "devicon-socketio-original" },
        { name: "JWT", iconClass: "fas fa-key" },
        { name: "OAuth", iconClass: "fas fa-shield-alt" },
        { name: "Authentication", iconClass: "fas fa-user-lock" },
        { name: "RBAC", iconClass: "fas fa-users-cog" }
      ]
    },
    {
      name: "Database",
      icon: "fas fa-database",
      skills: [
        { name: "MongoDB", iconClass: "devicon-mongodb-plain colored" },
        { name: "MySQL", iconClass: "devicon-mysql-plain colored" },
        { name: "PostgreSQL", iconClass: "devicon-postgresql-plain colored" },
        { name: "Sequelize", iconClass: "devicon-sequelize-plain colored" },
        { name: "Drizzle ORM", iconClass: "fas fa-database" },
        { name: "Redis", iconClass: "devicon-redis-plain colored" }
      ]
    },
    {
      name: "Tools & DevOps",
      icon: "fas fa-tools",
      skills: [
        { name: "Git", iconClass: "devicon-git-plain colored" },
        { name: "GitHub", iconClass: "devicon-github-original" },
        { name: "Docker", iconClass: "devicon-docker-plain colored" },
        { name: "CI/CD", iconClass: "fas fa-sync-alt" },
        { name: "Linux", iconClass: "devicon-linux-plain" },
        { name: "VPS", iconClass: "fas fa-server" },
        { name: "Nginx", iconClass: "devicon-nginx-original colored" },
        { name: "PM2", iconClass: "fas fa-cogs" },
        { name: "Vercel", iconClass: "devicon-vercel-original" },
        { name: "Cloud", iconClass: "fas fa-cloud" },
        { name: "Deployment", iconClass: "fas fa-rocket" },
        { name: "Terminal", iconClass: "devicon-bash-plain" },
        { name: "Postman", iconClass: "devicon-postman-plain colored" }
      ]
    },
    {
      name: "Integrations",
      icon: "fas fa-plug",
      skills: [
        { name: "Razorpay", iconClass: "fas fa-credit-card" },
        { name: "Shiprocket", iconClass: "fas fa-shipping-fast" },
        { name: "MSG91", iconClass: "fas fa-comment-dots" }
      ]
    }
  ],

  highlights: [
    "Backend Architecture & RESTful API Engineering",
    "Database Schema Modeling & Relational/NoSQL Optimization",
    "Authentication, Authorization & Role-Based Access Control (RBAC)",
    "Payment Gateway (Razorpay) & Logistics (Shiprocket) Integration",
    "Real-time Event-Driven Communication with Socket.IO",
    "Production Server Deployment via Linux VPS, Nginx & PM2",
    "Git/GitHub Collaborative Workflows & CI/CD Pipelines"
  ],

  softwareSkills: [
    { skillName: "Node.js", fontAwesomeClassname: "fab fa-node-js" },
    { skillName: "React.js", fontAwesomeClassname: "fab fa-react" },
    { skillName: "Next.js", fontAwesomeClassname: "fas fa-chevron-right" },
    { skillName: "Express.js", fontAwesomeClassname: "fas fa-server" },
    { skillName: "MongoDB", fontAwesomeClassname: "fas fa-database" },
    { skillName: "PostgreSQL", fontAwesomeClassname: "fas fa-database" },
    { skillName: "TypeScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "Docker", fontAwesomeClassname: "fab fa-docker" },
    { skillName: "Git", fontAwesomeClassname: "fab fa-git-alt" },
    { skillName: "Linux", fontAwesomeClassname: "fab fa-linux" }
  ],
  display: true
};

// Architecture Section: What I Build
const architectureSection = {
  title: "System Architecture & Engineering Flow",
  subtitle: "How I architect and deliver reliable end-to-end software solutions",
  steps: [
    {
      step: 1,
      title: "Frontend Applications",
      tech: "React.js • Next.js • Tailwind CSS • Redux",
      desc: "Interactive, accessible, mobile-first web applications with state synchronization and smooth user experiences."
    },
    {
      step: 2,
      title: "REST APIs & Gateways",
      tech: "Node.js • Express.js • NestJS • Postman",
      desc: "Clean modular controllers, request validation, rate limiting, and well-documented RESTful endpoints."
    },
    {
      step: 3,
      title: "Business Logic & Security",
      tech: "JWT • OAuth • RBAC • Middleware",
      desc: "Robust domain logic, fine-grained role-based permissions, data encryption, and secure session flows."
    },
    {
      step: 4,
      title: "Database Layer",
      tech: "MongoDB • PostgreSQL • Drizzle ORM • Redis",
      desc: "Optimized schema design, indexed queries, relational integrity, caching strategies, and data persistence."
    },
    {
      step: 5,
      title: "Third-party Integrations",
      tech: "Razorpay • Shiprocket • MSG91 • Cloudinary",
      desc: "Webhook verification, payment processing, logistics tracking, SMS gateways, and cloud asset management."
    },
    {
      step: 6,
      title: "Deployment & Production",
      tech: "Linux VPS • Nginx • PM2 • Docker • Vercel",
      desc: "SSL certificates, reverse proxy routing, automated restarts, log rotation, zero-downtime releases, and CI/CD."
    }
  ],
  display: true
};

// Featured Full Stack Projects
const bigProjects = {
  title: "Featured Projects",
  projects: [
    {
      projectName: "Arun Enterprises HRMS",
      icon: "👥",
      category: "Management System",
      isLive: true,
      projectDesc:
        "Enterprise Human Resource Management System (HRMS) with executive dashboard, employee directory, attendance & leave calendar, automated payroll & payslips, dynamic RBAC permissions, and workforce analytics.",
      images: [
        {
          url: "/images/projects/arun-enterprises-hrms/hrms_dashboard.jpg",
          caption: "Executive Workforce & Payroll Dashboard"
        },
        {
          url: "/images/projects/arun-enterprises-hrms/hrms_employees.png",
          caption: "Employee Management Directory"
        },
        {
          url: "/images/projects/arun-enterprises-hrms/hrms_attendance.jpg",
          caption: "Attendance Calendar & Check-In/Out Tracking"
        },
        {
          url: "/images/projects/arun-enterprises-hrms/hrms_payslip.jpg",
          caption: "Automated Payslip & Statutory Payroll"
        },
        {
          url: "/images/projects/arun-enterprises-hrms/hrms_rbac.jpg",
          caption: "Roles & Dynamic 225-Permission RBAC Matrix"
        },
        {
          url: "/images/projects/arun-enterprises-hrms/hrms_analytics.jpg",
          caption: "Workforce Reports & Analytics"
        },
        {
          url: "/images/projects/arun-enterprises-hrms/hrms_login.jpg",
          caption: "HRMS Portal Sign In"
        }
      ],
      techStack: [
        "Next.js",
        "Material UI",
        "Tailwind CSS",
        "RBAC"
      ],
      footerLink: [
        {
          name: "VISIT PROJECT",
          url: "https://arunenterprises.arunverma.online/",
          icon: "fas fa-external-link-alt"
        }
      ]
    },
    {
      projectName: "AS IT Solutions LMS (SaaS)",
      icon: "🏫",
      category: "SaaS",
      isLive: true,
      projectDesc:
        "Multi-tenant SaaS Learning Management System for schools & colleges with institute onboarding, subdomain routing, subscription plans, and role-based dashboards.",
      images: [
        {
          url: "/images/projects/lms-saas/lms_portal.jpg",
          caption: "AS IT Solutions LMS Portal & Login"
        },
        {
          url: "/images/projects/lms-saas/lms_onboarding.jpg",
          caption: "Multi-Tenant Institute Onboarding & Branding"
        },
        {
          url: "/images/projects/lms-saas/lms_plans.png",
          caption: "SaaS Subscription Plans & Quota Management"
        }
      ],
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "Multi-Tenant SaaS"
      ],
      footerLink: [
        {
          name: "VISIT PROJECT",
          url: "https://lmssaassoftwarefrontend.vercel.app/",
          icon: "fas fa-external-link-alt"
        }
      ]
    },
    {
      projectName: "Evara Life Sciences",
      icon: "💊",
      category: "Healthcare & Pharma",
      isLive: true,
      projectDesc:
        "Pharmaceutical distribution and medicine SKU catalog platform with product search, monthly reporting, and support portal.",
      images: [
        {
          url: "/images/projects/evara-life-sciences/evara_home.jpg",
          caption: "Evara Life Sciences Storefront & Top Offers"
        },
        {
          url: "/images/projects/evara-life-sciences/evara_products.jpg",
          caption: "Top Selling Medicine Catalog & Cart"
        },
        {
          url: "/images/projects/evara-life-sciences/evara_values.jpg",
          caption: "Our Core Values"
        },
        {
          url: "/images/projects/evara-life-sciences/evara_about.jpg",
          caption: "Leading Pharmaceutical Distribution"
        }
      ],
      techStack: [
        "React.js",
        "Material UI",
        "PHP",
        "REST APIs"
      ],
      footerLink: [
        {
          name: "VISIT PROJECT",
          url: "https://www.evaralifesciences.com/",
          icon: "fas fa-external-link-alt"
        }
      ]
    },
    {
      projectName: "LIT Connect",
      icon: "🎓",
      category: "Management System",
      isLive: true,
      projectDesc:
        "College ERP & institute management system for students, staff, attendance and exams.",
      images: [
        {
          url: "/images/projects/lit-connect/lit_login.jpg",
          caption: "LIT Connect Portal Login"
        },
        {
          url: "/images/projects/lit-connect/lit_students.jpg",
          caption: "Students Directory & Attendance Export"
        },
        {
          url: "/images/projects/lit-connect/lit_report_card.jpg",
          caption: "Automated Student Report Card"
        },
        {
          url: "/images/projects/lit-connect/lit_exam_results.jpg",
          caption: "Mid Term & Class Test Performance"
        }
      ],
      techStack: [
        "React.js",
        "PHP",
        "MySQL",
        "Tailwind CSS",
        "REST APIs"
      ],
      footerLink: [
        {
          name: "VISIT PROJECT",
          url: "https://lit-connect.vercel.app",
          icon: "fas fa-external-link-alt"
        }
      ]
    },
    {
      projectName: "Chacha Vatiza Hotel Management",
      icon: "🏨",
      category: "SaaS",
      isLive: true,
      projectDesc:
        "Multi-tenant hotel booking system with rooms, guest billing and live operations.",
      images: [
        {
          url: "/images/projects/chacha-vatiza/hotel_hero.png"
        },
        {
          url: "/images/projects/chacha-vatiza/hotel_dashboard.png"
        },
        {
          url: "/images/projects/chacha-vatiza/hotel_features.png"
        },
        {
          url: "/images/projects/chacha-vatiza/hotel_pricing.png"
        },
        {
          url: "/images/projects/chacha-vatiza/hotel_reviews.png"
        }
      ],
      techStack: [
        "Next.js",
        "Node.js",
        "MongoDB",
        "Tailwind CSS",
        "Razorpay"
      ],
      footerLink: [
        {
          name: "VISIT PROJECT",
          url: "https://hotels-management-system-frontend.vercel.app",
          icon: "fas fa-external-link-alt"
        }
      ]
    },
    {
      projectName: "Nutflix",
      icon: "🥜",
      category: "E-Commerce",
      isLive: true,
      projectDesc:
        "Online dry fruits store with product catalog, franchise onboarding and checkout.",
      images: [
        {
          url: "/images/projects/nutflix/nutclick_hero.png"
        },
        {
          url: "/images/projects/nutflix/nutclick_products.png"
        },
        {
          url: "/images/projects/nutflix/nutclick_about.png"
        },
        {
          url: "/images/projects/nutflix/nutclick_dashboard.png"
        }
      ],
      techStack: [
        "React.js",
        "Node.js",
        "MySQL",
        "Drizzle ORM",
        "Tailwind CSS"
      ],
      footerLink: [
        {
          name: "VISIT PROJECT",
          url: "https://www.nut-flix.in/",
          icon: "fas fa-external-link-alt"
        }
      ]
    },
    {
      projectName: "Green Garden Society",
      icon: "🌿",
      category: "Management System",
      isLive: true,
      projectDesc:
        "Society management system with members, billing, visitors and helpdesk.",
      images: [
        {
          url: "/images/projects/green-garden/greengarden_dashboard.png"
        },
        {
          url: "/images/projects/green-garden/greengarden_residents.png"
        },
        {
          url: "/images/projects/green-garden/greengarden_master.png"
        }
      ],
      techStack: [
        "Next.js",
        "Node.js",
        "MySQL",
        "Drizzle ORM",
        "Tailwind CSS"
      ],
      footerLink: [
        {
          name: "VISIT PROJECT",
          url: "https://green-garden.arunverma.online/",
          icon: "fas fa-external-link-alt"
        }
      ]
    },
    {
      projectName: "VinWorld Docket Management",
      icon: "📦",
      category: "Management System",
      isLive: true,
      projectDesc:
        "Logistics docket management system with OCR photo scanning, shipment tracking, and Excel/CSV export.",
      images: [
        {
          url: "/images/projects/vinworld-ocr/vinworld_dashboard.png",
          caption: "Docket Dashboard & Analytics"
        },
        {
          url: "/images/projects/vinworld-ocr/vinworld_table.jpg",
          caption: "Master Pickup & Delivery Data"
        },
        {
          url: "/images/projects/vinworld-ocr/vinworld_create_docket.png",
          caption: "Create Docket with OCR Photo Scan"
        },
        {
          url: "/images/projects/vinworld-ocr/vinworld_login.png",
          caption: "Employee Portal Login"
        }
      ],
      techStack: [
        "React.js",
        "Node.js",
        "OCR",
        "Tailwind CSS",
        "Vercel"
      ],
      footerLink: [
        {
          name: "VISIT PROJECT",
          url: "https://vinworld-ocr.vercel.app/login",
          icon: "fas fa-external-link-alt"
        }
      ]
    }
  ],
  display: true
};

// Work Experience Section (Accurate from Resume)
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Full Stack Developer",
      company: "Namami Infotech India Pvt. Ltd.",
      location: "Okhla Phase 1, New Delhi, India",
      date: "July 2026 – Present",
      desc: "Architecting and developing full-stack web applications, business platforms, and backend services supporting business discovery and customer engagement.",
      descBullets: [
        "Contributed to core production projects including 'Nut-flix.in' and 'Society Management System' using MERN stack and Next.js.",
        "Engineered scalable backend REST services to handle high-performance, multi-category business requirements.",
        "Collaborated closely with cross-functional teams to model database schemas, implement role-based access, and optimize application throughput."
      ]
    },
    {
      role: "Full Stack Developer",
      company: "Gahmar Admark Solutions Pvt. Ltd. (GASPL)",
      location: "Chinhat, Lucknow, Uttar Pradesh",
      date: "April 2025 – June 2026",
      desc: "Architecting and developing full-stack web applications, business platforms, and backend services supporting business discovery and customer engagement.",
      descBullets: [
        "Contributed to core production projects including 'Happening Bazar Ads', 'web.gamsgroup.in', and 'Vendor Listings Website' using MERN stack and Next.js.",
        "Engineered scalable backend REST services for the Happening App and Vendor App to handle multi-category business listings.",
        "Collaborated closely with cross-functional teams to model database schemas, implement role-based access, and optimize application throughput."
      ]
    },
    {
      role: "Mern Stack Developer",
      company: "Hanumant Technology Pvt Ltd",
      location: "Aliganj, Lucknow, Uttar Pradesh",
      date: "Oct 2024 – March 2025",
      desc: "Completed a 6-month intensive internship focusing on e-commerce catalog operations, digital content distribution, and customer outreach.",
      descBullets: [
        "Supported live product listings, pricing updates, inventory accuracy, and content synchronization across the e-commerce platform.",
        "Created, scheduled, and published promotional content for social media channels including Facebook and Instagram.",
        "Gained hands-on experience working directly with live client requirements, customer interactions, and business workflows."
      ]
    }
  ]
};

// Education Section
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Dr. A. P. J. Abdul Kalam Technical University, Lucknow",
      collegeName: "R.R. Institute of Modern Technology, Lucknow",
      subHeader: "Bachelor of Technology (Information Technology)",
      duration: "july 2021 – july 2025",
      desc: "Focused on computer science fundamentals, data structures, algorithms, database management, and modern full-stack web architectures.",
      descBullets: [
        "Strong practical proficiency in MERN stack (MongoDB, Express.js, React.js, Node.js) and Next.js.",
        "Hands-on coursework in Database Design (SQL & NoSQL), Object-Oriented Programming (OOP), and Operating Systems.",
        "Developed end-to-end full-stack projects applying industry best practices and clean code design."
      ]
    },
    {
      schoolName: "Maharshi Arvind Vidhya Mandir, Kushinagar",
      subHeader: "Intermediate (Mathematics)",
      duration: "April 2020 – March 2021",
      desc: "Completed Intermediate education with Mathematics, building a strong academic foundation in analytical problem-solving and logic.",
      descBullets: [
        "Studied Algebra, Calculus, Trigonometry, and Statistics.",
        "Developed structured analytical thinking and quantitative reasoning."
      ]
    },
    {
      schoolName: "Maharshi Arvind Vidhya Mandir, Kushinagar",
      subHeader: "High School (Science)",
      duration: "July 2018 – March 2019",
      desc: "Completed High School education with distinction in Science and Mathematics.",
      descBullets: [
        "Core subjects: Mathematics, Physics, Chemistry, and English.",
        "Built a strong base for computer science and higher engineering education."
      ]
    }
  ]
};

// Tech Stack Proficiency Bars
const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Backend Engineering & REST APIs",
      progressPercentage: "92%",
      description: "Node.js, Express.js, NestJS, REST APIs, JWT, RBAC, Socket.IO"
    },
    {
      Stack: "Database Architecture",
      progressPercentage: "88%",
      description: "MongoDB, MySQL, PostgreSQL, Drizzle ORM, Redis"
    },
    {
      Stack: "Frontend Development",
      progressPercentage: "85%",
      description: "React.js, Next.js, JavaScript (ES6+), TypeScript, Tailwind CSS, Redux"
    },
    {
      Stack: "Deployment & DevOps",
      progressPercentage: "80%",
      description: "Linux VPS, Nginx, PM2, Docker, CI/CD, Git, GitHub, Postman, Vercel"
    }
  ],
  displayCodersrank: false
};

// Open Source Configuration
const openSource = {
  showGithubProfile: "false",
  display: false
};

// Contact Info
const contactInfo = {
  title: "Let's Build Something Great",
  number: "+91 9648792390",
  email_address: "arunv2074@gmail.com",
  location: "Okhla Phase 1 Delhi, India",
  availability: "Open to Full-Time Roles & Freelance Opportunities"
};

// Achievements Section
const achievementSection = {
  title: emoji("Certifications & Achievements 🏆"),
  subtitle: "Continuous learning, recognized competencies, and practical benchmarks.",
  achievementsCards: [
    {
      title: "MERN Stack Web Development",
      subtitle:
        "Mastery in building end-to-end applications with MongoDB, Express, React, and Node.js.",
      footerLink: []
    },
    {
      title: "RESTful API & Database Architecture",
      subtitle:
        "Comprehensive knowledge in relational schema design, query optimization, and secure API gateways.",
      footerLink: []
    },
    {
      title: "Production Deployment on Linux VPS",
      subtitle:
        "Experience configuring Linux servers, Nginx reverse proxies, SSL certificates, and PM2 process orchestration.",
      footerLink: []
    }
  ],
  display: false
};

// Blog Section
const blogSection = {
  title: "Tech Articles & Insights",
  subtitle: "Sharing practical engineering experiences, backend tips, and architecture patterns.",
  displayMediumBlogs: "false",
  blogs: [
    {
      title: "Architecting Secure Authentication with JWT & RBAC in Node.js",
      description:
        "A practical guide to structuring role-based authorization middleware and token refreshment in production Express applications.",
      url: "https://github.com/arunv2003"
    },
    {
      title: "Deploying MERN Applications on a Linux VPS with Nginx and PM2",
      description:
        "Step-by-step walkthrough of configuring reverse proxy routing, environment isolation, and zero-downtime restarts.",
      url: "https://github.com/arunv2003"
    }
  ],
  display: false
};

const talkSection = {
  display: false
};

const podcastSection = {
  display: false
};

const twitterDetails = {
  display: false
};

const resumeSection = {
  title: "Resume",
  subtitle: "Download my detailed professional resume",
  display: true
};

const isHireable = true;

const otherProjects = {
  title: "Other Projects",
  display: true,
  projects: [
    {
      projectName: "Krishna Shop",
      icon: "🛒",
      projectDesc:
        "Interactive e-commerce store with category filtering, cart, and mobile checkout.",
      url: "https://krishna-shop-hs5z.vercel.app/"
    },
    {
      projectName: "Chauhan Medical Store",
      icon: "💊",
      projectDesc:
        "Business web platform for Chauhan Pharma & Chauhan Tenthouse.",
      url: "https://chauhan-medical-store.vercel.app/"
    },
    {
      projectName: "Vedanta Tech",
      icon: "🌐",
      projectDesc:
        "Distributed network infrastructure and technology services web platform.",
      url: "https://vedanta-tech.arunverma.online/"
    },
    {
      projectName: "Nikhil Offset",
      icon: "🏢",
      projectDesc:
        "Employee management system for staff records, operations, and daily tracking.",
      url: "https://nikhiloffset.vercel.app/"
    },
    {
      projectName: "Satya Collection",
      icon: "💼",
      projectDesc:
        "Digital workforce & field-collection portal with onboarding, attendance matrix, and task tracking.",
      url: "https://styacolletion-frontend.vercel.app/"
    },
    {
      projectName: "Vinbiotech",
      icon: "🏥",
      projectDesc:
        "Medical, healthcare, hygiene, and disposable products supplier platform for hospitals, clinics, and distributors.",
      url: "https://vinbiotech.vercel.app/"
    },
    {
      projectName: "Vin Biotech",
      icon: "🔬",
      projectDesc:
        "vinbiotech supplies reliable medical, hygiene, and disposable products to hospitals, clinics, distributors, and businesses.",
      url: "https://vinbiotech.vercel.app/"
    }
  ]
};

export {
  illustration,
  greeting,
  socialMediaLinks,
  aboutSection,
  splashScreen,
  skillsSection,
  architectureSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  otherProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};

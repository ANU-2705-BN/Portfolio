// Edit only this file to update your portfolio.
// Add status: "ongoing" to a project that is not finished yet.
// Leave demo or github as "" to hide that button.
const PROFILE = {
  name: "Anudarshni A",
  role: "Full-Stack (MERN) Developer",
  about: "Final-year B.Tech IT student (CGPA 8.4) who builds web applications with React, Node.js and SQL/NoSQL databases. Also interested in cyber security. Open to full-stack developer roles and internships.",
  email: "anudarshni1@gmail.com",
  linkedin: "https://linkedin.com/in/anu-darshni",
  github: "https://github.com/ANU-2705-BN",
  resume: "" // after adding resume.pdf to this folder, write "resume.pdf"
};

const PROJECTS = [
  { title: "FactoryFlow", tech: ["React", "Node.js", "Express", "PostgreSQL"],
    text: "Employee management for CNC/VMC manufacturing: attendance, leave, payroll, machines and production, with role-based access.",
    demo: "", github: "https://github.com/ANU-2705-BN/FactoryFlow" },
  { title: "ResuGen", tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    text: "Resume builder with creation, customization and PDF download.",
    demo: "", github: "https://github.com/ANU-2705-BN/ResuGen" },
  { title: "ReadHive", tech: ["React", "Node.js", "Express", "MySQL"],
    text: "Library management: books, students, borrowing, returns, renewals and transactions.",
    demo: "https://readhive.nscet.org/", github: "https://github.com/ANU-2705-BN/ReadHive" },
  { title: "Portfolio Website", tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    text: "My personal portfolio with projects, experience and a certificate viewer.",
    demo: "https://portfolio-anu-eight.vercel.app/", github: "https://github.com/ANU-2705-BN/Portfolio" },
  { title: "AI Student Support Agent", tech: ["Python", "FastAPI", "LangChain", "Ollama", "RAG"],
    text: "Agentic AI assistant with college Q&A, study plan and quiz generators, and per-student conversation memory.",
    demo: "", github: "https://github.com/ANU-2705-BN/Ai-Student-Agent-" },
  { title: "LifeMate", status: "ongoing", tech: ["Web App"],
    text: "Personal life management app for everyday tasks, expenses, reminders and family responsibilities.",
    demo: "", github: "https://github.com/ANU-2705-BN/lifemate" },
  { title: "SkyLoom", tech: ["TypeScript", "Weather API"],
    text: "Weather dashboard with city search, real-time conditions, 7-day forecast and AQI.",
    demo: "", github: "https://github.com/ANU-2705-BN/SkyLoom" },
  { title: "EventForce", tech: ["Salesforce", "Apex"],
    text: "Salesforce project built with Apex.",
    demo: "", github: "https://github.com/ANU-2705-BN/EventForce-Salesforce" },
  { title: "Streamlining Ticket Assignment", tech: ["JavaScript"],
    text: "Ticket assignment for efficient support operations.",
    demo: "", github: "https://github.com/ANU-2705-BN/Streamlining-Ticket-Assignment-for-Efficient-Support-Operations" },
  { title: "AI Healthcare Chatbot", tech: ["AI"],
    text: "Healthcare chatbot project.",
    demo: "", github: "https://github.com/ANU-2705-BN/AI-Healthcare-CHATBOT" },
  { title: "Data Science Internship Projects", tech: ["Python", "Machine Learning"],
    text: "Data analysis, model building and prediction work from the CodSoft internship.",
    demo: "", github: "https://github.com/ANU-2705-BN/CODSOFT" },
  { title: "Fixed Deposit Calculator", tech: ["TypeScript"],
    text: "Calculator for fixed deposit returns.",
    demo: "", github: "https://github.com/ANU-2705-BN/Fixed-deposite-calculator" },
  { title: "Contact Manager", tech: ["Java"],
    text: "Console app to add, view, edit and delete contacts.",
    demo: "", github: "https://github.com/ANU-2705-BN/Contact-Manager" },
  { title: "Temperature Converter", tech: ["Java"],
    text: "Console app converting between Celsius, Fahrenheit and Kelvin.",
    demo: "", github: "https://github.com/ANU-2705-BN/basic-temperature-converter" },
  { title: "Number Guessing Game", tech: ["Java"],
    text: "Console game that gives feedback on each guess.",
    demo: "", github: "https://github.com/ANU-2705-BN/GuessingGame" }
];

const SKILLS = {
  "Languages": ["Java", "JavaScript", "Python"],
  "Frontend": ["HTML", "CSS", "React.js", "Bootstrap", "Tailwind CSS"],
  "Backend": ["Node.js", "Express.js", "REST APIs"],
  "Databases": ["MySQL", "MongoDB", "PostgreSQL"],
  "Tools": ["Git", "GitHub", "VS Code", "Vercel", "Docker", "Jira", "Firebase Studio"],
  "Soft Skills": ["Problem Solving", "Logical Thinking", "Debugging", "Team Collaboration", "Self Learning"]
};

const INTERNSHIPS = [
  { role: "System Designer", company: "iSPIN, NS Spark, NSCET (Library Management Portal)", period: "Jan – Oct 2026" },
  { role: "Full Stack Development Intern", company: "Skylena Info Technology Pvt. Ltd, Coimbatore", period: "Jun – Jul 2026" },
  { role: "Data Science Intern", company: "CodeSoft & Cognifyz (Virtual)", period: "Dec 2025 – Jan 2026" },
  { role: "Web Development Intern", company: "NxDeep Connectz, Madurai", period: "Jun – Jul 2025" }
];

const CERTIFICATES = [
  "Back-End App Development with Node.js and Express, IBM Developer Skills Network & TNSDC (Nov 2025)",
  "AI Unlocked: From Basics to Daily Productivity, IEEE (Mar 2026)",
  "Diploma in Python Programming, 83% (2023)"
];

// Certificates shown by the "View certificates" button, in this order.
const CERTIFICATE_FILES = [
  {
    "title": "Full Stack (MERN) Internship, Skylena Info Technology (2026)",
    "image": "certs/cert01.jpg"
  },
  {
    "title": "System Designer, iSPIN, NSCET (2026)",
    "image": "certs/cert02.jpg"
  },
  {
    "title": "Web Development Internship, NxDeep Connectz (2025)",
    "image": "certs/cert03.jpg"
  },
  {
    "title": "Node JS REST API, IBM, Naan Mudhalvan (2025)",
    "image": "certs/cert04.jpg"
  },
  {
    "title": "ServiceNow Administrator, SmartBridge, Naan Mudhalvan (2026)",
    "image": "certs/cert05.jpg"
  },
  {
    "title": "EBPL, HCL, Naan Mudhalvan (2025)",
    "image": "certs/cert06.jpg"
  },
  {
    "title": "English Language Skills for Employability, Cambridge, Naan Mudhalvan (2025)",
    "image": "certs/cert07.jpg"
  },
  {
    "title": "Employability Skill Training, Mahindra Pride Classroom (2026)",
    "image": "certs/cert08.jpg"
  },
  {
    "title": "AI Unlocked: From Basics to Daily Productivity, IEEE webinar (2026)",
    "image": "certs/cert09.jpg"
  },
  {
    "title": "PenmAI 2025 AI Workshop for Women",
    "image": "certs/cert10.jpg"
  },
  {
    "title": "Hack Catalyst 2K25, Thiagarajar College",
    "image": "certs/cert11.jpg"
  },
  {
    "title": "NSCET NextGen Innovation Hub",
    "image": "certs/cert12.jpg"
  },
  {
    "title": "Diploma in Python Programming (2023)",
    "image": "certs/cert13.jpg"
  }
];

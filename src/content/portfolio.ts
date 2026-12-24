export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (path: string) => base + path;
export const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
export const profile: {
  name: string;
  title: string;
  intro: string;
  location: string;
  school: string;
  university: string;
  availability?: string;
  resume?: string;
  email?: string;
  tryhackme?: string;
} = {
  name: "Hamza Lekssays",
  title: "Cybersecurity Engineering Student",
  intro:
    "Focused on offensive security, web application security, and building security tools. Exploring how systems work, how they break, and how to make them more secure.",
  location: "Marrakech, Morocco",
  school: "Faculty of Sciences and Techniques, Marrakech",
  university: "Cadi Ayyad University",
  availability:
    "I’m looking for a six-month PFE internship in offensive security, penetration testing or application security. February 2027 would be my ideal start.",
};
export const links = {
  GitHub: "https://github.com/lekssayshamza",
  LinkedIn: "https://linkedin.com/in/hamzalekssays/",
  "TryHackMe writeups": "https://github.com/lekssayshamza/tryhackme-writeups",
};
export const contactLinks: Record<string, string> = {
  ...links,
  ...(profile.email ? { Email: "mailto:" + profile.email } : {}),
  ...(profile.tryhackme ? { TryHackMe: profile.tryhackme } : {}),
};
export const destinations = [
  "Home",
  "About",
  "Projects",
  "Experience",
  "Skills",
  "Achievements",
  "Writeups",
  "Contact",
];
export const route = (name: string) =>
  name === "Home" ? "/" : "/" + name.toLowerCase() + "/";
export interface Project {
  name: string;
  category: string;
  description: string;
  tech: string[];
  repo?: string;
  live?: string;
  status?: string;
  note?: string;
  featured: boolean;
  art: string;
  screenshot?: string;
}
export const projects: Project[] = [
  {
    name: "APIMAP",
    category: "Security Engineering",
    description:
      "A security assessment platform focused on structured assessment planning, authorization, scope integrity, and controlled execution.",
    tech: ["Python", "PostgreSQL", "Security Automation"],
    repo: links.GitHub + "/apimap",
    status: "In development",
    featured: true,
    art: "apimap",
  },
  {
    name: "SecForge",
    category: "Cybersecurity Platform",
    description:
      "A cybersecurity training platform designed to provide practical security challenges, structured learning experiences, and isolated laboratory environments.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "AWS", "Terraform"],
    live: links.GitHub + "/SecForge",
    status: "Under active development",
    featured: true,
    art: "secforge",
  },
  {
    name: "PCraft",
    category: "DevSecOps",
    description:
      "An AI-augmented DevSecOps pipeline for Spring Boot applications, integrating automated security checks and cloud-based software delivery workflows.",
    tech: ["Spring Boot", "GitLab CI/CD", "Docker", "AWS", "Semgrep"],
    repo: "https://gitlab.com/mouados-group/pcraft",
    note: "Collaborative university engineering project. My contribution covered cloud infrastructure, GitLab Runner configuration, and application delivery automation.",
    status: "In development",
    featured: true,
    art: "pcraft",
  },
  {
    name: "PySentinel",
    category: "Security Tooling",
    description:
      "A Python-based network reconnaissance and web security assessment tool combining basic network scanning and HTTP security checks.",
    tech: ["Python", "HTTP", "TCP/IP"],
    repo: links.GitHub + "/PySentinel",
    featured: false,
    art: "pysentinel",
  },
];
export const skills: Record<string, string[]> = {
  "Offensive Security": [
    "Burp Suite",
    "Nmap",
    "Reconnaissance",
    "Enumeration",
    "Vulnerability assessment",
    "Penetration testing methodologies",
  ],
  "Web Application Security": [
    "HTTP and HTTPS",
    "OWASP-related vulnerabilities",
    "SQL injection",
    "Cross-site scripting",
    "Authentication and authorization testing",
    "Security header analysis",
  ],
  "Security Development": [
    "Python",
    "Bash",
    "FastAPI",
    "SQL",
    "PostgreSQL",
    "Git",
  ],
  "Cloud and DevSecOps": [
    "AWS",
    "EC2",
    "Docker",
    "Docker Compose",
    "Terraform",
    "GitLab CI/CD",
    "Semgrep",
  ],
  "AI Security": [
    "LLM security",
    "Prompt injection",
    "AI agent security",
    "Tool-use security",
    "Authorization boundaries",
  ],
  "Systems and Networking": [
    "Linux",
    "TCP/IP",
    "Wireshark",
    "VPNs",
    "Virtualization",
    "Network segmentation",
  ],
};
export const interests = [
  ["Offensive Security", "Penetration testing and vulnerability research."],
  [
    "Web Application Security",
    "Testing how web applications handle trust and access.",
  ],
  [
    "Security Tool Development",
    "Building practical tools for repeatable assessments.",
  ],
  ["AI Security", "Exploring LLMs, tool use and authorization boundaries."],
  [
    "DevSecOps and Cloud Security",
    "Integrating security checks into software delivery.",
  ],
];
export const education = [
  ["2024–2027", "Engineering Degree in IT Security", "Currently pursuing"],
  [
    "2022–2024",
    "DEUST MIPC",
    "Mathematics, Computer Science, Physics and Chemistry",
  ],
  ["2021–2022", "Baccalaureate", "Physics and Chemistry"],
];
export const languages = ["Arabic · Native", "English · B2", "French · B1"];
export const experience = {
  company: "OVIVIA",
  role: "Cybersecurity Intern",
  period: "June 22, 2026 – August 22, 2026",
  description:
    "Contributed to the development of an automotive OT/ICS cybersecurity training environment, focusing on OpenPLC laboratory development and Modbus TCP communications.",
  activities: [
    "Worked with OpenPLC-based laboratory environments.",
    "Explored industrial control system security.",
    "Worked with Modbus TCP communications.",
    "Participated in virtualized cybersecurity laboratory activities.",
  ],
  tech: ["OpenPLC", "Modbus TCP", "Proxmox VE", "pfSense"],
};
export const achievements = {
  rank: "Top 3%",
  rooms: "84+",
  labs: "118+",
  path: "Pre Security",
};
export const courses: {
  name: string;
  issuer: string;
  verification?: string;
  image?: string;
}[] = [
  { name: "Ethical Hacker", issuer: "Cisco" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco" },
  { name: "Linux 100 Fundamentals", issuer: "TCM Security" },
  { name: "Pre Security", issuer: "TryHackMe" },
];

export interface SkillCategory {
  id: string
  title: string
  icon: string
  accent: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    icon: "shield",
    accent: "from-emerald-400/20 to-teal-500/10",
    skills: [
      "Penetration Testing",
      "Vulnerability Assessment",
      "Web Security",
      "Bug Bounty",
      "Offensive Security",
      "Security Fundamentals",
    ],
  },
  {
    id: "networking",
    title: "Networking",
    icon: "network",
    accent: "from-cyan-400/20 to-sky-500/10",
    skills: [
      "TCP/IP",
      "OSI Model",
      "DNS",
      "HTTP/HTTPS",
      "UDP",
      "ICMP",
      "Network Reconnaissance",
      "Packet Analysis",
    ],
  },
  {
    id: "ot-ics",
    title: "OT / ICS Security",
    icon: "industrial",
    accent: "from-teal-400/20 to-emerald-600/10",
    skills: [
      "PLCs",
      "Modbus TCP",
      "OpenPLC",
      "SCADA",
      "Industrial Networks",
      "Purdue Model",
      "OT Cyber Ranges",
    ],
  },
  {
    id: "systems",
    title: "Systems & Tools",
    icon: "terminal",
    accent: "from-emerald-400/15 to-cyan-500/10",
    skills: [
      "Linux",
      "Kali Linux",
      "Nmap",
      "Wireshark",
      "Metasploit",
      "Burp Suite",
      "Git",
      "Docker",
      "Podman",
      "Proxmox",
    ],
  },
  {
    id: "web-tools",
    title: "Web Security Tools",
    icon: "bug",
    accent: "from-cyan-400/15 to-teal-500/10",
    skills: [
      "SQLMap",
      "FFUF",
      "Gobuster",
      "Hydra",
      "John the Ripper",
      "Hashcat",
    ],
  },
  {
    id: "programming",
    title: "Programming & Web Development",
    icon: "code",
    accent: "from-sky-400/20 to-cyan-600/10",
    skills: [
      "Python",
      "C",
      "Java",
      "PHP",
      "SQL",
      "HTML",
      "CSS",
      "JavaScript",
      "Laravel",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    icon: "cloud",
    accent: "from-teal-400/20 to-sky-500/10",
    skills: [
      "AWS",
      "Cloud Fundamentals",
      "Virtualization",
      "Infrastructure Concepts",
      "Terraform",
      "pfSense",
    ],
  },
]
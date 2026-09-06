export type CertificationStatus = "Learning" | "In Progress" | "Completed"

export interface Certification {
  id: string
  name: string
  issuer: string
  status: CertificationStatus
  description: string
  startYear: string
  endYear?: string
}

export interface CertificationsData {
  title: string
  intro: string
  items: Certification[]
}

export const certifications: CertificationsData = {
  title: "Certifications & Learning",
  intro:
    "A mix of finished courses, hands-on platforms, and the learning paths I'm still working through. I only mark something completed once it really is.",
  items: [
    {
      id: "ethical-hacker",
      name: "Ethical Hacker",
      issuer: "Cisco Networking Academy",
      status: "Completed",
      description:
        "Foundations of ethical hacking, offensive techniques, and security defenses.",
      startYear: "2025",
      endYear: "2026",
    },
    {
      id: "intro-cybersecurity",
      name: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      status: "Completed",
      description:
        "Core cybersecurity concepts covering threats, vulnerabilities, and defense basics.",
      startYear: "2025",
      endYear: "2026",
    },
    {
      id: "pre-security",
      name: "Pre Security",
      issuer: "TryHackMe",
      status: "Completed",
      description:
        "Introductory path covering networking fundamentals, web basics, and security foundations.",
      startYear: "2025",
      endYear: "2026",
    },
    {
      id: "web-security-academy",
      name: "Web Security Academy",
      issuer: "PortSwigger",
      status: "Completed",
      description:
        "110+ hands-on web security labs across injection, access control, authentication, and more.",
      startYear: "2025",
      endYear: "2026",
    },
    {
      id: "tryhackme-top5",
      name: "TryHackMe: Top 5%",
      issuer: "TryHackMe",
      status: "Completed",
      description: "84+ rooms completed and 20+ write-ups on TryHackMe.",
      startYear: "2025",
      endYear: "2026",
    },
    {
      id: "ctf-challenges",
      name: "Practical Challenges",
      issuer: "TryHackMe / picoCTF",
      status: "Completed",
      description:
        "Capture-the-flag and practical challenges solved across multiple platforms.",
      startYear: "2025",
      endYear: "2026",
    },
    {
      id: "aws-cloud-fundamentals",
      name: "AWS Cloud Fundamentals",
      issuer: "AWS Skill Builder",
      status: "In Progress",
      description:
        "Foundational understanding of AWS core services, cloud concepts, security, and infrastructure.",
      startYear: "2025",
    },
    {
      id: "ccna",
      name: "CCNA",
      issuer: "Cisco Networking Academy",
      status: "Learning",
      description:
        "Routing, switching, and network fundamentals to build a solid networking foundation for security.",
      startYear: "2025",
    },
    {
      id: "comptia-security-plus",
      name: "CompTIA Security+",
      issuer: "CompTIA",
      status: "Learning",
      description:
        "Broad security baseline covering threats, vulnerabilities, architecture, and operations.",
      startYear: "2025",
    },
    {
      id: "comptia-network-plus",
      name: "CompTIA Network+",
      issuer: "CompTIA",
      status: "Learning",
      description:
        "Networking concepts, infrastructure, operations, and troubleshooting fundamentals.",
      startYear: "2025",
    },
  ],
}
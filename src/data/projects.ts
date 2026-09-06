export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  buttonLabel: string
  href: string
  highlights: string[]
  statusTag?: string
}

export const projects: Project[] = [
  {
    id: "ot-ics-cyber-range",
    title: "OT/ICS Cyber Range",
    description:
      "Design and implementation of a practical cybersecurity training environment focused on OT/ICS and automotive security.",
    technologies: [
      "Proxmox VE",
      "GNS3",
      "OpenPLC",
      "SCADA",
      "Modbus TCP",
      "pfSense",
      "Suricata",
      "Zeek",
      "Wazuh",
      "Docker",
    ],
    buttonLabel: "View Project",
    href: "#contact",
    statusTag: "Engineering Project",
    highlights: [
      "Virtualized lab architecture on Proxmox VE",
      "Simulated OT network spanning the Purdue Model",
      "OpenPLC-based PLC layer with Modbus TCP traffic",
      "Security monitoring with Suricata, Zeek and Wazuh",
    ],
  },
  {
    id: "openplc-modbus-lab",
    title: "OpenPLC / Modbus Security Lab",
    description:
      "Hands-on laboratory environment for exploring PLC communication, Modbus TCP, industrial protocols, and offensive security techniques.",
    technologies: ["OpenPLC", "Modbus TCP", "Nmap", "Metasploit", "Linux"],
    buttonLabel: "View Project",
    href: "#contact",
    highlights: [
      "Deployed OpenPLC as the target PLC runtime",
      "Captured and analyzed Modbus TCP traffic with Wireshark",
      "Enumeration and exploitation of industrial services",
    ],
  },
  {
    id: "cybersecurity-labs-ctfs",
    title: "Cybersecurity Labs & CTFs",
    description:
      "Hands-on practice through vulnerable machines, CTF challenges, penetration-testing labs, and cybersecurity learning platforms.",
    technologies: ["Kali Linux", "Nmap", "Burp Suite", "Metasploit", "Linux"],
    buttonLabel: "View Labs",
    href: "#writeups",
    highlights: [
      "Systematic methodology for reconnaissance and enumeration",
      "Web attack surface analysis with Burp Suite",
      "Regular practice on TryHackMe and vulnerable machines",
    ],
  },
  {
    id: "python-port-scanner",
    title: "Python Network Port Scanner",
    description:
      "A Python-based port scanner that identifies open TCP ports and analyzes network services, built to strengthen practical understanding of network reconnaissance.",
    technologies: ["Python", "TCP/IP", "Sockets", "Git"],
    buttonLabel: "View Project",
    href: "#contact",
    statusTag: "Python / Networking",
    highlights: [
      "Scans target hosts for open TCP ports",
      "Performs basic service identification",
      "Reinforces socket programming and reconnaissance fundamentals",
    ],
  },
  {
    id: "laravel-event-calendar",
    title: "Laravel Event Calendar Web App",
    description:
      "A web application for event management built with the Laravel framework following the MVC architecture, with full event CRUD operations and user authentication.",
    technologies: ["PHP", "Laravel", "SQL", "JavaScript", "HTML/CSS"],
    buttonLabel: "View Project",
    href: "#contact",
    highlights: [
      "Event creation, updating, and deletion",
      "User authentication and session handling",
      "Database-backed models following MVC patterns",
    ],
  },
]
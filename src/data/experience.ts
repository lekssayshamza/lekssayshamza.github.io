export interface ExperienceItem {
  id: string
  role: string
  organization: string
  type: string
  period: string
  description: string
  highlights: string[]
}

export const experiences: ExperienceItem[] = [
  {
    id: "ot-ics-internship",
    role: "Cybersecurity / OT-ICS Engineering Internship",
    organization: "Academic Engineering Project, FST Marrakech",
    type: "Internship",
    period: "Completed · 2026",
    description:
      "Researched and implemented open-source technologies to build a practical OT/ICS cybersecurity cyber range, with a focus on the PLC layer and industrial communication protocols.",
    highlights: [
      "Researching open-source PLC solutions",
      "Designing virtualized lab architectures",
      "Deploying OpenPLC and working with Modbus TCP",
      "Testing industrial network security",
      "Building virtualized industrial environments with Proxmox VE and pfSense",
      "Conducting practical security testing of PLC and Modbus/TCP environments",
      "Building practical cybersecurity scenarios",
    ],
  },
]
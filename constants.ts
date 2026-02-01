
import { ProfileData } from './types';

export const TIMMY_DATA: ProfileData = {
  name: "Timmy E. Tolledo",
  email: "timmy.tolledo2@gmail.com",
  phone: "09498151470",
  address: "16A Saint John Street, Corazon de Jesus, San Juan City, 1502",
  objective: "To be able to work in a competitive workplace where I can hone my skills and learn new things that will help me gain experience in exchange for a competitive paycheck to support my family and dreams.",
  skills: [
    { name: "MS Office Suite", category: "Tools" },
    { name: "Google Workspace", category: "Tools" },
    { name: "Canva Design", category: "Tools" },
    { name: "Java", category: "Technical" },
    { name: "PHP", category: "Technical" },
    { name: "VB.NET", category: "Technical" },
    { name: "Visual Studio", category: "Tools" },
    { name: "Windows OS Mgmt", category: "Technical" },
    { name: "IT Support & Helpdesk", category: "Technical" },
    { name: "Hardware Troubleshooting", category: "Technical" },
    { name: "Reliable Team Player", category: "Soft" },
    { name: "Communication Skills", category: "Soft" }
  ],
  experiences: [
    {
      role: "IT Support Intern (OJT)",
      company: "City Government of San Juan",
      period: "Nov 2025 - Dec 2025",
      description: [
        "Provided basic IT support to office staff, including computer installation and resetting.",
        "Installed and fixed printers, managing driver setup and simple troubleshooting.",
        "Resolved common hardware and software issues to ensure smooth office operations.",
        "Assisted with file organization and basic computer maintenance tasks."
      ]
    },
    {
      role: "PESO Contact Tracer",
      company: "San Juan Local Government",
      period: "May 2021 - Feb 2022",
      description: [
        "Identified and informed people exposed to confirmed cases.",
        "Provided health guidance and recorded data to local health authorities.",
        "Contributed to preventing the spread of infectious disease."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "Quezon City University",
      period: "2019 - 2025",
      status: "Undergraduate"
    },
    {
      degree: "Senior High School",
      school: "San Juan National High School",
      period: "2016 - 2018",
      status: "Secondary"
    }
  ]
};

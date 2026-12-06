import velocityImg from '../assets/velocity.webp';
import weatherImg from '../assets/weather.webp';
import resumeImg from '../assets/resume-builder.webp';
import radarImg from '../assets/career-radar.webp';
import latrImg from '../assets/latr.webp';
import homeImg from '../assets/home.webp';

export const PROFILE = {
  hero: {
    summary: "Your neighbourhood Software Engineer and Release Train Engineer for development, delivery and management."
  },
  about: {
    summary: "With nearly 4 years in cloud infrastructure, DevOps and CI/CD automation, I design and run Kubernetes platforms on GCP, Azure, and AWS, with a focus on lower cloud cost and fast, repeatable deployments. At NCR Atleos, I own the AMPS product as Release Train Engineer (RTE) for 5 teams (21 team members), representing it at the management level, aligning release cycles, and mitigating risks. I am a Certified Scrum Master, and I build AI agents that automate SDLC tasks and Jira workflows.",
    experience: [
      {
        company: "NCR Atleos Corporation",
        position: "Software Engineer & Release Train Engineer",
        period: "Feb 2025 - Present",
        responsibilities: [
          "Release Train Engineer (RTE) for AMPS, running release planning and delivery across 5 teams (21 team members).",
          "Certified Scrum Master, facilitating ceremonies and clearing blockers across those teams.",
          "Write and implement CI/CD pipelines with Azure DevOps and Jenkins, and migrate Jenkins pipelines to GitHub Workflows.",
          "Provision and scale Azure infrastructure (AKS, VMs) using Helm, Ansible, and Jenkins.",
          "Built AI agents that automate SDLC tasks and Jira workflows for the engineering teams."
        ]
      },
      {
        company: "Monocept Consulting Pvt. Ltd.",
        position: "Software Engineer",
        period: "May 2023 - Feb 2025",
        responsibilities: [
          "Cut GCP infrastructure costs by 34.56% through precision instance rightsizing and auto-scaling scripts.",
          "Designed automated database maintenance and failover strategies using Terraform and Ansible, reducing incidents by 24%.",
          "Provisioned reproducible staging and production GCP environments for the Authentic Switch application using Terraform."
        ]
      },
      {
        company: "Monocept Consulting Pvt. Ltd.",
        position: "Trainee Software Engineer",
        period: "Jan 2023 - Apr 2023",
        responsibilities: [
          "Automated Jenkins pipelines for the Domino's App (Jubilant Foods) to cut cycle times and manual effort.",
          "Provisioned dynamic staging environments using AWS core services and managed Linux virtual environments."
        ]
      }
    ],
    education: [
      {
        degree: "Master of Computer Applications (MCA)",
        institution: "National Institute of Technology (NIT), Bhopal — 2023"
      },
      {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Prestige Institute of Management and Research, Indore — 2020"
      }
    ],
    certifications: [
      {
        name: "Certified Scrum Master (CSM)"
      }
    ],
    skills: [
      {
        category: "Cloud Providers",
        items: ["GCP", "AWS", "Azure"]
      },
      {
        category: "Infrastructure & Containerization",
        items: ["Terraform", "Ansible", "Docker", "Kubernetes (GKE, AKS)", "Helm"]
      },
      {
        category: "CI/CD & Automation",
        items: ["Jenkins", "GitHub Actions", "Argo CD", "Azure DevOps", "Maven"]
      },
      {
        category: "Scripting & Languages",
        items: ["Java", "Python", "Groovy", "Bash", "Linux Shell", "SQL"]
      },
      {
        category: "Observability",
        items: ["Prometheus", "Grafana"]
      },
      {
        category: "Collaboration & Tools",
        items: ["Git", "JIRA"]
      },
      {
        category: "Concepts",
        items: ["System Design", "Agile/Scrum", "Release Train Management", "AI agents for SDLC automation"]
      }
    ]
  },
  projects: [
    {
      title: "Career Radar",
      description: "A live job-search dashboard that streams listings from company career sites and remote job boards as they arrive. Filter by role, location and date, and save jobs in the browser.",
      link: "https://career-radar-smoky.vercel.app/",
      repo: "https://github.com/someshdayama/career-radar",
      techStack: ["Next.js", "TypeScript", "Server-Sent Events", "Puppeteer", "Tailwind CSS"],
      image: radarImg
    },
    {
      title: "Velocity",
      description: "A one-screen, one-button internet speed test that runs in the browser. It measures download, upload, ping, jitter and loaded ping. Installable PWA; no account, no ads, no tracking.",
      link: "https://velocity-speedtest.netlify.app/",
      repo: "https://github.com/someshdayama/speedtest",
      techStack: ["React", "Vite", "Web Workers", "PWA"],
      image: velocityImg
    },
    {
      title: "Promptly",
      description: "Turn notes, an old resume or a LinkedIn PDF into a clean, ATS-friendly resume you can edit line by line and download as a real PDF. Nothing is stored on a server.",
      link: "https://resumebuilder-promptly.vercel.app/",
      repo: "https://github.com/someshdayama/promptly",
      techStack: ["Next.js", "TypeScript", "Gemini", "react-pdf"],
      image: resumeImg
    },
    {
      title: "Ambient Weather",
      description: "A dark, installable weather app with live conditions, a 24-hour chart, a 7-day forecast, air quality, a rain nowcast and a live rain-radar map. No API keys, no backend.",
      link: "https://ambientweather.netlify.app/",
      repo: "https://github.com/someshdayama/ambient-weather",
      techStack: ["React", "Vite", "Open-Meteo", "Leaflet", "PWA"],
      image: weatherImg
    },
    {
      title: "Latr",
      description: "Timer-locked letters for iPhone. Write a message, choose friends or Future me, and set when — and optionally where — it may open. Recipients see a live countdown in the app and on a home-screen widget.",
      techStack: ["SwiftUI", "WidgetKit", "Firebase", "iOS"],
      image: latrImg
    },
    {
      title: "Home",
      description: "A clean, ad-free Android TV home screen. Your photos fill the screen; a banner row along the bottom holds the apps you actually use. No ads, no recommendations.",
      techStack: ["Java", "Android Views", "Android TV"],
      image: homeImg
    }
  ],
  contact: {
    email: "someshdayama2@gmail.com",
    phone: "+917049614849",
    socials: [
      { name: "LinkedIn", url: "https://www.linkedin.com/in/somesh-dayama/" },
      { name: "GitHub", url: "https://github.com/someshdayama" }
    ]
  }
};

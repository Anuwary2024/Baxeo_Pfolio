export const fallbackProfile = {
  profile: {
    full_name: "BAKARI O. SEIPH",
    professional_title: "Data Science Student & AI Developer",
    location: "Dar es Salaam, Tanzania",
    email: "mpilikenebakari31@gmail.com",
    phone: "0686295025",
    phone_whatsapp: "255686295025",
    profile_image: "/profile-photo.png",
    cv_url: "/cv-bakari-o-seiph.html",
    instagram: "https://instagram.com/yourusername",
    facebook: "https://facebook.com/yourusername",
    bio: "Passionate Data Science student focused on Artificial Intelligence, Machine Learning, Cloud Computing, and Full-Stack Development.",
  },
  skills: [
    { name: "Python", level: 90 },
    { name: "Machine Learning", level: 85 },
    { name: "Artificial Intelligence", level: 82 },
    { name: "Data Science", level: 88 },
    { name: "React", level: 80 },
    { name: "JavaScript", level: 78 },
    { name: "Flask", level: 75 },
    { name: "SQL", level: 72 },
    { name: "Cloud Computing", level: 70 },
    { name: "HTML", level: 85 },
    { name: "CSS", level: 82 },
    { name: "GitHub", level: 88 },
  ],
};

export const fallbackProjects = {
  projects: [
    {
      id: 1,
      name: "CV Matching System",
      description:
        "Employability cluster analysis for the Tanzania labour market using machine learning and NLP.",
      how_it_works:
        "Upload or generate CVs → ML clusters by employability → dashboard with results, reports, and career guidance.",
      image: "/projects/cv-clustering.png",
      github: "https://github.com/yourusername/cv-clustering-system",
      demo: "https://your-demo-link.com",
      tags: ["Python", "ML", "NLP"],
    },
    {
      id: 2,
      name: "Event Ticketing System",
      description: "Full-stack web application for online event ticket management.",
      how_it_works:
        "Create events → sell tickets online → QR check-in at the venue.",
      image: "/projects/event-ticketing.jpg",
      github: "https://github.com/yourusername/event-ticketing-system",
      demo: "https://your-demo-link.com",
      tags: ["React", "Flask", "SQL"],
    },
    {
      id: 3,
      name: "Hospital Management Dashboard",
      description: "Medical records and appointment management dashboard system.",
      how_it_works:
        "Patient registration → appointments → records & admin analytics.",
      image: "/projects/hospital-dashboard.jpg",
      github: "https://github.com/yourusername/hospital-system",
      demo: "https://your-demo-link.com",
      tags: ["Dashboard", "Healthcare", "Full-Stack"],
    },
  ],
};

export const fallbackQualifications = {
  qualifications: [
    {
      degree: "Bachelor of Science in Data Science",
      institution: "University (In Progress)",
      period: "2022 – Present",
      description: "Focus on AI, machine learning, statistics, and data-driven problem solving.",
      certificate_url: null,
    },
    {
      degree: "HTML — IBM Cognitive Class",
      institution: "IBM Skills Network (Cognitive Class)",
      period: "2026",
      description: "HTML fundamentals and web development certification via IBM Cognitive Class.",
      certificate_url: "/certificates/html-ibm-cognitive-class.pdf",
    },
    {
      degree: "IBM Cognitive Class — Learning Achievements",
      institution: "IBM Skills Network (Cognitive Class)",
      period: "2026",
      description: "Completed learning pathways and achievements on the Cognitive Class platform.",
      certificate_url: "/certificates/ibm-cognitive-class-learning.pdf",
    },
  ],
};

export const fallbackExperience = {
  experience: [
    {
      role: "Field Placement — Medical Records Department",
      company: "St. Benedict Ndanda Referral Hospital",
      period: "2 Months",
      description:
        "Practical training in medical records management, patient file organisation, data handling, and hospital administrative workflows.",
    },
    {
      role: "AI & Data Science Projects",
      company: "Personal & Academic",
      period: "2023 – Present",
      description:
        "Built ML pipelines, NLP systems, and full-stack applications including CV matching and event management platforms.",
    },
    {
      role: "Full-Stack Developer",
      company: "Freelance / Learning",
      period: "2024 – Present",
      description:
        "Developed React and Flask applications with REST APIs and deployed projects to cloud platforms.",
    },
  ],
};

export const RESUME_URL = '/Resume_Shlok_Shah.pdf?v=4';

export const profileData = {
  name: "Shlok Shah",
  initials: "SS",
  headline: "From sensors to React: I build things that run.",
  subheadline: "Full-stack developer in training, with a completed React internship at Radixweb.",
  shortBio: "B.Tech Computer Science student at Indus University (GPA 8.5/10) who completed a MERN Stack internship at Radixweb. Focused on responsive React interfaces, REST APIs, and applied data systems.",
  location: "Ahmedabad, India",
  timezone: "IST (UTC+5:30)",
  email: "shlokshah5106@gmail.com",
  phone: "+91 8866686993",
  resumePath: RESUME_URL,
  socials: {
    github: "https://github.com/Shlok5106",
    linkedin: "https://www.linkedin.com/in/shlokshah5106/",
    email: "mailto:shlokshah5106@gmail.com",
    phone: "tel:+918866686993"
  },
  availability: "Available for software engineering and internship roles in India",

  aboutParagraphs: [
    "I am a Computer Science & Engineering student at Indus University (GPA 8.5, graduating May 2027) who likes building things that work end to end.",
    "I recently completed a 3-month MERN Stack internship at Radixweb (July – October 2026), building React interfaces, connecting REST APIs and doing CRUD with databases.",
    "Outside work, I have built machine learning pipelines, financial intelligence dashboards, embedded IoT circuits, Android apps, and modular Python tools."
  ],

  // Skills specified in Part 2 strictly:
  skillsGrouped: {
    languages: ["C", "C++", "Java", "Python", "SQL"],
    web: ["HTML", "CSS", "JavaScript", "React", "PHP"],
    coreCS: ["DSA", "DAA", "DBMS", "Operating Systems", "Computer Networks", "COA"],
    data: ["Data Science", "Data Analysis", "Power BI"],
    other: ["OOP", "Cryptography", "Distributed Systems", "Network Systems"]
  },

  experience: [
    {
      id: "exp-radixweb",
      role: "MERN Stack Intern",
      company: "Radixweb",
      period: "July 2026 – October 2026",
      isCurrent: false,
      type: "Industry Internship",
      location: "Ahmedabad, India",
      description: "Developed component-driven React interfaces, connected backend REST APIs, and handled structured CRUD transactions with databases adhering to RESTful principles.",
      skillsUsed: ["React", "JavaScript", "HTML", "CSS", "REST APIs", "CRUD"]
    },
    {
      id: "exp-pruthvi",
      role: "Digital Marketing & Web Development Intern",
      company: "Pruthvi Infotech Pvt. Ltd.",
      period: "May 2025 – June 2025",
      isCurrent: false,
      type: "Internship",
      location: "Ahmedabad, India",
      description: "Built responsive promotional landing pages in HTML/CSS/JavaScript, managed digital campaigns for hardware products, and tracked impressions, CTR, and ROI using Google Analytics.",
      skillsUsed: ["HTML", "CSS", "JavaScript", "Google Analytics", "Performance Metrics"]
    }
  ],

  education: [
    {
      id: "edu-indus",
      institution: "Indus University",
      degree: "B.Tech in Computer Science & Engineering",
      period: "June 2023 – Expected May 2027",
      score: "GPA 8.5 / 10",
      location: "Ahmedabad, India",
      details: "Core study in Data Structures & Algorithms, DAA, DBMS, Operating Systems, Computer Networks, Object-Oriented Programming, Data Science, and Machine Learning basics."
    },
    {
      id: "edu-hsc",
      institution: "St. Kabir School",
      degree: "Higher Secondary Certificate (HSC) — Science",
      period: "2021 – 2023",
      score: "67.0%",
      location: "Ahmedabad, India",
      isSchool: true,
      details: "Senior secondary study in Mathematics, Physics, and Chemistry."
    },
    {
      id: "edu-ssc",
      institution: "St. Kabir School",
      degree: "Secondary School Certificate (SSC)",
      period: "Completed 2020",
      score: "77.8%",
      location: "Ahmedabad, India",
      isSchool: true,
      details: "Secondary foundation in Mathematics and Sciences."
    }
  ]
};

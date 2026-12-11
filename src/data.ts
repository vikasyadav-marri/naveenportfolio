/* =====================================================================
   Portfolio content for Kokkula Naveen.
   ===================================================================== */

export const profile = {
  name: "Kokkula Naveen",
  first: "Naveen",
  role: "B.Tech CSE Student",
  stack: ["Python", "Java", "JavaScript", "OpenCV", "REST APIs"],
  location: "Telangana, India",
  /** IANA time zone, e.g. "Asia/Kolkata", "Europe/London", "America/New_York" */
  timezone: "Asia/Kolkata",
  /** Short label shown after the clock, e.g. "IST", "GMT", "EST" */
  timezoneLabel: "IST",
  intro:
    "B.Tech CSE student interested in Python, AI (machine learning, LLMs, RAG) and web development, building practical projects such as a voice assistant and a face recognition attendance system.",
  links: {
    github: "",
    linkedin: "",
    email: "naveenkokkula200@gmail.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "",
  title: "Kokkula Naveen · B.Tech CSE Student",
  description:
    "Portfolio of Kokkula Naveen, a B.Tech CSE student building practical Python, AI, OpenCV, and web development projects.",
};

/** Signature shown in the header, loading screen and book covers.
    It is drawn automatically from `text`. */
export const signature = {
  text: "Naveen",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to internships",
  headline: "Learning by building practical Python and AI projects.",
  work: {
    heading: "Three projects and workflows I built.",
    intro: "How each system works, from the everyday task to the tools behind it.",
  },
  projects: {
    heading: "Projects from my résumé.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I work with.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé book, or copy my email from the card.",
  deskNote: "Open to internships and entry-level Software / AI roles",
  deskNoteSmall: "Telangana, India",
  photoCaption: "Telangana, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "I'm a B.Tech Computer Science and Engineering student at JNTUH Engineering College, Manthani (2024–2028), focusing on Python, Java, web development, and AI.",
    "I enjoy building practical tools like a voice assistant and an OpenCV face recognition app, and earned six certifications across Kaggle, IBM, UiPath, Databricks, and Microsoft.",
  ],
  values: [
    "Start with real everyday tasks like voice commands, attendance logging, and notifications.",
    "Design modular code so new features and integrations are straightforward to add.",
    "Pair core computer science fundamentals with practical API and AI workflows.",
    "Keep learning through hands-on projects and certifications in ML, GenAI, and automation.",
  ],
  /** Set to "" to hide */
  award: "",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "cgpa", value: "8.0 / 10" },
    { key: "projects", value: "2 AI builds" },
    { key: "certs", value: "6 earned" },
  ],
};

/** The 4 big numbers under the hero. */
export const metrics = [
  { value: "8.0 / 10", label: "B.Tech CGPA (IV Sem)" },
  { value: "98.3%", label: "Class XII score" },
  { value: "2", label: "AI projects built" },
  { value: "6", label: "certifications earned" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "jarvis-assistant",
    tag: "Desktop AI · Python",
    title: "Automating everyday desktop tasks with voice.",
    summary: "An AI-powered desktop assistant that executes voice commands and automates common tasks.",
    problem: "Doing everyday computer tasks such as web searches and launching apps by hand is repetitive.",
    approach: [
      "Developed an AI-powered desktop assistant to execute voice commands and automate common tasks",
      "Integrated speech recognition and text-to-speech modules for voice interaction",
      "Designed a modular architecture to simplify feature expansion and maintenance",
      "Integrated third-party APIs for web search and application control",
    ],
    result: [
      { value: "Voice", label: "controlled tasks" },
      { value: "Modular", label: "expandable design" },
    ],
    stack: ["Python", "Speech Recognition", "Text-to-Speech", "Third-party APIs"],
    diagram: [
      { label: "Voice command", kind: "in" },
      { label: "Speech module", kind: "ai" },
      { label: "Modular router", kind: "aws" },
      { label: "Third-party APIs", kind: "ai" },
      { label: "Task & reply", kind: "out" },
    ],
  },
  {
    id: "face-attendance",
    tag: "Computer Vision · OpenCV",
    title: "Logging attendance automatically with face recognition.",
    summary: "A real-time face recognition application built with Python and OpenCV.",
    problem: "Manual attendance taking is slow and repetitive during regular sessions.",
    approach: [
      "Built a real-time face recognition application using Python and OpenCV",
      "Implemented image preprocessing, face detection, and recognition techniques",
      "Automated attendance logging by recognizing registered users and recording attendance in real time",
    ],
    result: [
      { value: "Real-time", label: "face recognition" },
      { value: "Automated", label: "attendance logging" },
    ],
    stack: ["Python", "OpenCV", "Image Processing", "Face Recognition"],
    diagram: [
      { label: "Camera frame", kind: "in" },
      { label: "Preprocessing", kind: "aws" },
      { label: "Face detection", kind: "ai" },
      { label: "Recognition", kind: "ai" },
      { label: "Attendance log", kind: "out" },
    ],
  },
  {
    id: "ai-ignite-workflows",
    tag: "Bootcamp · Automation",
    title: "Connecting Gmail, Gemini, and Sheets for notifications.",
    summary: "Python automation workflows built during the AI IGNITE Bootcamp in December 2025.",
    problem: "Manual notification and email handling does not scale cleanly across workflows.",
    approach: [
      "Developed automation workflows in Python integrating Gmail, Gemini API, and Google Sheets API",
      "Designed scalable notification workflows using REST APIs and OAuth authentication",
      "Built AI-powered applications using modern development tools and cloud APIs",
      "Collaborated on rapid software development projects using agile practices",
    ],
    result: [
      { value: "OAuth", label: "API workflows" },
      { value: "Automated", label: "notification flow" },
    ],
    stack: ["Python", "Gemini API", "Gmail API", "Google Sheets API", "REST", "OAuth"],
    diagram: [
      { label: "Gmail API", kind: "in" },
      { label: "OAuth & REST", kind: "aws" },
      { label: "Gemini API", kind: "ai" },
      { label: "Google Sheets", kind: "db" },
      { label: "Notification", kind: "out" },
    ],
  },
];

/** First entry = main highlighted experience. The rest = education. */
export const experience = [
  {
    role: "AI IGNITE Bootcamp",
    company: "AI & Automation Program",
    period: "December 2025",
    place: "Bootcamp",
    points: [
      "Developed automation workflows in Python integrating Gmail, Gemini API, and Google Sheets API",
      "Designed scalable notification workflows using REST APIs and OAuth authentication",
      "Built AI-powered applications using modern development tools and cloud APIs",
      "Collaborated in rapid software development projects using agile practices",
    ],
  },
  {
    role: "B.Tech – Computer Science & Engineering",
    company: "JNTUH Engineering College, Manthani",
    period: "2024 – 2028",
    place: "Manthani",
    points: ["CGPA: 8.0/10 (IV Semester)"],
  },
  {
    role: "Class XII",
    company: "TSMS Nookapally, Jagitial",
    period: "2022 – 2024",
    place: "Jagitial",
    points: ["Percentage: 98.3%"],
  },
  {
    role: "Class X (SSC)",
    company: "TSMS Nookapally",
    period: "2022",
    place: "Nookapally",
    points: ["CGPA: 8.2/10"],
  },
];

/** The first project gets the large card. image: "" hides the visual when no screenshot is set. */
export const projects = [
  {
    title: "Jarvis AI Assistant",
    tag: "Featured · Desktop AI",
    description:
      "AI-powered desktop assistant that executes voice commands, integrates speech recognition and text-to-speech, and uses a modular architecture with third-party APIs for web search and app control.",
    stack: ["Python", "Speech Recognition", "Text-to-Speech", "Third-party APIs"],
    repo: "",
    live: "",
    image: "",
  },
  {
    title: "Face Recognition Attendance System",
    tag: "Computer Vision · OpenCV",
    description:
      "Real-time face recognition application built with Python and OpenCV using image preprocessing, face detection, and recognition to log attendance automatically for registered users.",
    stack: ["Python", "OpenCV", "Face Recognition"],
    repo: "",
    live: "",
    image: "",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Kokkula Naveen", sub: "B.Tech CSE Student", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I learn", color: "#22396e" },
  work: { title: "Selected work", sub: "Projects and workflows", color: "#8a6420" },
  projects: { title: "Projects", sub: "Things I built", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "Tools & technologies", color: "#6b2433" },
  contact: { title: "Contact", sub: "Get in touch", color: "#8f5a1e" },
};

/** The roadmap. Dated milestones from the résumé plus Next. */
export const journey = [
  {
    year: "2022",
    title: "Class X (SSC) completed",
    place: "TSMS Nookapally",
    text: "Completed secondary schooling with a CGPA of 8.2/10.",
    tag: "School",
  },
  {
    year: "2022",
    title: "Started Class XII",
    place: "TSMS Nookapally, Jagitial",
    text: "Pursued intermediate studies (2022–2024) and scored 98.3%.",
    tag: "Education",
  },
  {
    year: "2024",
    title: "Joined B.Tech CSE",
    place: "JNTUH Engineering College, Manthani",
    text: "Studying Computer Science and Engineering (2024–2028); 8.0/10 CGPA after IV Semester.",
    tag: "University",
  },
  {
    year: "Dec 2025",
    title: "AI IGNITE Bootcamp",
    place: "AI IGNITE Bootcamp",
    text: "Built Python automation workflows integrating Gmail, Gemini, and Google Sheets APIs using REST and OAuth.",
    tag: "Bootcamp",
  },
  {
    year: "Next",
    title: "Open to opportunities",
    place: "Software & AI Roles",
    text: "Seeking internships and entry-level Software / AI roles.",
    tag: "Open to work",
  },
];

export const moreRepos: { name: string; note: string }[] = [];

export const skills = [
  { group: "Programming", items: ["Java", "Python", "JavaScript"] },
  {
    group: "Core CS",
    items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Problem Solving & Software Design"],
  },
  { group: "Web", items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "PHP", "MySQL", "Bootstrap"] },
  { group: "AI", items: ["Machine Learning", "LLMs & RAG", "Prompt Engineering", "OpenCV"] },
  { group: "Tools", items: ["Git", "GitHub", "REST APIs"] },
];

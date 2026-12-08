export const PROFILE = {
  name: "Ruksana B",
  role: "Front-End / React Developer",
  location: "Palakkad, Kerala, India",
  phone: "+91 95627 90138",
  email: "ruksanabasheer01@gmail.com",
  github: "https://github.com/Ruksana0138",
  linkedin: "https://www.linkedin.com/in/ruksana-basheer-39086a268",
  portfolioUrl: "https://ruksana-portfolio.vercel.app",
  languages: "English (Fluent) · Malayalam (Native)"
};

export const SKILL_GROUPS = [
  {
    title: "Frameworks & Libraries",
    tag: "CORE UI",
    items: ["React.js", "React Router", "React Hooks", "TanStack React Query"]
  },
  {
    title: "State, Data & APIs",
    tag: "ARCHITECTURE",
    items: ["Redux / RTK", "Context API", "RESTful APIs", "JWT Authentication", "Node.js"]
  },
  {
    title: "Styling & Languages",
    tag: "FRONTEND",
    items: ["JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"]
  },
  {
    title: "Testing & Tooling",
    tag: "QUALITY",
    items: ["Jest", "React Testing Library", "Vite", "Git & GitHub", "Agile / Scrum"]
  }
];

export const PROJECTS = [
  {
    id: "blog-app",
    category: "React & State",
    type: "REACT 19 · CRUD · RICH TEXT",
    title: "Blog Application",
    shortDesc:
      "Responsive multi-view blog platform with full CRUD, rich-text editing via TipTap, React Router navigation, and LocalStorage persistence.",
    image: "/images/blog-preview.svg",
    imageAlt: "Blog Application rich-text editor and post list preview",
    stack: ["React.js", "Tailwind CSS", "TipTap", "React Router", "Vite", "LocalStorage"],
    liveUrl: "https://blog-application-3pjv.vercel.app/",
    codeUrl: "https://github.com/Ruksana0138/Blog-Application",
    caseStudy: {
      problem:
        "Needed a clean, serverless publishing workflow supporting rich text formatting, instant edits, and persistent multi-page reading views without backend overhead.",
      architecture:
        "Built a component-driven SPA with React Router (`/`, `/blog/:id`), reusable form/list/card modules, TipTap rich-text extensions (StarterKit, Underline, Placeholder), and client-side LocalStorage synchronization.",
      highlights: [
        "Implemented full Create, Read, Update, and Delete workflows with dedicated detail routing.",
        "Integrated TipTap WYSIWYG formatting toolbar (bold, italic, underline, ordered & bulleted lists).",
        "Structured reusable UI primitives styled with Tailwind CSS v4 and bundled via Vite."
      ]
    }
  },
  {
    id: "skycast",
    category: "APIs & Data",
    type: "REACT QUERY · RECHARTS · REST API",
    title: "SkyCast — Weather Application",
    shortDesc:
      "Interactive weather dashboard powered by Open-Meteo with debounced city search, keyboard navigation, 24-hour Recharts curves, and 7-day forecasts.",
    image: "/images/skycast.png",
    imageAlt: "SkyCast weather dashboard screenshot",
    stack: ["React.js", "React Query", "Recharts", "Tailwind CSS", "Open-Meteo API"],
    liveUrl: "https://sky-cast-zeta-one.vercel.app",
    codeUrl: "https://github.com/Ruksana0138/skyCast",
    caseStudy: {
      problem:
        "Standard weather widgets often feel cluttered or trigger excessive geocoding requests while typing city names.",
      architecture:
        "Paired TanStack React Query for cached forecast fetching with debounced Open-Meteo geocoding search, custom animated SVG weather icons mapped to WMO codes, and Recharts hourly temperature visualization.",
      highlights: [
        "Built keyboard-accessible city autocomplete with debounced search and outside-click dismissal.",
        "Visualized 24-hour temperature trends with Recharts and structured 7-day forecast breakdowns.",
        "Dynamic weather theming across 6 atmospheric states (Clear, Cloudy, Fog, Rain, Snow, Storm)."
      ]
    }
  },
  {
    id: "chat-app",
    category: "React & State",
    type: "REDUX · SOCKET.IO · REAL-TIME",
    title: "Real-Time Chat Application",
    shortDesc:
      "One-to-one real-time messaging interface backed by Redux state management and Socket.io event streaming.",
    image: "/images/chatapp.png",
    imageAlt: "Real-time Chat Application interface screenshot",
    stack: ["React.js", "Redux", "Socket.io", "JavaScript", "Vite"],
    liveUrl: "https://chat-app-sandy-psi-16.vercel.app",
    codeUrl: "https://github.com/Ruksana0138/CHAT-APP",
    caseStudy: {
      problem:
        "Real-time messaging requires predictable message ordering, instant UI updates, and decoupled socket event handling.",
      architecture:
        "Separated WebSocket event listeners from UI presentation using a Redux store (`chatStore` / `chatSlice`) paired with a companion Node.js + Socket.io backend.",
      highlights: [
        "Synchronized bidirectional one-to-one messages in real time via Socket.io.",
        "Centralized conversation and message state inside Redux Toolkit slices.",
        "Deployed frontend on Vercel with modular React chat components."
      ]
    }
  }
];

export const MORE_PROJECTS = [
  {
    title: "Hackathon Woodspo",
    icon: "armchair",
    desc: "Bespoke wooden furniture & interior storefront UI shipped in April 2026 using React & Tailwind CSS.",
    liveUrl: "https://hackathon-woodspo.vercel.app/",
    codeUrl: "https://github.com/Ruksana0138/Hackathon_Woodspo"
  },
  {
    title: "Country Flags Explorer",
    icon: "globe",
    desc: "REST API-driven country search and detail explorer deployed on Vercel.",
    liveUrl: "https://country-flags-vert-xi.vercel.app",
    codeUrl: "https://github.com/Ruksana0138/Country_Flags"
  }
];

export const EXPERIENCE = [
  {
    role: "Professional Development — Independent Projects & Upskilling",
    company: "Self-Directed Front-End Engineering",
    period: "Feb 2025 – Present",
    bullets: [
      "Strengthened JavaScript (ES6+) and React.js fundamentals through focused hands-on builds.",
      "Built independent React apps (Blog Application, SkyCast, Hackathon UIs) practicing REST API integration, component reusability, and state management.",
      "Adopted modern frontend workflows including Vite, Tailwind CSS v4, and TanStack React Query."
    ]
  },
  {
    role: "Senior Systems Engineer — Front-End / React Developer",
    company: "Infosys Ltd",
    period: "Sep 2021 – Feb 2025",
    bullets: [
      "Developed responsive, component-based web applications in ReactJS, creating reusable UI components for consistent, maintainable frontends.",
      "Built client-side routing and navigation for multi-view SPAs using React Router.",
      "Managed application and server state with Redux and React Query, reducing redundant API calls and improving data-fetching efficiency.",
      "Integrated RESTful APIs and implemented JWT-based authentication for secure, token-driven user sessions.",
      "Wrote unit and integration tests with Jest and React Testing Library to verify component behavior and catch regressions early.",
      "Optimized frontend performance with code splitting, lazy loading, and memoization.",
      "Collaborated with designers and backend engineers in agile sprints and peer code reviews."
    ]
  }
];

export const CERTIFICATIONS = [
  { title: "Infosys Certified Front-End Web Developer", meta: "Infosys · 2023" },
  { title: "Infosys Global Agile Developer Certification", meta: "Infosys · 2023" },
  { title: "Mendix Rapid Developer Certification", meta: "Infosys · 2023" }
];

export const EDUCATION = [
  { title: "Master of Computer Applications (MCA)", meta: "Kerala Technological University · 2019 – 2021" },
  { title: "B.Sc. Computer Science", meta: "Calicut University · 2016 – 2019" }
];

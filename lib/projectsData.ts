export type Project = {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  liveLabel?: string | null;
  image?: string | null;
  imageDark?: string | null;
  preview?: { src: string; alt: string };
  featured?: boolean;
  featuredOrder?: number; // lower = earlier in Featured grid
  category: "health" | "tech";
  caseStudySlug?: string;
};

export const projects: Project[] = [
  {
    title: "Fitflux",
    description:
      "A coaching workspace for the question “Who needs a follow-up today?” A coach can review a check-in alongside the client’s program and decide what to change. The public site has a product walkthrough and waitlist.",
    technologies: ["Coaching software", "Program design"],
    liveUrl: "https://www.fitflux.co/",
    liveLabel: "Explore Fitflux",
    preview: {
      src: "/images/fitflux-preview.webp",
      alt: "Fitflux Daily Review showing a fictional coaching roster and its follow-up queue.",
    },
    featured: true,
    featuredOrder: 1,
    category: "health",
    caseStudySlug: "fit-flux",
  },
  {
    title: "KinTools",
    description:
      "A toolkit for movement assessment. Pick a guided test, record what happened, and use the assessment summary to compare results at a follow-up visit.",
    technologies: ["Functional assessment", "Guided tests"],
    liveUrl: "https://kinesiologytools.noahmuller123.chatgpt.site/",
    liveLabel: "Browse KinTools",
    preview: {
      src: "/images/kintools-preview.webp",
      alt: "KinTools public library with a search box and assessment categories.",
    },
    featured: true,
    featuredOrder: 2,
    category: "health",
  },
  {
    title: "Open Exercise Science",
    description:
      "Free-to-read guides for learning exercise science one subject at a time. Start with a chapter or use the explorer to follow a concept into physiology, biomechanics, and related subjects.",
    technologies: ["Exercise science", "Education"],
    liveUrl: "https://open-exercise-science.noahmuller123.chatgpt.site/",
    liveLabel: "Explore the subjects",
    preview: {
      src: "/images/oes-preview.webp",
      alt: "Open Exercise Science field atlas with links to its guides and knowledge graph.",
    },
    featured: true,
    featuredOrder: 3,
    category: "health",
  },
  {
    title: "HPPAP – Open Source Pain Assessment Tool",
    description:
      "An open-source prototype that records several aspects of a person’s pain experience alongside a numeric rating.",
    technologies: ["React", "TypeScript", "Vite"],
    githubUrl: "https://github.com/masterno/HPPAP2.0",
    liveUrl: "https://masterno.github.io/HPPAP2.0/",
    image: "/file.svg",
    featured: false,
    featuredOrder: 1,
    category: "health",
    caseStudySlug: "hppap",
  },
  {
    title: "Advanced Calorie Estimator",
    description:
      "A Python modelling project exploring how exercise and participant characteristics affect estimates of energy expenditure.",
    technologies: ["Python", "scikit-learn", "Pandas"],
    githubUrl: "https://github.com/masterno/Advanced-Calorie-Estimator",
    liveUrl: "https://masterno.github.io/Advanced-Calorie-Estimator",
    image: "/images/bicycle-light-mode.png",
    imageDark: "/images/bicycle-dark-mode.png",
    featured: false,
    featuredOrder: 2,
    category: "health",
    caseStudySlug: "advanced-calorie-estimator",
  },
  {
    title: "AI-Powered Overhead Squat Assessor",
    description:
      "An exploratory app that organizes observations from an overhead squat and drafts an editable exercise plan. It is not a diagnostic test.",
    technologies: ["React", "TypeScript", "Gemini API", "Tailwind CSS"],
    githubUrl: undefined,
    liveUrl: "https://overhead-squat-assessor-335483159135.us-west1.run.app/",
    liveLabel: "Live App",
    image: "/file.svg",
    featured: false,
    featuredOrder: 3,
    category: "health",
    caseStudySlug: "overhead-squat-assessor",
  },
  {
    title: "AI Goniometer (Concept)",
    description:
      "Exploratory project using computer vision to estimate joint angles from video for remote assessments.",
    technologies: ["Next.js", "TypeScript", "MediaPipe"],
    githubUrl: undefined,
    liveUrl: undefined,
    image: "/globe.svg",
    featured: false,
    category: "health",
    caseStudySlug: undefined,
  },
  {
    title: "Portfolio Site",
    description:
      "This site: a performant, accessible portfolio built with Next.js and shadcn UI patterns.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    githubUrl: "https://github.com/masterno/noahmuller.ca",
    liveUrl: null,
    image: "/vercel.svg",
    featured: false,
    category: "tech",
  },
  {
    title: "Tattoo Virtual Try-On App",
    description:
      "Uses Google's latest image model Nano Banana to generate tattoo designs, stencil, virtual try-ons, placement maps, and a final tatto brief that you can bring to your artist.",
    technologies: ["React", "Canvas", "OpenCV.js"],
    githubUrl: null,
    liveUrl: null,
    image: "/globe.svg",
    featured: false,
    category: "tech",
  },
  {
    title: "AI Flashcard Generator App",
    description:
      "Flash card generation from any given subject or notes. Includes folders to organize cards, and a quiz feature to test yourself.",
    technologies: ["Next.js", "TypeScript", "OpenAI API"],
    githubUrl: null,
    liveUrl: null,
    image: "/globe.svg",
    featured: false,
    category: "tech",
  },
  {
    title: "Custom AI Agents",
    description:
      "Small agents for content summarization and task automation; experiments with tools and memory.",
    technologies: ["TypeScript", "OpenAI", "MCP"],
    githubUrl: null,
    liveUrl: null,
    image: "/globe.svg",
    featured: false,
    category: "tech",
  },
];

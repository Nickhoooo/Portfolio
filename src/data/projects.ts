export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  link: string;
  github: string;
  featured: boolean;
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "luminaph",
    title: "LuminaPH",
    description:
      "An AI-powered Learning Management System built for Philippine classrooms. Features student and instructor roles, course management, leaderboards, streak tracking, and a per-subject AI Teacher powered by Groq/Llama.",
    stack: ["Next.js", "Tailwind CSS", "Supabase", "Groq / Llama"],
    link: "https://lumina-ph.vercel.app",
    github: "https://github.com/nico-jay/luminaph",
    featured: true,
    image: "/Screenshot 2026-06-21 115609.png"
    
  },
  {
    slug: "spendsense",
    title: "SpendSense",
    description:
      "An AI-powered personal finance tracker mobile app. Track expenses, get AI insights on spending habits, and visualize your budget — built with React Native and Expo.",
    stack: ["React Native", "Expo", "Supabase", "Groq / Llama"],
    link: "",
    github: "",
    featured: false,
  },
  // Add more projects here
  
];
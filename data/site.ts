import type { SocialLink } from "@/types";

export const site = {
  name: "Dian Prasetyo",
  firstName: "Dian",
  lastName: "Prasetyo",
  role: "Senior Software Engineer — Fullstack, Web & Mobile",
  location: "Jakarta, Indonesia",
  timeZone: "Asia/Jakarta",
  experience: "6+",
  // TODO: replace with the production domain once it is live.
  url: "http://localhost:3000",
  email: "dipra94@gmail.com",
  resume: "/dian-prasetyo-cv.pdf",
  description:
    "Dian Prasetyo is a Senior Software Engineer in Jakarta building fullstack web and cross-platform mobile apps with React, React Native, Next.js, and Node.js.",
  intro:
    "I build fullstack products for web and mobile — from B2B commerce and plantation operations to event ticketing and travel eSIMs. Six-plus years of React, React Native, and Next.js on the front, Node.js, Express, and NestJS behind it, and a habit of laying reusable foundations so products can keep moving.",
  /** Back of the boarding pass in the hero. */
  ticket: {
    note: "Senior fullstack engineer for web & mobile. Lays reusable foundations so products can keep moving.",
    finePrint:
      "Valid for one conversation about frontend, backend, mobile, or good APIs. Non-transferable. No refunds on great ideas.",
  },
  /** Words cycled on the split-flap board in the hero. Keep them uppercase. */
  flapWords: [
    "FULLSTACK ENGINEER",
    "WEB · MOBILE",
    "SOFTWARE ENGINEER",
    "REACT · NEXT.JS",
    "REACT NATIVE",
    "NODE · NESTJS",
    "UI ARCHITECTURE",
  ],
} as const;

export const socials: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "in/dianprasetyoo",
    href: "https://www.linkedin.com/in/dianprasetyoo",
  },
  {
    label: "GitHub",
    handle: "@dianprasetyoo",
    href: "https://github.com/dianprasetyoo",
  },
];

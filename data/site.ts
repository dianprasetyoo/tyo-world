import type { SocialLink } from "@/types";

export const site = {
  name: "Dian Prasetyo",
  firstName: "Dian",
  lastName: "Prasetyo",
  role: "Senior Software Engineer — Frontend & Mobile",
  location: "Jakarta, Indonesia",
  timeZone: "Asia/Jakarta",
  experience: "6+",
  // TODO: replace with the production domain once it is live.
  url: "http://localhost:3000",
  email: "dipra94@gmail.com",
  resume: "/dian-prasetyo-cv.pdf",
  description:
    "Dian Prasetyo is a Senior Software Engineer in Jakarta building web and cross-platform mobile apps with React, React Native, and Next.js.",
  intro:
    "I build web and cross-platform mobile apps — from B2B commerce and plantation operations to event ticketing and travel eSIMs. Six-plus years of React, React Native, and Next.js, with a habit of laying reusable foundations so products can keep moving.",
  /** Back of the boarding pass in the hero. */
  ticket: {
    note: "Senior frontend & mobile engineer. Lays reusable foundations so products can keep moving.",
    finePrint:
      "Valid for one conversation about frontend, mobile, or good component APIs. Non-transferable. No refunds on great ideas.",
  },
  /** Words cycled on the split-flap board in the hero. Keep them uppercase. */
  flapWords: [
    "SENIOR FRONTEND",
    "MOBILE ENGINEER",
    "REACT · NEXT.JS",
    "REACT NATIVE",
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

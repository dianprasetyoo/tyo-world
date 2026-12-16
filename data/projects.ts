import type { Project } from "@/types";

/**
 * Portfolio projects, shown in this order.
 *
 * To add a project: append an entry, put its images in /public/projects/<slug>/,
 * and list them in `images` (the first one is the cover). Any number of images works.
 * The placeholder SVGs in /public/projects can be replaced with real screenshots.
 */
export const projects: Project[] = [
  {
    slug: "roaminrabbit",
    title: "RoaminRabbit",
    tagline: "Travel eSIMs, partner tools, and an internal ERP — one frontend foundation.",
    sector: "Travel eSIM commerce",
    period: "2025 — Present",
    role: "Senior Frontend Developer",
    company: "RoaminRabbit",
    platforms: ["Web"],
    // TODO: add the stack used at RoaminRabbit.
    stack: [],
    summary:
      "Three web applications under one product suite: customer-facing travel eSIM discovery and purchasing, partner-facing workflows, and internal ERP tools for the operations team.",
    description: [
      "RoaminRabbit sells digital travel eSIMs. Behind the storefront sit two more products: a portal for partners and an ERP the operations team uses every day.",
      "I designed the frontend architecture and the shared application foundation for all three, so they follow the same structure and development patterns and can evolve together instead of drifting apart.",
    ],
    highlights: [
      "Designed the frontend architecture shared by three web applications",
      "Customer flows for discovering and purchasing travel eSIMs",
      "Partner-facing workflows and internal ERP tools for operations",
      "Reusable, maintainable structure across the product suite",
    ],
    images: [
      {
        src: "/projects/roaminrabbit/01.svg",
        alt: "RoaminRabbit customer web app",
        caption: "Customer eSIM storefront",
      },
      {
        src: "/projects/roaminrabbit/02.svg",
        alt: "RoaminRabbit partner portal",
        caption: "Partner portal",
      },
      {
        src: "/projects/roaminrabbit/03.svg",
        alt: "RoaminRabbit internal ERP",
        caption: "Internal ERP",
      },
    ],
  },
  {
    slug: "sawitpro",
    title: "SawitPRO",
    tagline: "Plantation operations, tracked from the browser.",
    sector: "Agritech · Plantation management",
    period: "2024 — 2025",
    role: "Senior Web Engineer",
    company: "SawitPRO",
    platforms: ["Web"],
    stack: ["React", "Nx Monorepo", "Golang (backend)"],
    summary:
      "A web application for plantation management: operational activity tracking, resource management, and monitoring workflows.",
    description: [
      "SawitPRO helps plantations run their day-to-day operations. I developed and maintained the React web application that tracks field activities, manages resources, and monitors operations.",
      "I also contributed to an Nx monorepo boilerplate that standardized how new applications were set up, keeping projects consistent. The frontend worked alongside Golang backend services.",
    ],
    highlights: [
      "Operational activity tracking and monitoring workflows",
      "Resource management features",
      "Nx monorepo boilerplate to standardize application setup",
    ],
    images: [
      {
        src: "/projects/sawitpro/01.svg",
        alt: "SawitPRO dashboard",
        caption: "Operations overview",
      },
      {
        src: "/projects/sawitpro/02.svg",
        alt: "SawitPRO activity tracking",
        caption: "Activity tracking",
      },
      {
        src: "/projects/sawitpro/03.svg",
        alt: "SawitPRO resource management",
        caption: "Resource management",
      },
    ],
  },
  {
    slug: "sinbad",
    title: "Sinbad",
    tagline: "B2B commerce and supply chain, on mobile and web.",
    sector: "B2B commerce · Supply chain",
    period: "2020 — 2024",
    role: "Associate Software Engineer → Software Engineer Specialist",
    company: "Sinbad",
    platforms: ["Mobile", "Web"],
    stack: ["React Native", "React", "Next.js", "Golang (backend)"],
    summary:
      "Mobile and web applications for B2B commerce and distribution: the Sinbad and Sinbako apps, Seller Center, and Admin Panel.",
    description: [
      "Sinbad connects retailers, sellers, and distributors. Over four years I worked across its product ecosystem: the Sinbad and Sinbako mobile apps for buyers, the Seller Center for sellers, and the Admin Panel for internal operations.",
      "I built and maintained user-facing features with React Native, React, and Next.js, integrated them with backend services, and worked with cross-functional teammates on commerce and distribution workflows.",
    ],
    highlights: [
      "Sinbad and Sinbako mobile apps (React Native)",
      "Seller Center and Admin Panel web apps (React, Next.js)",
      "Commerce and distribution flows for buyers, sellers, and operations",
      "Grew from Associate Software Engineer to Software Engineer Specialist",
    ],
    images: [
      { src: "/projects/sinbad/01.svg", alt: "Sinbad mobile app", caption: "Sinbad buyer app" },
      { src: "/projects/sinbad/02.svg", alt: "Sinbad Seller Center", caption: "Seller Center" },
      { src: "/projects/sinbad/03.svg", alt: "Sinbad Admin Panel", caption: "Admin Panel" },
      { src: "/projects/sinbad/04.svg", alt: "Sinbako mobile app", caption: "Sinbako app" },
    ],
  },
  {
    slug: "e-kan",
    title: "E-Kan",
    tagline: "Digital procurement between fish suppliers and buyers.",
    sector: "Fisheries · B2B procurement",
    // TODO: add period and role.
    platforms: ["Mobile", "Web"],
    stack: ["React Native", "React", "Golang (backend)"],
    summary:
      "A cross-platform B2B application supporting digital purchasing transactions between fish suppliers and buyers.",
    description: [
      "E-Kan moves fish procurement online, letting suppliers and buyers complete purchasing transactions digitally on mobile and web.",
    ],
    highlights: ["Cross-platform purchasing flows for suppliers and buyers"],
    images: [
      { src: "/projects/e-kan/01.svg", alt: "E-Kan mobile app", caption: "Buyer app" },
      { src: "/projects/e-kan/02.svg", alt: "E-Kan web app", caption: "Supplier dashboard" },
    ],
  },
  {
    slug: "getholic",
    title: "GetHolic",
    tagline: "Event tickets with QR access, on mobile and web.",
    sector: "Event ticketing",
    period: "2019 — 2020",
    role: "Fullstack Developer",
    company: "Red Eye Group",
    platforms: ["Mobile", "Web", "Backend"],
    stack: ["React Native", "React", "Express.js"],
    summary:
      "An event ticket purchasing experience across mobile and web, including QR codes for event access and ticket handling.",
    description: [
      "At Red Eye Group I built the ticket purchasing experience for Eventholic / GetHolic across mobile and web.",
      "Working on both frontend and backend, I connected the app screens to the APIs behind them and implemented QR-code functionality for event access.",
    ],
    highlights: [
      "End-to-end ticket purchase flow on mobile and web",
      "QR codes for event access and ticket handling",
      "Frontend and backend work with Express.js",
    ],
    images: [
      {
        src: "/projects/getholic/01.svg",
        alt: "GetHolic event listing",
        caption: "Event discovery",
      },
      {
        src: "/projects/getholic/02.svg",
        alt: "GetHolic ticket with QR code",
        caption: "QR ticket",
      },
      { src: "/projects/getholic/03.svg", alt: "GetHolic checkout", caption: "Checkout" },
    ],
  },
  {
    slug: "lifetoon",
    title: "Lifetoon",
    tagline: "Read online comics — or publish your own.",
    sector: "Digital comics",
    // TODO: add period and role.
    platforms: ["Mobile", "Backend"],
    stack: ["React Native", "Express.js"],
    summary:
      "A mobile application for reading online comics that also lets users contribute their own content as creators.",
    description: [
      "Lifetoon is a mobile app for reading online comics, with a creator side that lets readers publish their own work.",
    ],
    highlights: ["Comic reader experience", "Creator flow for publishing content"],
    images: [
      { src: "/projects/lifetoon/01.svg", alt: "Lifetoon comic reader", caption: "Reader" },
      { src: "/projects/lifetoon/02.svg", alt: "Lifetoon creator tools", caption: "Creator tools" },
    ],
  },
  {
    slug: "ppdb",
    title: "PPDB",
    tagline: "Student admissions with automated ranking.",
    sector: "Education · Admissions",
    // TODO: add period and role.
    platforms: ["Web"],
    stack: ["PHP", "CodeIgniter", "MySQL"],
    summary:
      "A student admission system for SMA Negeri 12 Pekanbaru that ranks applicants automatically based on academic performance.",
    description: [
      "PPDB (Penerimaan Peserta Didik Baru) handles student admissions for SMA Negeri 12 Pekanbaru, ranking applicants automatically by academic performance.",
    ],
    highlights: ["Automated applicant ranking", "Admission workflow for a public high school"],
    images: [
      { src: "/projects/ppdb/01.svg", alt: "PPDB registration form", caption: "Registration" },
      { src: "/projects/ppdb/02.svg", alt: "PPDB ranking results", caption: "Ranking results" },
    ],
  },
  {
    slug: "hospital-referral-system",
    title: "Hospital Referral System",
    tagline: "Referral workflows for Riau's public health sector.",
    sector: "Public sector · Healthcare",
    period: "2016 — 2017",
    role: "Software Engineer (Project)",
    company: "Riau Provincial Health Office",
    platforms: ["Web"],
    stack: ["CodeIgniter", "PHP"],
    summary:
      "A team project with the Riau Provincial Health Office: survey data collection and development support for a hospital referral workflow.",
    description: [
      "My first stop. With the Riau Provincial Health Office I took part in survey data collection and supported development of a hospital referral system built with CodeIgniter.",
    ],
    highlights: [
      "Survey data collection",
      "Development support for a public-sector healthcare workflow",
    ],
    images: [
      {
        src: "/projects/hospital-referral-system/01.svg",
        alt: "Hospital referral system",
        caption: "Referral workflow",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

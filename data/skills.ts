import {
  siAndroid,
  siBootstrap,
  siCodeigniter,
  siCss,
  siExpress,
  siFigma,
  siFirebase,
  siGit,
  siHtml5,
  siIos,
  siJavascript,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNx,
  siPhp,
  siReact,
  siReactquery,
  siRedux,
  siSequelize,
  siTypescript,
} from "simple-icons";
import type { SkillGroup, SkillIcon } from "@/types";

/** Hand-drawn glyphs for skills that have no brand logo. */
const restApi: SkillIcon = {
  hex: "2D63D8",
  path: "M7 5h11.2l-2.6-2.6L17 1l5 5-5 5-1.4-1.4L18.2 7H7zm10 14H5.8l2.6 2.6L7 23l-5-5 5-5 1.4 1.4L5.8 17H17z",
};
const graphicDesign: SkillIcon = {
  hex: "E0401F",
  path: "M12 1 20 9l-4 12H8L4 9Zm0 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-1-6.5V10h2V3.5Z",
};

export const skills: SkillGroup[] = [
  {
    name: "Frontend & Mobile",
    items: [
      { name: "React", icon: siReact },
      { name: "React Native", icon: siReact },
      { name: "iOS", icon: siIos },
      { name: "Android", icon: siAndroid },
      { name: "Next.js", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "JavaScript", icon: siJavascript },
      { name: "HTML5", icon: siHtml5 },
      { name: "CSS3", icon: siCss },
      { name: "Bootstrap", icon: siBootstrap },
    ],
  },
  {
    name: "State & Data",
    items: [
      { name: "Redux", icon: siRedux },
      { name: "TanStack Query", icon: siReactquery },
      { name: "REST APIs", icon: restApi },
    ],
  },
  {
    name: "Backend & Database",
    items: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "NestJS", icon: siNestjs },
      { name: "Express.js", icon: siExpress },
      { name: "PHP", icon: siPhp },
      { name: "CodeIgniter", icon: siCodeigniter },
      { name: "MySQL", icon: siMysql },
      { name: "Sequelize", icon: siSequelize },
      { name: "Firebase", icon: siFirebase },
    ],
  },
  {
    name: "Workflow & Design",
    items: [
      { name: "Nx Monorepo", icon: siNx },
      { name: "Git", icon: siGit },
      { name: "Figma", icon: siFigma },
      { name: "Graphic Design", icon: graphicDesign },
    ],
  },
];

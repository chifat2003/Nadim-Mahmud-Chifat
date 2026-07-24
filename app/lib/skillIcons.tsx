import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiExpress,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiTailwindcss,
  SiNpm,
  SiVercel,
  SiTypescript,
  SiShopify,
  SiFastapi,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const skillIconMap: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  "React.js": SiReact,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss,
  "Express.js": SiExpress,
  "Node.js": SiNodedotjs,
  MongoDB: SiMongodb,
  Git: SiGit,
  GitHub: SiGithub,
  "VS Code": VscVscode,
  Postman: SiPostman,
  "Tailwind CSS": SiTailwindcss,
  npm: SiNpm,
  Vercel: SiVercel,
  TypeScript: SiTypescript,
  Shopify: SiShopify,
  FastAPI: SiFastapi,
};

export function getSkillIcon(skill: string): IconType | undefined {
  return skillIconMap[skill];
}

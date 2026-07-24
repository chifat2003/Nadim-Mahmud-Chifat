import type { IconType } from "react-icons";
import { SiGithub, SiFacebook, SiX } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";

const socialIconMap: Record<string, IconType> = {
  GitHub: SiGithub,
  LinkedIn: FaLinkedin,
  Facebook: SiFacebook,
  "Twitter/X": SiX,
  Twitter: SiX,
};

export function getSocialIcon(label: string): IconType | undefined {
  return socialIconMap[label];
}

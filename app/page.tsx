import { Hero } from "@/app/components/Hero";
import { profile } from "@/app/data/profile";

export default function Home() {
  return <Hero profile={profile} />;
}

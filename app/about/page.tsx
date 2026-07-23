import { AboutSections } from "@/app/components/AboutSections";
import { about } from "@/app/data/about";

export default function AboutPage() {
  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
      <h1 className="mb-10 text-2xl font-semibold tracking-tight">About</h1>
      <AboutSections about={about} />
    </section>
  );
}

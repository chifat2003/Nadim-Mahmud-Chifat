"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import type { Profile } from "@/app/data/profile";
import type { About } from "@/app/data/about";
import type { SkillCategory } from "@/app/data/skills";
import type { Project } from "@/app/data/projects";
import type { Contact } from "@/app/data/contact";
import type { ExperienceEntry } from "@/app/data/experience";
import type { EducationEntry } from "@/app/data/education";

interface TerminalData {
  profile: Profile;
  about: About;
  skillCategories: SkillCategory[];
  projects: Project[];
  contact: Contact;
  experience: ExperienceEntry[];
  education: EducationEntry[];
}

interface HistoryEntry {
  id: number;
  command: string;
  output: string[];
}

const COMMANDS = [
  "whoami",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
  "social",
  "resume",
  "clear",
  "help",
];

function buildOutput(rawCommand: string, data: TerminalData): string[] {
  const command = rawCommand.trim().toLowerCase();

  switch (command) {
    case "help":
      return ["Available commands:", ...COMMANDS.map((c) => `  ${c}`)];

    case "whoami":
      return [`${data.profile.fullName} — ${data.profile.designation}`];

    case "about":
      return [data.about.intro];

    case "skills":
      return data.skillCategories.flatMap((category) => [
        `${category.name}:`,
        ...category.skills.map((s) => `  ${s.name} — ${s.level}%`),
      ]);

    case "projects":
      return data.projects.map(
        (p) => `${p.name} — /projects/${p.slug}`,
      );

    case "experience":
      return data.experience.length > 0
        ? data.experience.map(
            (e) => `${e.role} @ ${e.company} (${e.duration})`,
          )
        : ["No experience listed."];

    case "education":
      return data.education.map(
        (e) => `${e.degree}, ${e.institution} (${e.duration})`,
      );

    case "contact":
      return [
        `Email: ${data.contact.email}`,
        ...(data.contact.phone ? [`Phone: ${data.contact.phone}`] : []),
        ...(data.contact.whatsapp
          ? [`WhatsApp: ${data.contact.whatsapp}`]
          : []),
      ];

    case "social":
      return data.profile.socialLinks.map(
        (link) => `${link.label}: ${link.url}`,
      );

    case "resume":
      return data.profile.resumeSrc
        ? [`Resume: ${data.profile.resumeSrc}`]
        : ["Resume isn't available yet — check back soon."];

    case "":
      return [];

    default:
      return [`command not found: ${command}`, `type 'help' to see commands`];
  }
}

export function TerminalSection(props: TerminalData) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 0,
      command: "",
      output: [
        `Welcome — type 'help' to see what you can ask.`,
      ],
    },
  ]);
  const nextId = useRef(1);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(section, {
        opacity: 0,
        y: 24,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
        },
      });
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [history]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const command = input.trim();

    if (command.toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output = buildOutput(command, props);
    setHistory((prev) => [
      ...prev,
      { id: nextId.current++, command, output },
    ]);
    setInput("");
  }

  return (
    <section ref={sectionRef} className="mx-auto w-full max-w-5xl px-6 py-16">
      <h2 className="mb-6 text-xl font-semibold tracking-tight">
        Ask My Portfolio
      </h2>

      <motion.div
        whileHover={{ scale: 1.005 }}
        transition={{ duration: 0.15 }}
        onClick={() => inputRef.current?.focus()}
        className="cursor-text overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
      >
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <span className="ml-2 font-mono text-xs text-foreground-muted">
            visitor@nadim-portfolio: ~
          </span>
        </div>

        <div
          ref={bodyRef}
          className="max-h-80 overflow-y-auto px-4 py-4 font-mono text-sm"
        >
          {history.map((entry) => (
            <div key={entry.id} className="mb-3 last:mb-0">
              {entry.command && (
                <p className="text-foreground">
                  <span className="text-accent">$</span> {entry.command}
                </p>
              )}
              {entry.output.map((line, i) => (
                <p key={i} className="whitespace-pre-wrap text-foreground-muted">
                  {line}
                </p>
              ))}
            </div>
          ))}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 text-foreground"
          >
            <span className="text-accent">$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal command input"
              placeholder="type 'help'..."
              className="flex-1 bg-transparent outline-none placeholder:text-foreground-muted/60"
            />
          </form>
        </div>
      </motion.div>
    </section>
  );
}

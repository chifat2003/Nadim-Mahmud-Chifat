"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { gsap } from "@/app/lib/gsap";
import { Typewriter } from "@/app/components/Typewriter";
import { getSkillIcon } from "@/app/lib/skillIcons";
import { getSocialIcon } from "@/app/lib/socialIcons";
import type { Profile } from "@/app/data/profile";
import type { Language } from "@/app/data/skills";

const ROLES = [
  "Fullstack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Shopify Developer",
];

const ORBIT_SKILLS = [
  "Next.js",
  "React.js",
  "Node.js",
  "MongoDB",
  "Express.js",
  "Tailwind CSS",
];

const ORBIT_RADIUS_PERCENT = 54;

const orbitPositions = ORBIT_SKILLS.map((_, i) => {
  const angle = (-90 + (360 / ORBIT_SKILLS.length) * i) * (Math.PI / 180);
  return {
    left: `${50 + ORBIT_RADIUS_PERCENT * Math.cos(angle)}%`,
    top: `${50 + ORBIT_RADIUS_PERCENT * Math.sin(angle)}%`,
  };
});

export interface HeroStats {
  publicRepos: number | null;
  skillsCount: number;
  experienceDuration: string | null;
}

export function Hero({
  profile,
  stats,
  languages,
}: {
  profile: Profile;
  stats: HeroStats;
  languages: Language[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const elements = container.querySelectorAll("[data-anim]");
      gsap.timeline({ defaults: { ease: "power2.out" } }).from(elements, {
        opacity: 0,
        y: 24,
        duration: 0.5,
        stagger: 0.12,
      });
    }, container);

    // revert() (not kill()) restores the original inline styles, so
    // interrupting the animation mid-flight never leaves elements stuck
    // at a partial opacity if this component instance gets reused by
    // Next.js's router cache on a later navigation back to this route.
    return () => {
      ctx.revert();
    };
  }, []);

  const statItems = [
    stats.publicRepos !== null && {
      label: "Public Repos",
      value: String(stats.publicRepos),
    },
    { label: "Skills", value: String(stats.skillsCount) },
    stats.experienceDuration && {
      label: "Experience",
      value: stats.experienceDuration,
    },
  ].filter((item): item is { label: string; value: string } => Boolean(item));

  return (
    <div
      ref={containerRef}
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center lg:max-w-5xl lg:flex-row-reverse lg:justify-between lg:gap-16 lg:text-left"
    >
      {profile.photoSrc && (
        <div
          data-anim
          className="relative h-64 w-64 shrink-0 lg:h-96 lg:w-96"
        >
          <div
            aria-hidden="true"
            className="hero-glow absolute inset-0 -z-10 rounded-full bg-accent/30 blur-3xl"
          />

          <div className="relative h-full w-full overflow-hidden rounded-full ring-4 ring-background">
            <Image
              src={profile.photoSrc}
              alt={profile.fullName}
              width={384}
              height={384}
              priority
              className="h-full w-full object-cover"
            />
          </div>

          <span
            className="absolute bottom-2 right-2 z-10 flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground shadow-sm lg:bottom-4 lg:right-4"
          >
            <span
              aria-hidden="true"
              className="status-dot h-2 w-2 rounded-full bg-accent"
            />
            Available
          </span>

          {ORBIT_SKILLS.map((skill, i) => {
            const Icon = getSkillIcon(skill);
            return (
              <span
                key={skill}
                title={skill}
                aria-hidden="true"
                className="orbit-badge absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface shadow-sm lg:h-11 lg:w-11"
                style={{
                  left: orbitPositions[i].left,
                  top: orbitPositions[i].top,
                  animationDelay: `${i * 0.3}s`,
                }}
              >
                {Icon && (
                  <Icon className="h-4 w-4 text-foreground-muted lg:h-5 lg:w-5" />
                )}
              </span>
            );
          })}
        </div>
      )}

      <div className="flex flex-col items-center gap-6 lg:items-start">
        <h1
          data-anim
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {profile.fullName}
        </h1>

        <p data-anim className="font-mono text-sm text-accent">
          <Typewriter words={ROLES} />
        </p>

        {profile.tagline && (
          <p data-anim className="max-w-xl text-foreground-muted">
            {profile.tagline}
          </p>
        )}

        {languages.length > 0 && (
          <ul
            data-anim
            className="flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            {languages.map((language) => (
              <li
                key={language.name}
                title={language.proficiency}
                className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs text-foreground-muted"
              >
                <span aria-hidden="true">{language.flag}</span>
                {language.name}
              </li>
            ))}
          </ul>
        )}

        {statItems.length > 0 && (
          <div
            data-anim
            className="flex items-center justify-center gap-6 lg:justify-start"
          >
            {statItems.map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col items-center gap-0.5 lg:items-start ${
                  i > 0 ? "border-l border-border pl-6" : ""
                }`}
              >
                <span className="text-xl font-semibold text-foreground">
                  {item.value}
                </span>
                <span className="text-xs text-foreground-muted">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div
          data-anim
          className="flex flex-wrap items-center justify-center gap-4 lg:justify-start"
        >
          {profile.resumeSrc ? (
            <a
              href={profile.resumeSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Resume
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Resume coming soon"
              aria-disabled="true"
              className="cursor-not-allowed rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground-muted"
            >
              Resume
            </button>
          )}
        </div>

        {profile.socialLinks.length > 0 && (
          <ul
            data-anim
            className="flex items-center justify-center gap-3 lg:justify-start"
          >
            {profile.socialLinks.map((link) => {
              const Icon = getSocialIcon(link.label);
              return (
                <li key={link.url}>
                  <motion.a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.label}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-sm transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    {Icon ? (
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    ) : (
                      <span className="text-xs font-medium">
                        {link.label}
                      </span>
                    )}
                  </motion.a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

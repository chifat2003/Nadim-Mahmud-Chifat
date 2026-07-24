"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import type { ContributionDay, GithubStats } from "@/app/lib/github";

const LEVEL_CLASSES: Record<ContributionDay["level"], string> = {
  0: "bg-background",
  1: "bg-accent/25",
  2: "bg-accent/50",
  3: "bg-accent/75",
  4: "bg-accent",
};

function groupIntoWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];

  const weeks: (ContributionDay | null)[][] = [];
  let currentWeek: (ContributionDay | null)[] = [];

  const firstDayOfWeek = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  for (let i = 0; i < firstDayOfWeek; i++) currentWeek.push(null);

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  return weeks;
}

export function GithubActivity({
  stats,
  contributions,
}: {
  stats: GithubStats;
  contributions: { totalLastYear: number; days: ContributionDay[] } | null;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const weeks = useMemo(
    () => groupIntoWeeks(contributions?.days ?? []),
    [contributions],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(container.querySelectorAll("[data-github-anim]"), {
        opacity: 0,
        y: 24,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
        },
      });
    }, container);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight">
          GitHub Activity
        </h2>
        <a
          href={stats.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-accent transition-opacity hover:opacity-80"
        >
          @{stats.username} &rarr;
        </a>
      </div>

      <div ref={containerRef} className="flex flex-col gap-8">
        <div data-github-anim className="grid grid-cols-3 gap-4">
          <div className="rounded-2xl border border-border bg-surface p-4 text-center">
            <p className="text-2xl font-semibold">{stats.publicRepos}</p>
            <p className="text-xs text-foreground-muted">Public Repos</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4 text-center">
            <p className="text-2xl font-semibold">{stats.followers}</p>
            <p className="text-xs text-foreground-muted">Followers</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4 text-center">
            <p className="text-2xl font-semibold">{stats.totalStars}</p>
            <p className="text-xs text-foreground-muted">Stars Earned</p>
          </div>
        </div>

        {weeks.length > 0 && (
          <div
            data-github-anim
            className="overflow-x-auto scrollbar-none"
          >
            <div className="mb-2 text-xs text-foreground-muted">
              {contributions?.totalLastYear ?? 0} contributions in the last
              year
            </div>
            <div className="flex w-max gap-1">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((day, dayIndex) =>
                    day ? (
                      <div
                        key={day.date}
                        title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                        className={`h-2.5 w-2.5 rounded-sm ${LEVEL_CLASSES[day.level]}`}
                      />
                    ) : (
                      <div
                        key={dayIndex}
                        className="h-2.5 w-2.5 rounded-sm bg-transparent"
                      />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

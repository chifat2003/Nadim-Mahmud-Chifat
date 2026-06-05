"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/app/lib/gsap";
import type { Profile } from "@/app/data/profile";

export function Hero({ profile }: { profile: Profile }) {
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

  return (
    <div
      ref={containerRef}
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center"
    >
      {profile.photoSrc && (
        <div data-anim className="overflow-hidden rounded-full">
          <Image
            src={profile.photoSrc}
            alt={profile.fullName}
            width={224}
            height={224}
            priority
            className="h-56 w-56 object-cover"
          />
        </div>
      )}

      <h1 data-anim className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {profile.fullName}
      </h1>

      <p data-anim className="font-mono text-sm text-accent">
        {profile.designation}
      </p>

      {profile.tagline && (
        <p data-anim className="max-w-xl text-foreground-muted">
          {profile.tagline}
        </p>
      )}

      <div data-anim className="flex flex-wrap items-center justify-center gap-4">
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
        <ul data-anim className="flex items-center gap-4">
          {profile.socialLinks.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground-muted transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

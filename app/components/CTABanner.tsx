"use client";

import Link from "next/link";
import { motion } from "motion/react";

export function CTABanner() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface px-6 py-12 text-center">
        <h2 className="text-xl font-semibold tracking-tight">
          Let&apos;s work together
        </h2>
        <p className="max-w-md text-foreground-muted">
          Have a project in mind or just want to say hi? I&apos;d love to hear
          from you.
        </p>
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15 }}
        >
          <Link
            href="/contact"
            className="inline-block rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

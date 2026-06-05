"use client";

import { motion } from "motion/react";
import { profile } from "@/app/data/profile";
import { contact } from "@/app/data/contact";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-foreground-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {year} {profile?.fullName ?? "Nadim Mahmud Chifat"}
        </p>

        {profile?.socialLinks && profile.socialLinks.length > 0 && (
          <ul className="flex items-center gap-4">
            {profile.socialLinks.map((link) => (
              <li key={link.url}>
                <motion.a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="inline-block hover:text-accent"
                >
                  {link.label}
                </motion.a>
              </li>
            ))}
          </ul>
        )}

        {contact?.email && (
          <motion.a
            href={`mailto:${contact.email}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="inline-block hover:text-accent"
          >
            {contact.email}
          </motion.a>
        )}
      </div>
    </footer>
  );
}

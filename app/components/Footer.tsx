"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { profile } from "@/app/data/profile";
import { contact } from "@/app/data/contact";
import { getSocialIcon } from "@/app/lib/socialIcons";

interface NavItem {
  label: string;
  href: string;
}

export function Footer({ navItems }: { navItems: NavItem[] }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-mono text-lg font-semibold text-foreground">
              {profile.fullName}
            </p>
            <p className="mt-2 text-sm text-foreground-muted">
              {profile.designation}
            </p>
            {contact.address && (
              <p className="mt-4 text-sm text-foreground-muted">
                {contact.address}
              </p>
            )}
          </div>

          <div>
            <p className="mb-3 font-mono text-sm text-foreground-muted">
              Quick Links
            </p>
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-sm text-foreground-muted">
              Contact
            </p>
            <ul className="flex flex-col gap-2">
              {contact.email && (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm text-foreground-muted transition-colors hover:text-accent"
                  >
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="text-sm text-foreground-muted transition-colors hover:text-accent"
                  >
                    {contact.phone}
                  </a>
                </li>
              )}
            </ul>

            {profile.socialLinks.length > 0 && (
              <ul className="mt-4 flex items-center gap-3">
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
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
                      >
                        {Icon ? (
                          <Icon aria-hidden="true" className="h-4 w-4" />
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

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-foreground-muted">
          &copy; {year} {profile.fullName}
        </div>
      </div>
    </footer>
  );
}

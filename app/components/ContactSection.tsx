"use client";

import { motion } from "motion/react";
import type { Contact } from "@/app/data/contact";
import type { SocialLink } from "@/app/data/profile";
import { getSocialIcon } from "@/app/lib/socialIcons";

interface ContactMethod {
  label: string;
  value: string;
  href: string;
}

export function ContactSection({
  contact,
  socialLinks,
}: {
  contact: Contact;
  socialLinks: SocialLink[];
}) {
  const methods: ContactMethod[] = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    ...(contact.phone
      ? [
          {
            label: "Phone",
            value: contact.phone,
            href: `tel:${contact.phone.replace(/\s+/g, "")}`,
          },
        ]
      : []),
    ...(contact.whatsapp
      ? [
          {
            label: "WhatsApp",
            value: contact.whatsapp,
            href: `https://wa.me/${contact.whatsapp.replace(/[^\d]/g, "")}`,
          },
        ]
      : []),
  ];

  return (
    <div className="flex flex-col gap-8">
      {contact.intro && (
        <p className="max-w-2xl leading-relaxed text-foreground-muted">
          {contact.intro}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {methods.map((method) => (
          <motion.a
            key={method.label}
            href={method.href}
            target={method.label === "WhatsApp" ? "_blank" : undefined}
            rel={
              method.label === "WhatsApp" ? "noopener noreferrer" : undefined
            }
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6"
          >
            <div>
              <p className="font-mono text-sm text-foreground-muted">
                {method.label}
              </p>
              <p className="mt-1 text-lg text-foreground">{method.value}</p>
            </div>
            <span className="self-end text-accent">&rarr;</span>
          </motion.a>
        ))}

        {socialLinks.length > 0 && (
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6">
            <p className="font-mono text-sm text-foreground-muted">
              Find me elsewhere
            </p>
            <ul className="flex items-center gap-3">
              {socialLinks.map((link) => {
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
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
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
          </div>
        )}
      </div>
    </div>
  );
}

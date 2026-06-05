"use client";

import { motion } from "motion/react";
import type { Contact } from "@/app/data/contact";

interface ContactMethod {
  label: string;
  value: string;
  href: string;
}

export function ContactSection({ contact }: { contact: Contact }) {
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
    <div className="flex flex-col gap-4">
      {methods.map((method) => (
        <motion.a
          key={method.label}
          href={method.href}
          target={method.label === "WhatsApp" ? "_blank" : undefined}
          rel={method.label === "WhatsApp" ? "noopener noreferrer" : undefined}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className="flex items-center justify-between rounded-2xl border border-border bg-surface p-6"
        >
          <div>
            <p className="font-mono text-sm text-foreground-muted">
              {method.label}
            </p>
            <p className="mt-1 text-lg text-foreground">{method.value}</p>
          </div>
          <span className="text-accent">&rarr;</span>
        </motion.a>
      ))}
    </div>
  );
}

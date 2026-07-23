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
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {contact?.email && (
          <a href={`mailto:${contact.email}`} className="hover:text-accent">
            {contact.email}
          </a>
        )}
      </div>
    </footer>
  );
}

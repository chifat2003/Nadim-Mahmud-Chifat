"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { adminApi } from "@/app/lib/adminApi";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";
  const [status, setStatus] = useState<"checking" | "authed" | "guest">("checking");
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  useEffect(() => {
    if (isLoginPage) return;
    adminApi
      .me()
      .then((admin) => {
        setAdminEmail(admin.email);
        setStatus("authed");
      })
      .catch(() => {
        setStatus("guest");
        router.replace("/admin/login");
      });
  }, [isLoginPage, router]);

  if (isLoginPage) return <>{children}</>;

  if (status !== "authed") {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-foreground-muted">
        Checking session...
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <nav className="flex flex-wrap gap-2 text-sm">
          <AdminNavLink href="/admin" pathname={pathname}>
            Dashboard
          </AdminNavLink>
          <AdminNavLink href="/admin/projects" pathname={pathname}>
            Projects
          </AdminNavLink>
          <AdminNavLink href="/admin/blog" pathname={pathname}>
            Blog
          </AdminNavLink>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          {adminEmail && (
            <span className="rounded-full border border-border px-3 py-1 text-xs text-foreground-muted">
              {adminEmail}
            </span>
          )}
          <button
            onClick={async () => {
              await adminApi.logout();
              setAdminEmail(null);
              setStatus("guest");
              router.push("/admin/login");
            }}
            className="rounded-lg border border-border px-3 py-1.5 text-sm text-foreground-muted hover:border-accent hover:text-accent"
          >
            Log out
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}

function AdminNavLink({
  href,
  pathname,
  children,
}: {
  href: string;
  pathname: string;
  children: React.ReactNode;
}) {
  const active = href === "/admin" ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`rounded-lg px-3 py-1.5 transition-colors ${
        active
          ? "bg-accent text-accent-foreground"
          : "text-foreground-muted hover:bg-surface hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}

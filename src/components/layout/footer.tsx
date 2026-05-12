import Link from "next/link";
import { Instagram, Mail } from "lucide-react";

import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-shell flex flex-col gap-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. Fotografia por {siteConfig.photographer}.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-medium text-foreground transition hover:text-primary"
          >
            <Instagram className="h-4 w-4" />
            Instagram
          </Link>
          <Link
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex items-center gap-2 font-medium text-foreground transition hover:text-primary"
          >
            <Mail className="h-4 w-4" />
            E-mail
          </Link>
        </div>
      </div>
    </footer>
  );
}

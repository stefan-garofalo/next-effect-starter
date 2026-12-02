import Link from "next/link";
import type { ReactNode } from "react";
import { Suspense, use } from "react";
import type { SiteHeader as SiteHeaderDoc } from "@/entities/site";
import type { Dictionary } from "@/modules/i18n";
import { MobileMenu } from "./mobile-menu";

interface SiteHeaderProps {
  appName: string;
  header: Promise<SiteHeaderDoc>;
  labels: Dictionary["common"]["menu"];
  // Controls the shell places beside the navigation (search, theme toggle).
  actions: ReactNode;
}

interface NavProps {
  header: Promise<SiteHeaderDoc>;
  label: string;
}

const DesktopNav = ({ header, label }: NavProps) => (
  <nav aria-label={label} className="mr-2 hidden md:block">
    <ul className="flex items-center gap-6 text-sm">
      {use(header).nav.map((link) => (
        <li key={link.href}>
          <a
            className="text-muted-foreground transition-colors hover:text-foreground"
            href={link.href}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

interface MobileNavProps {
  header: Promise<SiteHeaderDoc>;
  labels: Dictionary["common"]["menu"];
}

const MobileNav = ({ header, labels }: MobileNavProps) => {
  const { nav: links } = use(header);
  return links.length > 0 ? <MobileMenu labels={labels} links={links} /> : null;
};

// Sticky bar. The shell and the actions are static; each part that reads the
// header navigation waits in its own Suspense boundary.
export const SiteHeader = ({ appName, header, labels, actions }: SiteHeaderProps) => (
  <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
    <div className="container flex h-16 items-center justify-between gap-6">
      <Link className="font-semibold tracking-tight" href="/">
        {appName}
      </Link>
      <div className="flex items-center gap-1">
        <Suspense fallback={null}>
          <DesktopNav header={header} label={labels.title} />
        </Suspense>
        {actions}
        <Suspense fallback={null}>
          <MobileNav header={header} labels={labels} />
        </Suspense>
      </div>
    </div>
  </header>
);

import { Suspense, use } from "react";
import type { SiteFooter as SiteFooterDoc } from "@/entities/site";

interface SiteFooterProps {
  appName: string;
  footer: Promise<SiteFooterDoc>;
}

const FooterContent = ({ appName, footer }: SiteFooterProps) => {
  const { note, links } = use(footer);
  return (
    <>
      <p>{note ?? appName}</p>
      {links.length > 0 ? (
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <a className="hover:text-foreground" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
};

export const SiteFooter = ({ appName, footer }: SiteFooterProps) => (
  <footer className="border-t">
    <div className="container flex flex-col gap-4 py-8 text-muted-foreground text-sm md:flex-row md:items-center md:justify-between">
      <Suspense fallback={<p>{appName}</p>}>
        <FooterContent appName={appName} footer={footer} />
      </Suspense>
    </div>
  </footer>
);

import { ButtonLink } from "@/ui/button-link";
import type { BlockProps } from "./types";

// The page opening: the h1, its intro and up to two links.
export const HeroBlock = ({ block }: BlockProps<"hero">) => {
  const links = (block.links ?? []).filter((link) => link.label !== "" && link.href !== "");

  return (
    <section className="container py-16 md:py-24">
      <h1 className="max-w-3xl text-balance font-semibold text-4xl tracking-tight md:text-5xl">
        {block.title}
      </h1>
      {block.body === undefined || block.body === "" ? null : (
        <p className="mt-6 max-w-prose text-lg text-muted-foreground">{block.body}</p>
      )}
      {links.length > 0 ? (
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map((link, index) => (
            <ButtonLink
              href={link.href}
              key={link.href}
              size="lg"
              variant={index === 0 ? "default" : "outline"}
            >
              {link.label}
            </ButtonLink>
          ))}
        </div>
      ) : null}
    </section>
  );
};

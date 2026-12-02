import type { BlockProps } from "./types";

// A text section. Opening the page, its title is the h1.
export const ContentBlock = ({ block, first }: BlockProps<"content">) => {
  const Heading = first ? "h1" : "h2";
  return (
    <section className="container py-12 md:py-16" id={block.anchor}>
      {block.title === undefined || block.title === "" ? null : (
        <Heading className="text-balance font-semibold text-3xl tracking-tight">
          {block.title}
        </Heading>
      )}
      <div className="mt-6 grid max-w-prose gap-4 text-muted-foreground">
        {block.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
};

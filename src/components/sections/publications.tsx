import { DitherRule } from "@/components/dither-rule";
import { profile } from "../../../content/profile";

type Publication = {
  title: string;
  url: string;
  when: string;
  context?: string;
};

const publications: readonly Publication[] = profile.publications;

export function Publications() {
  return (
    <section id="publications" className="scroll-mt-16 pb-16">
      <DitherRule className="mb-16" />
      <h2 className="font-mono text-xs text-muted-foreground">Publications</h2>
      <ul className="mt-8 space-y-6">
        {publications.map((paper) => (
          <li key={paper.url}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <h3 className="font-display text-xl tracking-tight">
                <a href={paper.url} className="link" target="_blank" rel="noreferrer">
                  {paper.title}
                </a>
              </h3>
              <p className="shrink-0 text-sm text-muted-foreground">{paper.when}</p>
            </div>
            {paper.context && (
              <p className="mt-1 text-sm text-muted-foreground">{paper.context}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

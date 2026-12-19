import type { Headline } from "@/types/portfolio-types";

export function HeadlineText({ headline }: { headline: Headline }) {
  return (
    <>
      {headline.plain} <span className="text-gradient">{headline.highlight}</span>
    </>
  );
}

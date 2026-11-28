import type { ElementType } from "react";

/**
 * Splits text into masked words for the reveal animation.
 * Words (not letters) are the unit, so Arabic letters stay joined.
 * Use "\n" in `text` for a forced line break.
 */
export function Words({
  text,
  as: Tag = "span",
  className = "",
  delay,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  const lines = text.split("\n");
  return (
    <Tag className={className} data-words data-delay={delay} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(" ").map((word, wi) => (
            <span key={wi}>
              <span className="w">
                <span className="wi">{word}</span>
              </span>{" "}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

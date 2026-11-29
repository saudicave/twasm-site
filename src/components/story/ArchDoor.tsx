import { ViewTransition, type ReactNode } from "react";

/**
 * The arch as a door. Every picture of a project that leads into it (on the home page,
 * the works index, a service chapter, the "next world" card) and the opening of the
 * project page itself carry the same name, so the browser carries one image across
 * the navigation: the card's arch widens into the world, and going back closes it again.
 */
export function ArchDoor({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition name={`work-${slug}`} share="arch-door" default="none">
      {children}
    </ViewTransition>
  );
}

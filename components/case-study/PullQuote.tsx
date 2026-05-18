import type { ReactNode } from "react";

interface PullQuoteProps {
  children: ReactNode;
  attribution?: string;
}

export default function PullQuote({ children, attribution }: PullQuoteProps) {
  return (
    <figure className="mx-auto my-8 max-w-2xl md:my-12">
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 -top-6 select-none text-6xl leading-none text-sage-500 md:-left-5 md:-top-8 md:text-7xl"
        >
          &ldquo;
        </span>
        <blockquote className="relative text-2xl italic leading-relaxed text-neutral-900 md:text-3xl">
          {children}
        </blockquote>
      </div>
      {attribution && (
        <figcaption className="mt-4 text-sm not-italic text-neutral-500">
          — {attribution}
        </figcaption>
      )}
    </figure>
  );
}

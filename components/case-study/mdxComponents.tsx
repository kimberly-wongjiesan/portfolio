/* eslint-disable @next/next/no-img-element -- MDX images render via <img> on
   purpose; sizes are unknown at compile time so next/image's required
   width/height props would force per-image manifest work. Revisit when we
   add image optimization. */

import type { ComponentPropsWithoutRef } from "react";
import FunnelImprovement from "./FunnelImprovement";
import PivotTimeline from "./PivotTimeline";
import PullQuote from "./PullQuote";
import Stat from "./Stat";

function MdxImg({
  src,
  alt,
  ...rest
}: ComponentPropsWithoutRef<"img">) {
  return (
    <img
      src={typeof src === "string" ? src : ""}
      alt={alt ?? ""}
      className="my-10 w-full rounded-sm"
      {...rest}
    />
  );
}

export const caseStudyMdxComponents = {
  Stat,
  PullQuote,
  FunnelImprovement,
  PivotTimeline,

  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mt-20 mb-6 text-3xl font-medium tracking-tight text-foreground md:text-4xl"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-12 mb-4 text-xl font-medium text-foreground md:text-2xl"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="my-6 leading-relaxed" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="my-6 list-disc space-y-2 pl-6 marker:text-foreground-meta"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="my-6 list-decimal space-y-2 pl-6 marker:text-foreground-meta"
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="pl-2 leading-relaxed" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-medium text-foreground" {...props} />
  ),
  em: (props: ComponentPropsWithoutRef<"em">) => (
    <em className="italic" {...props} />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a
      className="text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
      {...props}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-8 border-l-2 border-foreground/20 pl-6 italic text-foreground-secondary [&>p]:my-2"
      {...props}
    />
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr className="my-16 border-foreground/10" {...props} />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded bg-foreground/[0.06] px-1.5 py-0.5 text-[0.9em] font-normal text-foreground"
      {...props}
    />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="-mx-6 my-10 overflow-x-auto px-6">
      <table className="w-full border-collapse text-base" {...props} />
    </div>
  ),
  thead: (props: ComponentPropsWithoutRef<"thead">) => (
    <thead className="border-b border-foreground/20" {...props} />
  ),
  tbody: (props: ComponentPropsWithoutRef<"tbody">) => (
    <tbody className="divide-y divide-foreground/10" {...props} />
  ),
  tr: (props: ComponentPropsWithoutRef<"tr">) => <tr {...props} />,
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      className="py-3 pr-6 text-left text-sm font-medium tracking-wide text-foreground"
      {...props}
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td
      className="py-3 pr-6 align-top tabular-nums text-foreground-secondary"
      {...props}
    />
  ),
  img: MdxImg,
};

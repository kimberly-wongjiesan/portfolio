import Link from "next/link";

export default function Nav() {
  return (
    <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-8">
      <Link
        href="/"
        className="text-base text-foreground transition-opacity hover:opacity-60"
      >
        Kimberly Wong
      </Link>
      <nav className="flex gap-6 text-sm text-foreground-secondary">
        <Link href="/work" className="transition-colors hover:text-foreground">
          Work
        </Link>
        <Link href="/about" className="transition-colors hover:text-foreground">
          About
        </Link>
        <Link href="/now" className="transition-colors hover:text-foreground">
          Now
        </Link>
      </nav>
    </header>
  );
}

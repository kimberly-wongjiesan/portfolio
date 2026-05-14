export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-3xl flex-col gap-4 px-6 py-12 text-sm text-foreground-meta sm:flex-row sm:items-center sm:justify-between">
      <p>© Kimberly Wong 2026</p>
      <div className="flex gap-6">
        <a
          href="https://github.com/kimberly-wongjiesan"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-foreground"
        >
          GitHub
        </a>
        <a href="#" className="transition-colors hover:text-foreground">
          LinkedIn
        </a>
        <a
          href="mailto:jiesan0122@gmail.com"
          className="transition-colors hover:text-foreground"
        >
          Email
        </a>
      </div>
    </footer>
  );
}

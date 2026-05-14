import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-32 md:py-40">
      <p className="mb-4 text-xs uppercase tracking-wide text-foreground-meta">
        404
      </p>
      <h1 className="mb-6 text-4xl font-medium leading-tight tracking-tight text-foreground md:text-6xl">
        這頁還沒有東西。
      </h1>
      <p className="mb-12 max-w-xl text-base leading-relaxed text-foreground-secondary">
        頁面不存在,或還沒寫好。如果你是從某個 link
        連過來的,可能那個 link 已經失效。
      </p>
      <Link
        href="/"
        className="inline-block text-sm text-foreground underline-offset-4 hover:underline"
      >
        ← 回首頁
      </Link>
    </main>
  );
}

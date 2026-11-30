import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-15 px-6 py-12 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        前端實作題｜一套版型，兩家店
      </h1>
      <nav
        aria-label="示範店家"
        className="flex flex-col gap-8 text-lg font-medium sm:flex-row sm:gap-15"
      >
        <Link
          href="/cafe"
          className="inline-flex items-center justify-center rounded-xl bg-amber-600 px-6 py-3 text-white shadow-sm transition-colors hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
        >
          查看咖啡店
        </Link>
        <Link
          href="/plumber"
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-white shadow-sm transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          查看水電行
        </Link>
      </nav>
    </main>
  );
}

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-white px-6 py-24">
      <main className="flex max-w-2xl flex-col items-center text-center">
        <h1 className="text-6xl font-semibold tracking-tight text-neutral-900 sm:text-7xl">
          Harness
        </h1>

        <div className="mt-10 space-y-3">
          <p className="text-xl font-medium text-neutral-800 sm:text-2xl">
            Predictable local logistics.
          </p>
          <p className="max-w-lg text-base leading-relaxed text-neutral-600 sm:text-lg">
            AI-powered route assessment for distributors and delivery
            operations.
          </p>
        </div>

        <div className="mt-14 flex flex-col items-center gap-5">
          <Link
            href="/assessment"
            className="rounded-md bg-neutral-900 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Start Route Assessment
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
            No cleanup required. Upload the data you already have.
          </p>
        </div>
      </main>
    </div>
  );
}

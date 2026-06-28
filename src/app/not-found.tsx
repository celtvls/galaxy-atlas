import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-4xl place-items-center px-4 py-12 text-center sm:px-6 lg:px-8">
      <div className="cosmic-panel rounded-lg p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-200">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">Object outside the mapped sky</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          This page is not in the current Galaxy Atlas catalog.
        </p>
        <Link
          href="/atlas"
          className="focus-ring mt-6 inline-flex rounded-lg border border-cyan-300/45 bg-cyan-300/12 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/18"
        >
          Return to atlas
        </Link>
      </div>
    </div>
  );
}

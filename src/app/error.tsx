"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-4xl place-items-center px-4 py-12 text-center sm:px-6 lg:px-8">
      <div className="cosmic-panel rounded-lg p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-200">Signal interrupted</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">Something went wrong</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          The atlas could not render this sector. You can retry without leaving the page.
        </p>
        <button
          type="button"
          onClick={reset}
          className="focus-ring mt-6 rounded-lg border border-cyan-300/45 bg-cyan-300/12 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/18"
        >
          Retry
        </button>
      </div>
    </div>
  );
}

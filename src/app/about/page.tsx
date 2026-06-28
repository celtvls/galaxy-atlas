import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="cosmic-panel rounded-lg p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">About the project</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Galaxy Atlas</h1>
        <div className="mt-6 space-y-5 text-base leading-8 text-slate-300">
          <p>
            Galaxy Atlas is an educational science-popular project for exploring space objects through a clean,
            interactive web interface. It is designed as a foundation for a larger atlas with richer datasets,
            visualizations, and observation tools.
          </p>
          <p>
            The current version stores data locally in TypeScript files. Some values are approximate or demonstrational,
            especially where measurements are complex, variable, or depend on observing conditions.
          </p>
          <p>
            Future versions can replace or enrich the local records with NASA, ESA, or other public astronomy APIs
            without changing the main page structure.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          ["Local data", "Objects, events, and quiz questions live in structured files for easy replacement."],
          ["Scientific tone", "The content is written like a compact public science guide, not a placeholder page."],
          ["Ready to expand", "The atlas can grow with real imagery, API sync, timelines, and deeper comparison tools."]
        ].map(([title, text]) => (
          <section key={title} className="cosmic-panel rounded-lg p-5">
            <h2 className="text-lg font-semibold text-white">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
          </section>
        ))}
      </div>

      <Link
        href="/atlas"
        className="focus-ring mt-8 inline-flex rounded-lg border border-cyan-300/45 bg-cyan-300/12 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/18"
      >
        Explore the atlas
      </Link>
    </div>
  );
}

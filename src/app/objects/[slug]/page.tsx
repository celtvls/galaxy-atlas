import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getObjectBySlug, spaceObjects } from "@/data/objects";

interface ObjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return spaceObjects.map((object) => ({ slug: object.slug }));
}

export async function generateMetadata({ params }: ObjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const object = getObjectBySlug(slug);

  if (!object) {
    return {
      title: "Object not found"
    };
  }

  return {
    title: object.name,
    description: object.shortDescription
  };
}

export default async function ObjectPage({ params }: ObjectPageProps) {
  const { slug } = await params;
  const object = getObjectBySlug(slug);

  if (!object) {
    notFound();
  }

  const facts = [
    ["Distance from Earth", object.distanceFromEarth],
    ["Diameter", object.diameter],
    ["Mass", object.mass],
    ["Temperature", object.temperature],
    ["Discovery", object.discoveryYear],
    ["Constellation", object.constellation]
  ];

  return (
    <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/atlas"
        className="focus-ring inline-flex rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-white"
      >
        Back to atlas
      </Link>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div
          className="cosmic-panel relative min-h-[28rem] overflow-hidden rounded-lg p-6"
          style={{
            background: `linear-gradient(140deg, ${object.color}2b, rgba(15,23,42,0.9) 42%, rgba(3,7,18,0.96))`
          }}
        >
          <div className="star-field absolute inset-0 opacity-30" />
          <div className="relative flex h-full min-h-[24rem] flex-col justify-between rounded-lg border border-white/10 bg-black/10 p-5">
            <div>
              <span
                className="inline-flex rounded-md border px-3 py-1 text-sm font-semibold"
                style={{ borderColor: `${object.color}80`, color: object.color, backgroundColor: `${object.color}18` }}
              >
                {object.type}
              </span>
              <h1 className="mt-5 text-4xl font-semibold text-white sm:text-6xl">{object.name}</h1>
            </div>
            <div className="relative mx-auto h-56 w-56 max-w-full rounded-full border border-white/20">
              <div
                className="absolute inset-10 rounded-full shadow-glow"
                style={{
                  background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.82), ${object.color} 28%, rgba(3,7,18,0.94) 72%)`
                }}
              />
              <div className="absolute inset-0 rounded-full border border-cyan-200/15" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="cosmic-panel rounded-lg p-6">
            <p className="text-base leading-8 text-slate-300">{object.description}</p>
          </div>

          <section className="cosmic-panel rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white">Facts</h2>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</dt>
                  <dd className="mt-2 text-sm text-slate-100">{value || "Unknown"}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <section className="cosmic-panel rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white">Why it matters</h2>
          <p className="mt-4 text-sm leading-7 text-slate-400">{object.whyItMatters}</p>
        </section>

        <section className="cosmic-panel rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white">Quick facts</h2>
          <ul className="mt-4 grid gap-3">
            {object.quickFacts.map((fact) => (
              <li key={fact} className="rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-slate-300">
                {fact}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}

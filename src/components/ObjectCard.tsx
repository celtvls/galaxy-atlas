import Link from "next/link";
import type { SpaceObject } from "@/types/space";

interface ObjectCardProps {
  object: SpaceObject;
}

export function ObjectCard({ object }: ObjectCardProps) {
  return (
    <Link
      href={`/objects/${object.slug}`}
      className="group cosmic-panel flex h-full flex-col overflow-hidden rounded-lg transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-glow"
    >
      <div
        className="relative h-36 overflow-hidden"
        style={{
          background: `radial-gradient(circle at 30% 34%, ${object.color} 0 6%, transparent 18%), radial-gradient(circle at 70% 10%, rgba(255,255,255,0.42), transparent 8%), linear-gradient(135deg, ${object.color}33, rgba(15,23,42,0.95) 52%, rgba(3,7,18,1))`
        }}
      >
        <div className="star-field absolute inset-0 opacity-35" />
        <div className="absolute bottom-4 right-5 h-16 w-16 rounded-full border border-white/25 bg-black/20 blur-[0.2px] transition duration-300 group-hover:scale-110" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold text-white">{object.name}</h3>
          <span
            className="shrink-0 rounded-md border px-2.5 py-1 text-xs font-semibold"
            style={{ borderColor: `${object.color}80`, color: object.color, backgroundColor: `${object.color}16` }}
          >
            {object.type}
          </span>
        </div>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{object.shortDescription}</p>
        <div className="mt-5 grid gap-2 border-t border-white/10 pt-4 text-sm text-slate-300">
          <div className="flex justify-between gap-3">
            <span className="text-slate-500">Distance</span>
            <span className="text-right">{object.distanceFromEarth}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-500">Size</span>
            <span className="text-right">{object.diameter}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

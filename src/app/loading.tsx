export default function Loading() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-4xl place-items-center px-4 py-12 text-center sm:px-6 lg:px-8">
      <div className="cosmic-panel rounded-lg p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Loading</p>
        <p className="mt-4 text-2xl font-semibold text-white">Charting the next sector</p>
        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-cyan-300" />
        </div>
      </div>
    </div>
  );
}

export function CosmicBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      <div className="absolute inset-0 bg-radial-grid" />
      <div className="star-field absolute inset-0 opacity-35" />
      <div className="absolute left-0 top-20 h-32 w-full -rotate-6 bg-gradient-to-r from-transparent via-cyan-300/10 to-transparent blur-3xl" />
      <div className="absolute bottom-28 right-0 h-28 w-full rotate-6 bg-gradient-to-r from-transparent via-violet-400/10 to-transparent blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/25 to-transparent" />
    </div>
  );
}

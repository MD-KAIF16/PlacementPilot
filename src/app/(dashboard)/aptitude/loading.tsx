export default function Loading() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 max-w-5xl mx-auto">
      <div className="text-center space-y-4 pt-8 flex flex-col items-center">
        <div className="h-12 w-64 bg-white/10 animate-pulse rounded-2xl" />
        <div className="h-6 w-96 bg-white/5 animate-pulse rounded-xl" />
      </div>

      <div className="grid gap-4 md:grid-cols-4 mt-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-card h-32 rounded-2xl border border-white/5 bg-white/5 animate-pulse" />
        ))}
      </div>

      <div className="mt-16 space-y-16 pl-2 md:pl-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-full bg-white/10 animate-pulse shrink-0" />
            <div className="flex-1 space-y-6">
              <div>
                <div className="h-8 w-48 bg-white/10 animate-pulse rounded-xl" />
                <div className="h-4 w-32 bg-white/5 animate-pulse rounded-lg mt-2" />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {[...Array(4)].map((_, j) => (
                  <div key={j} className="h-20 bg-white/5 animate-pulse rounded-2xl border border-white/5" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="h-10 w-48 bg-white/10 animate-pulse rounded-xl" />
          <div className="h-5 w-64 bg-white/5 animate-pulse rounded-lg mt-2" />
        </div>
        <div className="flex gap-4">
          <div className="h-10 w-24 bg-white/10 animate-pulse rounded-xl" />
          <div className="h-10 w-24 bg-white/10 animate-pulse rounded-xl" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-card h-24 rounded-2xl border border-white/5 bg-white/5 animate-pulse" />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <div className="h-10 flex-1 bg-white/5 border border-white/10 rounded-xl animate-pulse" />
        <div className="h-10 w-32 bg-white/5 border border-white/10 rounded-xl animate-pulse" />
        <div className="h-10 w-32 bg-white/5 border border-white/10 rounded-xl animate-pulse" />
      </div>

      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="glass-card h-20 rounded-2xl border border-white/5 bg-white/5 animate-pulse" />
        ))}
      </div>
    </div>
  );
}

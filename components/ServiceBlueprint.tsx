interface ServiceBlueprintProps {
  variant: 'licensing' | 'scouting' | 'training';
}

export default function ServiceBlueprint({ variant }: ServiceBlueprintProps) {
  if (variant === 'licensing') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#080808] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-48"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(52,120,229,0.14),transparent_65%)]" />
        <div className="relative flex w-3/4 max-w-[260px] items-center justify-between">
          <div className="h-16 w-16 border border-white/25 bg-black/80 transition-transform duration-200 ease-out group-hover:translate-x-2" />
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/30 via-[#3478E5] to-white/30" />
          <div className="h-16 w-16 rotate-45 border border-[#3478E5]/70 bg-black/80 transition-transform duration-200 ease-out group-hover:-translate-x-2 group-hover:rotate-90" />
        </div>
        <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.08em] text-[#8A8A8A]">
          Knowledge Exchange Schematic
        </span>
      </div>
    );
  }

  if (variant === 'scouting') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#080808] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-48"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(52,120,229,0.12),transparent_68%)]" />
        <div className="relative flex h-32 w-32 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-white/12 transition-transform duration-200 ease-out group-hover:scale-105" />
          <span className="absolute inset-4 rounded-full border border-white/18 transition-transform duration-200 ease-out group-hover:scale-108" />
          <span className="absolute inset-9 rounded-full border border-[#3478E5]/65 transition-transform duration-200 ease-out group-hover:scale-95" />
          <span className="absolute h-[1px] w-full bg-white/10" />
          <span className="absolute h-full w-[1px] bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3478E5]" />
        </div>
        <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.08em] text-[#8A8A8A]">
          Emerging Landscape Scan
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#080808] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-48"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(52,120,229,0.14),transparent_62%)]" />
      <div className="relative flex h-24 w-48 items-end justify-between gap-2.5">
        <div className="h-8 flex-1 origin-bottom border border-white/15 bg-white/[0.03] transition-transform duration-200 ease-out group-hover:scale-y-110" />
        <div className="h-12 flex-1 origin-bottom border border-white/20 bg-white/[0.05] transition-transform duration-200 ease-out group-hover:scale-y-110" />
        <div className="h-16 flex-1 origin-bottom border border-[#3478E5]/55 bg-[#3478E5]/10 transition-transform duration-200 ease-out group-hover:scale-y-110" />
        <div className="h-24 flex-1 origin-bottom border border-white/35 bg-white/[0.08] transition-transform duration-200 ease-out group-hover:scale-y-105" />
      </div>
      <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.08em] text-[#8A8A8A]">
        Capability Progression
      </span>
    </div>
  );
}

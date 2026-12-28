interface ServiceBlueprintProps {
  variant: 'licensing' | 'scouting' | 'training';
}

/**
 * Abstract service schematics drawn from theme tokens so they work in
 * light and dark mode. Decorative (aria-hidden) with captions as real text.
 */
export default function ServiceBlueprint({ variant }: ServiceBlueprintProps) {
  if (variant === 'licensing') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-md border border-separator bg-bg-2 sm:h-48"
      >
        <div className="relative flex w-3/4 max-w-[260px] items-center justify-between">
          <div className="h-16 w-16 rounded-sm border border-label-3 bg-fill-2" />
          <div className="h-[2px] flex-1 bg-accent" />
          <div className="h-16 w-16 rotate-45 rounded-sm border border-accent bg-fill-2" />
        </div>
        <span className="absolute bottom-3 left-4 text-[0.75rem] text-label-2">
          Knowledge Exchange Schematic
        </span>
      </div>
    );
  }

  if (variant === 'scouting') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-md border border-separator bg-bg-2 sm:h-48"
      >
        <div className="relative flex h-32 w-32 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-label-3" />
          <span className="absolute inset-4 rounded-full border border-label-3" />
          <span className="absolute inset-9 rounded-full border border-accent" />
          <span className="absolute h-[1px] w-full bg-separator" />
          <span className="absolute h-full w-[1px] bg-separator" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        </div>
        <span className="absolute bottom-3 left-4 text-[0.75rem] text-label-2">
          Emerging Landscape Scan
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-md border border-separator bg-bg-2 sm:h-48"
    >
      <div className="relative flex h-24 w-48 items-end justify-between gap-2.5">
        <div className="h-8 flex-1 rounded-t-sm border border-label-3 bg-fill-2" />
        <div className="h-12 flex-1 rounded-t-sm border border-label-3 bg-fill-2" />
        <div className="h-16 flex-1 rounded-t-sm border border-accent bg-fill" />
        <div className="h-24 flex-1 rounded-t-sm border border-label-3 bg-fill-2" />
      </div>
      <span className="absolute bottom-3 left-4 text-[0.75rem] text-label-2">
        Capability Progression
      </span>
    </div>
  );
}

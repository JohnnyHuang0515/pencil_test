interface StatTileProps {
  title: string;
  value: string;
  change: string;
}

export default function StatTile({ title, value, change }: StatTileProps) {
  return (
    <div className="flex flex-col w-full h-[192px] bg-[var(--background)] border border-[var(--border)] rounded-[16px]">
      {/* Tile Header */}
      <div className="flex items-start justify-start px-6 py-4 w-full border-b border-[var(--border)]">
        <span className="font-primary text-[16px] leading-[1.5] text-[var(--muted-foreground)] w-full">
          {title}
        </span>
      </div>

      {/* Tile Content */}
      <div className="flex flex-col items-start justify-start px-6 py-6 gap-2 w-full">
        <span className="font-primary text-[32px] leading-[1.5] text-[var(--foreground)] w-full">
          {value}
        </span>
        <div className="inline-flex items-center justify-center px-3 py-2 gap-[10px] rounded-[999px] bg-[var(--color-warning)]">
          <span className="font-primary text-[14px] leading-[1.1428571428571428] text-[var(--color-warning-foreground)]">
            {change}
          </span>
        </div>
      </div>
    </div>
  );
}


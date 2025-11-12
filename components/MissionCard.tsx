interface MissionCardProps {
  iconName: string;
  iconBgColor: string;
  iconColor: string;
  title: string;
  description: string;
  status: string;
  statusColor: string;
}

export default function MissionCard({
  iconName,
  iconBgColor,
  iconColor,
  title,
  description,
  status,
  statusColor,
}: MissionCardProps) {
  return (
    <div className="flex items-center gap-3 w-full px-4 py-4 rounded-[12px] bg-[var(--card)] border border-[var(--border)]">
      {/* Mission Icon */}
      <div 
        className="flex items-center justify-center w-12 h-12 rounded-[8px]"
        style={{ backgroundColor: iconBgColor }}
      >
        <span 
          className="material-symbols text-[24px]" 
          style={{ fontWeight: 100, color: iconColor }}
        >
          {iconName}
        </span>
      </div>

      {/* Mission Text */}
      <div className="flex flex-col flex-1 gap-1">
        <span className="font-secondary text-[16px] font-semibold leading-[1.5] text-[var(--foreground)]">
          {title}
        </span>
        <span className="font-secondary text-[12px] leading-[1.5] text-[var(--muted-foreground)]">
          {description}
        </span>
      </div>

      {/* Mission Status */}
      <div className="flex items-center justify-center w-20">
        <span 
          className="font-secondary text-[14px] font-semibold leading-[1.5]"
          style={{ color: statusColor }}
        >
          {status}
        </span>
      </div>
    </div>
  );
}


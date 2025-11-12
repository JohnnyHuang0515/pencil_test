interface RoverData {
  id: string;
  status: string;
  location: string;
  mission: string;
}

export default function RoversTable() {
  const rovers: RoverData[] = [
    { id: "Rover-001", status: "Explorer", location: "Jezero Crater", mission: "Sample Collection" },
    { id: "Rover-002", status: "Explorer", location: "Gale Crater", mission: "Exploration" },
    { id: "Rover-003", status: "Explorer", location: "Olympus Mons", mission: "Mapping" },
    { id: "Rover-004", status: "Explorer", location: "Valles Marineris", mission: "Research" },
    { id: "Rover-005", status: "Explorer", location: "Utopia Planitia", mission: "Survey" },
    { id: "Rover-006", status: "Explorer", location: "Syrtis Major", mission: "Monitoring" },
  ];

  return (
    <div className="flex flex-col w-full border border-[var(--border)] rounded-[16px]">
      {/* Header Row */}
      <div className="flex items-center h-[44px] w-full border-b border-[var(--border)]">
        <div className="flex items-center justify-start px-3 py-3 gap-2 w-[172px] h-full">
          <span className="font-primary text-[14px] font-medium leading-[1.4285714285714286] text-[var(--muted-foreground)] w-full">
            Rover ID
          </span>
        </div>
        <div className="flex items-center justify-start px-3 py-3 gap-2 w-[173px] h-full">
          <span className="font-primary text-[14px] font-medium leading-[1.4285714285714286] text-[var(--muted-foreground)] w-full">
            Status
          </span>
        </div>
        <div className="flex items-center justify-start px-3 py-3 gap-2 w-[172px] h-full">
          <span className="font-primary text-[14px] font-medium leading-[1.4285714285714286] text-[var(--muted-foreground)] w-full">
            Location
          </span>
        </div>
        <div className="flex items-center justify-start px-3 py-3 gap-2 flex-1 h-full">
          <span className="font-primary text-[14px] font-medium leading-[1.4285714285714286] text-[var(--muted-foreground)] w-full">
            Mission
          </span>
        </div>
        <div className="flex items-center justify-start px-3 py-3 gap-2 w-[98px] h-full">
          <span className="font-secondary text-[14px] font-medium leading-[1.4285714285714286] text-[var(--muted-foreground)] w-full">
            Action
          </span>
        </div>
      </div>

      {/* Data Rows */}
      {rovers.map((rover, index) => (
        <div 
          key={rover.id} 
          className={`flex items-center h-[56px] w-full ${index < rovers.length - 1 ? 'border-b border-[var(--border)]' : ''}`}
        >
          <div className="flex items-center justify-start px-3 py-3 gap-2 w-[172px] h-full">
            <span className="font-secondary text-[14px] leading-[1.4285714285714286] text-[var(--foreground)] w-full">
              {rover.id}
            </span>
          </div>
          <div className="flex items-center justify-start px-3 py-3 gap-2 w-[173px] h-full">
            <div className="inline-flex items-center justify-center px-3 py-2 gap-[10px] rounded-[999px] bg-[var(--color-success)]">
              <span className="font-primary text-[14px] leading-[1.1428571428571428] text-[var(--color-success-foreground)]">
                {rover.status}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-start px-3 py-3 gap-2 w-[172px] h-full">
            <span className="font-secondary text-[14px] leading-[1.4285714285714286] text-[var(--foreground)] w-full">
              {rover.location}
            </span>
          </div>
          <div className="flex items-center justify-start px-3 py-3 gap-2 flex-1 h-full">
            <span className="font-secondary text-[14px] leading-[1.4285714285714286] text-[var(--foreground)] w-full">
              {rover.mission}
            </span>
          </div>
          <div className="flex items-center justify-start px-3 py-3 gap-2 w-[98px] h-full">
            <span className="font-secondary text-[14px] leading-[1.4285714285714286] text-[var(--foreground)] w-full">
              View
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}


import Sidebar from "@/components/Sidebar";
import MissionCard from "@/components/MissionCard";

export default function MissionsPage() {
  return (
    <div className="flex h-full w-full bg-[var(--background)]">
      {/* Sidebar */}
      <Sidebar />

      {/* Content Area */}
      <div className="flex flex-col flex-1 h-full p-4 gap-4">
        {/* Page Header */}
        <div className="flex flex-col gap-2 w-full">
          <h1 className="font-secondary text-[32px] font-bold leading-[1.5] text-[var(--foreground)]">
            Missions
          </h1>
          <p className="font-secondary text-[14px] leading-[1.5] text-[var(--muted-foreground)]">
            Complete your missions and earn rewards
          </p>
        </div>

        {/* Missions Cards Container */}
        <div className="flex flex-col flex-1 gap-3 w-full overflow-auto">
          <MissionCard
            iconName="rocket_launch"
            iconBgColor="var(--primary)"
            iconColor="var(--primary-foreground)"
            title="First Steps"
            description="Complete your profile setup"
            status="50%"
            statusColor="var(--primary)"
          />
          
          <MissionCard
            iconName="check_circle"
            iconBgColor="var(--color-success)"
            iconColor="var(--color-success-foreground)"
            title="Welcome Bonus"
            description="Sign up and verify your email"
            status="Done"
            statusColor="var(--color-success-foreground)"
          />
          
          <MissionCard
            iconName="star"
            iconBgColor="var(--color-warning)"
            iconColor="var(--color-warning-foreground)"
            title="Daily Explorer"
            description="Visit the app 7 days in a row"
            status="2/7"
            statusColor="var(--color-warning-foreground)"
          />
        </div>
      </div>
    </div>
  );
}


import Sidebar from "@/components/Sidebar";
import StatTile from "@/components/StatTile";
import RoversTable from "@/components/RoversTable";

export default function Home() {
  return (
    <div className="flex h-full w-full bg-[var(--background)]">
      {/* Sidebar */}
      <Sidebar />

      {/* Content Area */}
      <div className="flex flex-col flex-1 h-full p-8 gap-8">
        {/* Stats Section */}
        <div className="flex gap-6 w-full">
          <StatTile 
            title="Active Rovers" 
            value="24" 
            change="+12%" 
          />
          <StatTile 
            title="Total Missions" 
            value="1,247" 
            change="+8%" 
          />
          <StatTile 
            title="Success Rate" 
            value="94.2%" 
            change="+2.1%" 
          />
          <StatTile 
            title="Avg Distance" 
            value="12.4 km" 
            change="-5%" 
          />
        </div>

        {/* Table Section */}
        <div className="flex flex-col flex-1 min-h-0">
          <RoversTable />
        </div>
      </div>
    </div>
  );
}

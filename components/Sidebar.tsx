"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col w-[280px] h-full bg-[var(--sidebar)] border-r border-[var(--sidebar-border)]">
      {/* Sidebar Header */}
      <Link href="/" className="flex items-center justify-start px-8 py-6 h-[88px] border-b border-[var(--sidebar-border)]">
        <div className="flex items-center gap-2">
          {/* Logo SVG */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="fill-[var(--primary)]">
            <path d="M16 0c8.83656 0 16 7.16344 16 16 0 8.83656-7.16344 16-16 16-8.83656 0-16-7.16344-16-16 0-8.83656 7.16344-16 16-16z m1.86035 8.71777c-0.66585-1.68829-3.05485-1.68829-3.7207 0l-1.21485 3.08008c-0.20329 0.51544-0.61151 0.92366-1.12695 1.12695l-3.08008 1.21485c-1.68829 0.66585-1.68829 3.05485 0 3.7207l3.08008 1.21485c0.51544 0.20329 0.92366 0.61151 1.12695 1.12695l1.21485 3.08008c0.66585 1.68829 3.05485 1.68829 3.7207 0l1.21485-3.08008c0.20329-0.51544 0.61151-0.92366 1.12695-1.12695l3.08008-1.21485c1.68829-0.66585 1.68829-3.05485 0-3.7207l-3.08008-1.21485c-0.51544-0.20329-0.92366-0.61151-1.12695-1.12695l-1.21485-3.08008z" />
          </svg>
          <span className="font-primary text-[18px] font-bold leading-[1] text-[var(--primary)]">
            LUNARIS
          </span>
        </div>
      </Link>

      {/* Sidebar Content */}
      <div className="flex flex-col flex-1 px-4 py-0 gap-6">
        {/* Operations Section */}
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-center px-4 py-4 h-12 w-full">
            <span className="font-primary text-[14px] leading-[1.1428571428571428] text-[var(--sidebar-foreground)] w-full">
              Operations
            </span>
          </div>
          <Link 
            href="/"
            className={`flex items-center gap-4 px-4 py-3 w-full rounded-[100px] ${
              pathname === "/" ? "bg-[var(--sidebar-accent)]" : ""
            }`}
          >
            <span 
              className="material-symbols" 
              style={{ 
                fontWeight: 100,
                color: pathname === "/" ? "var(--sidebar-accent-foreground)" : "var(--sidebar-foreground)"
              }}
            >
              dashboard
            </span>
            <span 
              className="font-secondary text-[16px] leading-[1.5] flex-1"
              style={{ 
                color: pathname === "/" ? "var(--sidebar-accent-foreground)" : "var(--sidebar-foreground)"
              }}
            >
              Dashboard
            </span>
          </Link>
          <Link 
            href="/missions"
            className={`flex items-center gap-4 px-4 py-3 w-full rounded-[100px] ${
              pathname === "/missions" ? "bg-[var(--sidebar-accent)]" : ""
            }`}
          >
            <span 
              className="material-symbols" 
              style={{ 
                fontWeight: 100,
                color: pathname === "/missions" ? "var(--sidebar-accent-foreground)" : "var(--sidebar-foreground)"
              }}
            >
              satellite_alt
            </span>
            <span 
              className="font-secondary text-[16px] leading-[1.5] flex-1"
              style={{ 
                color: pathname === "/missions" ? "var(--sidebar-accent-foreground)" : "var(--sidebar-foreground)"
              }}
            >
              Missions
            </span>
          </Link>
          <div className="flex items-center gap-4 px-4 py-3 w-full rounded-[100px]">
            <span className="material-symbols text-[var(--sidebar-foreground)]" style={{ fontWeight: 100 }}>
              signal_cellular_alt
            </span>
            <span className="font-secondary text-[16px] leading-[1.5] text-[var(--sidebar-foreground)] flex-1">
              Fleet status
            </span>
          </div>
        </div>

        {/* Management Section */}
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-center px-4 py-4 h-12 w-full">
            <span className="font-primary text-[14px] leading-[1.1428571428571428] text-[var(--sidebar-foreground)] w-full">
              Management
            </span>
          </div>
          <div className="flex items-center gap-4 px-4 py-3 w-full rounded-[100px]">
            <span className="material-symbols text-[var(--sidebar-foreground)]" style={{ fontWeight: 100 }}>
              calendar_today
            </span>
            <span className="font-secondary text-[16px] leading-[1.5] text-[var(--sidebar-foreground)] flex-1">
              Rentals
            </span>
          </div>
          <div className="flex items-center gap-4 px-4 py-3 w-full rounded-[100px]">
            <span className="material-symbols text-[var(--sidebar-foreground)]" style={{ fontWeight: 100 }}>
              receipt
            </span>
            <span className="font-secondary text-[16px] leading-[1.5] text-[var(--sidebar-foreground)] flex-1">
              Billing
            </span>
          </div>
          <div className="flex items-center gap-4 px-4 py-3 w-full rounded-[100px]">
            <span className="material-symbols text-[var(--sidebar-foreground)]" style={{ fontWeight: 100 }}>
              settings
            </span>
            <span className="font-secondary text-[16px] leading-[1.5] text-[var(--sidebar-foreground)] flex-1">
              Settings
            </span>
          </div>
        </div>
      </div>

      {/* Sidebar Account */}
      <div className="flex items-center gap-2 px-8 py-6 w-full">
        <div className="flex flex-col flex-1 gap-1">
          <span className="font-secondary text-[16px] leading-[1.5] text-[var(--sidebar-foreground)] w-full">
            Joe Doe
          </span>
          <span className="font-secondary text-[16px] leading-[1.5] text-[var(--sidebar-foreground)] w-full">
            joe@acmecorp.com
          </span>
        </div>
        <div className="flex items-center justify-center p-1 rounded-[100px]">
          <div className="flex items-center justify-center w-4 h-4">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M14.6667 5.33333L8 12L1.33333 5.33333" stroke="var(--sidebar-foreground)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}


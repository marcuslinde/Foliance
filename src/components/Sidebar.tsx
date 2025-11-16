"use client";

import Link from "next/link";
import { LayoutDashboard, Wallet, Moon, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MOBILE_BREAKPOINT = 1024;
const SIDEBAR_CLOSE_DELAY = 150;

// --- SIDEBARLINK COMPONENT ---
function SidebarLink({ 
  href, 
  currentPath, 
  children, 
  onLinkClick
}: {
  href: string;
  currentPath: string;
  children: React.ReactNode;
  onLinkClick: () => void;
}) {
  const isActive = href === currentPath;

  const handleClick = () => {
    // Close sidebar on mobile after link click
    if (typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT) {
      setTimeout(onLinkClick, SIDEBAR_CLOSE_DELAY);
    }
  };

  return (
    <Button
      variant={isActive ? "default" : "ghost"}
      asChild
      className="w-full justify-start gap-3"
      onClick={handleClick}
    >
      <Link href={href}>
        {children}
      </Link>
    </Button>
  );
}

// --- SIDEBAR COMPONENT ---
export default function Sidebar({
  currentPath,
  isOpen,
  onLinkClick,
}: { 
  currentPath: string;
  isOpen: boolean;
  onLinkClick: () => void;
}) {
  
  return (
    <div
      className={cn(
        "sidebar-base sidebar-desktop",
        isOpen 
          ? "translate-x-0 lg:w-[280px]" 
          : "-translate-x-full sidebar-closed-desktop"
      )}
    >
      {/* --- PROFILE SECTION --- */}
      <div className="p-4">
        <div className="flex items-center gap-2">
          <div className="avatar-circle bg-emerald-500 text-white">
            <p>ML</p>
          </div>
          <div className="flex flex-col gap-1 grow min-w-0">
            <p className="truncate text-base font-semibold">Marcus Linde</p>
            <p className="truncate text-xs text-slate-500">
              marcus.h.linde@gmail.com
            </p>
          </div>
        </div>
      </div>

      {/* --- MENU SECTION --- */}
      <div className="flex flex-col grow p-4 gap-8">
        
        {/* Navigation section */}
        <nav className="flex flex-col gap-2" aria-label="Main navigation">
          <p className="sidebar-section-label">Navigation</p>
          
          <SidebarLink 
            href="/dashboard" 
            currentPath={currentPath}
            onLinkClick={onLinkClick}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </SidebarLink>

          <SidebarLink 
            href="/holdings" 
            currentPath={currentPath}
            onLinkClick={onLinkClick}
          >
            <Wallet size={20} />
            Holdings
          </SidebarLink>
        </nav>
        
        {/* Settings section */}
        <div className="flex flex-col gap-2">
          <p className="sidebar-section-label">Settings</p>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3"
            aria-label="Toggle dark mode"
          >
            <Moon size={20} />
            Dark Mode
          </Button>
        </div>
      </div>

      {/* --- LOGOUT SECTION --- */}
      <div className="mt-auto p-4">
        <Button 
          variant="ghost" 
          asChild 
          className="w-full justify-start gap-3 text-slate-500 hover:text-slate-900"
        >
          <Link href="/login">
            <LogOut size={16} />
            Logout
          </Link>
        </Button>
      </div>
    </div>
  );
}
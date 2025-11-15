"use client";

import Link from "next/link";
import { LayoutDashboard, Wallet, Moon, LogOut } from "lucide-react";

// 1. Korrekt import af shadcn Button (som du selv fangede)
import { Button } from "@/components/ui/button";

// --- SIDEBARLINK COMPONENT ---
// Bruger shadcn's Button med "asChild" til at style et Next.js Link
function SidebarLink({ 
  href, 
  currentPath, 
  children, 
  onLinkClick
}: {
  href: string,
  currentPath: string,
  children: React.ReactNode,
  onLinkClick: () => void,
}) {
  const isActive = href === currentPath;

  return (
    <Button
      // Vælg variant baseret på om linket er aktivt
      variant={isActive ? "default" : "ghost"}
      asChild
      className="w-full justify-start gap-3"
      onClick={() => {
        // Check if screen width is less than 1024px (lg breakpoint)
        if (window.innerWidth < 1024) {
          setTimeout(onLinkClick, 150); //vi venter 150ms med at luk
        }
      }}
    >
      <Link href={href}>
        {children}
      </Link>
    </Button>
  );
}


// --- SIDEBAR KOMPONENT ---
export default function Sidebar({
  currentPath,
  isOpen,
  onLinkClick,
}: { 
  currentPath: string,
  isOpen: boolean,
  onLinkClick: () => void
}) {
  
  return (
    <div
      className={
        // general (mobile oriented)
        "flex flex-col fixed top-0 left-0 h-full w-[280px] bg-background p-2 shadow-lg z-50 transition-all duration-300 " +

        // desktop ONLY brah
        "lg:static lg:h-screen lg:z-10 lg:translate-x-0 " +

        // Mobile conditional
        (isOpen ? "translate-x-0" : "-translate-x-full") + " " +

        // Desktop conditional  
        (isOpen ? "lg:w-[280px]" : "lg:w-0 lg:p-0 lg:overflow-hidden lg:shadow-none")
        
      }
    >


    {/* --- PROFIL SEKTION ---*/}
      <div className="p-4">
        <div className="flex items-center gap-2">
          <div className="avatar rounded-full min-h-10 min-w-10 bg-emerald-500 text-white text-sm font-bold flex items-center justify-center">
            <p>ML</p>
          </div>
          <div className="flex flex-col gap-1 grow min-w-0">
            <p className="truncate text-[16px] font-semibold">Marcus Linde</p>
            <p className="truncate text-[12px] text-slate-500">
              marcus.h.linde@gmail.com
            </p>
          </div>
        </div>
      </div>


    {/* --- MENU SEKTION ---*/}
      <div className="flex flex-col grow p-4 gap-8">
        
      {/* Navigation sektion */}
        <div className="flex flex-col gap-2">
          <p className="text-[12px] text-slate-700 p-1">
            Navigation
          </p>
          
          <SidebarLink 
            href="/dashboard" 
            currentPath={currentPath}
            onLinkClick={onLinkClick}>
            <LayoutDashboard size={20} />
            Dashboard
          </SidebarLink>

          <SidebarLink 
            href="/holdings" 
            currentPath={currentPath}
            onLinkClick={onLinkClick}>
            <Wallet size={20} />
            Holdings
          </SidebarLink>
        </div>
        
      {/* Settings sektion */}
        <div className="flex flex-col gap-2">
          <p className="text-[12px] text-slate-700 p-1">Settings</p>
          
          {/* add onClick={handleThemeToggle} when ready */}
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Moon size={20} />
            Dark Mode
          </Button>
          
        </div>
      </div>

    {/* --- LOGOUT SEKTION ---*/}
      <div className="mt-auto p-4 gap-3">
        {/* Bruger shadcn Button med "asChild" til logud-linket */}
        <Button variant="ghost" asChild className="w-full justify-start gap-3 text-slate-500 hover:text-slate-900">

          <Link href="/login">
            <LogOut size={16} />
            Logout
          </Link>

        </Button>
      </div>
    </div>
  );
}
"use client";

import Link from "next/link";
import { LayoutDashboard, Wallet, Moon, LogOut } from "lucide-react";

// 1. Korrekt import af shadcn Button (som du selv fangede)
import { Button } from "@/components/ui/button";

// 2. Prop-typer til vores hjælpe-komponent
type SidebarLinkProps = {
  href: string;
  currentPath: string;
  children: React.ReactNode;
};

// Bruger shadcn's Button med "asChild" til at style et Next.js Link
function SidebarLink({ href, currentPath, children }: SidebarLinkProps) {
  const isActive = href === currentPath;

  return (
    <Button
      // Vælg variant baseret på om linket er aktivt
      variant={isActive ? "default" : "ghost"}
      asChild
      className="w-full justify-start gap-3"
    >
      <Link href={href}>
        {children}
      </Link>
    </Button>
  );
}


// --- SIDEBAR KOMPONENT ---
export default function Sidebar({ currentPath }: { currentPath: string }) {
  
  const handleThemeToggle = () => {
    // Logik for dark mode (f.eks. next-themes)
  };
  
  return (
    <div className="flex flex-col w-[280px] h-screen p-2">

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
            currentPath={currentPath}>
            <LayoutDashboard size={20} />
            Dashboard
          </SidebarLink>

          <SidebarLink 
            href="/holdings" 
            currentPath={currentPath}>
            <Wallet size={20} />
            Holdings
          </SidebarLink>
        </div>
        
      {/* Settings sektion */}
        <div className="flex flex-col gap-2">
          <p className="text-[12px] text-slate-700 p-1">Settings</p>
          
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={handleThemeToggle}>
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
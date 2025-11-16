"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

/**
 * Extracts and capitalizes the page title from the pathname
 * @example "/dashboard" -> "Dashboard"
 * @example "/holdings/stocks" -> "Holdings"
 */
function getPageTitle(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  
  if (parts.length === 0) return "Home";
  
  return parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
}

export default function AppLayout({ 
  children 
}: { 
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  const title = getPageTitle(pathname);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      
      {/* --- SIDEBAR --- */}
      <aside>
        <Sidebar 
          currentPath={pathname}
          isOpen={sidebarOpen}
          onLinkClick={closeSidebar}
        />
      </aside>

      {/* --- MOBILE OVERLAY --- */}
      <div
        className={cn(
          "mobile-overlay",
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={closeSidebar}
      />

      {/* --- MAIN CONTENT --- */}
      <main className="flex flex-col flex-1 bg-popover lg:m-4 lg:mb-0 lg:rounded-t-lg lg:shadow-sm">
        <Header 
          title={title} 
          onToggleSidebar={toggleSidebar}
        />

        <div className="flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
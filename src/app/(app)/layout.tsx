"use client";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { usePathname } from 'next/navigation';
import { useState } from "react";

export default function AppLayout({ children }: { children: React.ReactNode}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  // this basically finds each part of the url thats split by "/"
  // since the new array will be a empty "" and the rest of the url
  // filter function evals based on params, and since we check each
  // part against boolean func the only things we get returned are
  // thruthy. meaning not null, empty arrs, or undefined
  const parts = pathname.split("/").filter(Boolean);
  const title = parts[0][0].toUpperCase() + parts[0].slice(1);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      
    {/* --- SIDEBAR --- */}
      <aside>
        {/* Pass the current path to the Sidebar for active state (links highlight) */}
        <Sidebar 
          currentPath={pathname}
          isOpen={sidebarOpen}

          // for mobile only: menu page click -> sidebar close
          onLinkClick={closeSidebar}
        />
      </aside>


      {/* --- MOBILE DARK OVERLAY BACGROUND --- */}
      <div
        className={
          "fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-500 " +
          (sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none")
        }
        onClick={closeSidebar}
      />


    {/* --- MAIN APP --- */}
      {/* 'children' is the page.tsx from /dashboard, /holdings, etc. */}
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
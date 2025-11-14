"use client";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { usePathname } from 'next/navigation';
import { useState } from "react";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex">
      
    {/* --- SIDEBAR --- */}
      <aside>
        {/* Pass the current path to the Sidebar for active state (links highlight) */}
        <Sidebar currentPath={pathname} />
      </aside>

    {/* --- MAIN APP --- */}
      {/* 'children' is the page.tsx from /dashboard, /holdings, etc. */}
      <main className="flex-1 bg-popover m-4 mb-0 rounded-t-lg shadow-sm">
        <Header />
        {children}
      </main>
    </div>
  );
}
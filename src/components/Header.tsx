"use client"
import { PanelLeft } from 'lucide-react';
import { Button } from './ui/button';

export default function Header({
  title, 
  onToggleSidebar,
}: {
  title: string; 
  onToggleSidebar: () => void;
}) {
  return (
    <div className='flex items-center h-16 shrink-0 px-4 gap-4 header-shadow'>
      
      {/* button-tile */}
      <Button variant="ghost" size="icon" onClick={onToggleSidebar} className='flex items-center justify-center'>
        <PanelLeft size={20} />
      </Button>

      {/* vertical line */}
      <div className="h-1/2 w-px bg-border"></div>

      {/* rest of header */}
      <div className='mr-auto p-2'>
        <h1 className='text-md font-medium'> {title} </h1>
      </div>
    </div>
  )
}

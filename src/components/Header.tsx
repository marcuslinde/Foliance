"use client"
import React from 'react'
import { PanelLeft } from 'lucide-react';

export default function Header() {
  return (
    <div className='flex items-center h-16 gap-2 border-b shrink-0'>
      
      {/* sidebar toggle */}
      <div className='border-2'>
        <button className=''>
          <PanelLeft size={20} />
        </button>
      </div>

      {/* rest of header */}
      <div className='border-2 mr-auto'></div>
    </div>
  )
}

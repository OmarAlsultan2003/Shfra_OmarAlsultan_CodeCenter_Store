'use client'

import { AdminSidebar } from './admin-sidebar'
import { AdminNavbar } from './admin-navbar'
import { ReactNode } from 'react'

interface AdminLayoutProps {
  children: ReactNode
}

export function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar - hidden on mobile */}
      <div className="hidden md:block">
        <AdminSidebar />
      </div>

      {/* Main Content */}
      <div className="md:pl-64">
        <AdminNavbar />
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  )
}

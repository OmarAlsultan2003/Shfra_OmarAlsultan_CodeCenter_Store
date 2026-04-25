'use client'

import { AdminLayout } from '@/components/admin/admin-layout'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { RevenueChart } from '@/components/dashboard/revenue-chart'
import { OrdersChart } from '@/components/dashboard/orders-chart'
import { RecentOrders } from '@/components/dashboard/recent-orders'
import { StoreProvider } from '@/lib/store'
import { LayoutDashboard, Sparkles, TrendingUp, Zap } from 'lucide-react'

export default function DashboardPage() {
  return (
    <StoreProvider>
      <AdminLayout>
        <div className="space-y-8">

          {/* Page Header */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-500 p-8 shadow-xl">
            {/* Decorative blobs */}
            <div className="pointer-events-none absolute -top-10 -right-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-blue-400/20 blur-2xl" />
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-300/10 blur-xl" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 shadow-lg backdrop-blur-sm ring-1 ring-white/30">
                  <LayoutDashboard className="h-8 w-8 text-white" />
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <h1 className="text-3xl font-bold tracking-tight text-white">
                      Dashboard
                    </h1>
                    <span className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                      <Sparkles className="h-3 w-3" />
                      Live
                    </span>
                  </div>
                  <p className="text-indigo-100">
                    Welcome back to <span className="font-semibold text-white">ShefraStore</span> 👋
                  </p>
                </div>
              </div>

              {/* Quick stats pills */}
              <div className="hidden lg:flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 backdrop-blur-sm ring-1 ring-white/20">
                  <TrendingUp className="h-4 w-4 text-emerald-300" />
                  <span className="text-sm font-medium text-white">+15.3% Revenue</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 backdrop-blur-sm ring-1 ring-white/20">
                  <Zap className="h-4 w-4 text-amber-300" />
                  <span className="text-sm font-medium text-white">+12.5% Orders</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-violet-500/20 via-indigo-500/10 to-blue-500/20 blur-lg" />
            <div className="relative">
              <StatsCards />
            </div>
          </div>

          {/* Charts */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="group relative overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-md transition-shadow duration-300 hover:shadow-xl dark:border-violet-900/30 dark:bg-slate-900">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500" />
              <RevenueChart />
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-md transition-shadow duration-300 hover:shadow-xl dark:border-indigo-900/30 dark:bg-slate-900">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500" />
              <OrdersChart />
            </div>
          </div>

          {/* Recent Orders */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500" />
            <RecentOrders />
          </div>

        </div>
      </AdminLayout>
    </StoreProvider>
  )
}
'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ShoppingCart, Users, DollarSign, Package, TrendingUp, TrendingDown } from 'lucide-react'
import { mockDashboardStats } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const stats = [
  {
    title: 'Total Orders',
    value: mockDashboardStats.totalOrders.toLocaleString('en-US'),
    change: mockDashboardStats.ordersChange,
    icon: ShoppingCart,
    gradient: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50 dark:bg-violet-950/30',
    iconBg: 'bg-violet-100 dark:bg-violet-900/50',
    iconColor: 'text-violet-600 dark:text-violet-400',
    border: 'border-violet-100 dark:border-violet-900/30',
    glow: 'shadow-violet-100 dark:shadow-violet-900/20',
  },
  {
    title: 'Total Users',
    value: mockDashboardStats.totalUsers.toLocaleString('en-US'),
    change: mockDashboardStats.usersChange,
    icon: Users,
    gradient: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    iconBg: 'bg-blue-100 dark:bg-blue-900/50',
    iconColor: 'text-blue-600 dark:text-blue-400',
    border: 'border-blue-100 dark:border-blue-900/30',
    glow: 'shadow-blue-100 dark:shadow-blue-900/20',
  },
  {
    title: 'Total Revenue',
    value: `$${mockDashboardStats.totalRevenue.toLocaleString('en-US')}`,
    change: mockDashboardStats.revenueChange,
    icon: DollarSign,
    gradient: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-100 dark:border-emerald-900/30',
    glow: 'shadow-emerald-100 dark:shadow-emerald-900/20',
  },
  {
    title: 'Total Products',
    value: mockDashboardStats.totalProducts.toLocaleString('en-US'),
    change: mockDashboardStats.productsChange,
    icon: Package,
    gradient: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    iconBg: 'bg-amber-100 dark:bg-amber-900/50',
    iconColor: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-100 dark:border-amber-900/30',
    glow: 'shadow-amber-100 dark:shadow-amber-900/20',
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card
          key={stat.title}
          className={cn(
            'group relative overflow-hidden border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
            stat.border,
            stat.glow
          )}
        >
          {/* Top gradient bar */}
          <div className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r', stat.gradient)} />

          {/* Background glow on hover */}
          <div className={cn('absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100', stat.bg)} />

          <CardHeader className="relative flex flex-row items-center justify-between pb-2 pt-5">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={cn('rounded-xl p-2.5 transition-transform duration-300 group-hover:scale-110', stat.iconBg)}>
              <stat.icon className={cn('h-4 w-4', stat.iconColor)} />
            </div>
          </CardHeader>

          <CardContent className="relative">
            <div className="text-3xl font-bold tracking-tight text-foreground">
              {stat.value}
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-xs">
              <span className={cn(
                'flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold',
                stat.change >= 0
                  ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400'
                  : 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400'
              )}>
                {stat.change >= 0
                  ? <TrendingUp className="h-3 w-3" />
                  : <TrendingDown className="h-3 w-3" />
                }
                {stat.change >= 0 ? '+' : ''}{stat.change}%
              </span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
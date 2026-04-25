'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { mockOrders, mockUsers } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { ClipboardList, ArrowRight } from 'lucide-react'

const statusStyles = {
  pending: 'bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 dark:text-amber-400',
  completed: 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 dark:text-emerald-400',
  cancelled: 'bg-red-500/10 text-red-600 hover:bg-red-500/20 dark:text-red-400',
}

const statusDot = {
  pending: 'bg-amber-400',
  completed: 'bg-emerald-400',
  cancelled: 'bg-red-400',
}

export function RecentOrders() {
  const recentOrders = mockOrders.slice(0, 5)

  return (
    <Card className="relative overflow-hidden border-2 border-emerald-100 dark:border-emerald-900/30">
      {/* Top accent bar */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500" />

      <CardHeader className="pt-5">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/50">
                <ClipboardList className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </span>
              Recent Orders
            </CardTitle>
            <CardDescription className="mt-1">Latest orders from your store</CardDescription>
          </div>
          <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            View all
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {recentOrders.map((order, index) => {
            const user = mockUsers.find((u) => u.id === order.userId)
            return (
              <div
                key={order.id}
                className="group flex items-center justify-between rounded-xl border border-border bg-card p-3.5 transition-all duration-200 hover:border-emerald-200 hover:bg-emerald-50/50 hover:shadow-sm dark:hover:border-emerald-900/50 dark:hover:bg-emerald-950/10"
              >
                <div className="flex items-center gap-3">
                  {/* Index number */}
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                    {index + 1}
                  </span>
                  <Avatar className="h-9 w-9 ring-2 ring-background">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="bg-gradient-to-br from-violet-400 to-indigo-500 text-xs font-semibold text-white">
                      {user?.name.split(' ').map((n) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">Order #{order.id}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className={cn(
                      'flex items-center gap-1.5 capitalize',
                      statusStyles[order.status]
                    )}
                  >
                    <span className={cn('h-1.5 w-1.5 rounded-full', statusDot[order.status])} />
                    {order.status}
                  </Badge>
                  <span className="min-w-[60px] text-right text-sm font-bold text-foreground">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
'use client'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, X, Filter } from 'lucide-react'
import { useStore } from '@/lib/store'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'

export function ProductFilters() {
  const { filters, setFilters, resetFilters } = useStore()

  return (
    <div className="space-y-4 rounded-xl border-2 border-violet-100 dark:border-violet-900/30 bg-card p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-violet-100 dark:bg-violet-900/50">
          <Filter className="h-4 w-4 text-violet-600 dark:text-violet-400" />
        </div>
        <h3 className="font-semibold text-foreground">Filters</h3>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        {/* Search */}
        <div className="flex-1 space-y-2">
          <Label htmlFor="search">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Search products..."
              className="pl-9"
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
            />
          </div>
        </div>

        {/* Status Filter */}
        <div className="w-full sm:w-[180px] space-y-2">
          <Label>Status</Label>
          <Select
            value={filters.status}
            onValueChange={(value: 'all' | 'available' | 'unavailable') =>
              setFilters({ status: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="unavailable">Unavailable</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Price Range */}
        <div className="w-full sm:w-[200px] space-y-2">
          <Label>
            Price Range: ${filters.minPrice} - ${filters.maxPrice}
          </Label>
          <Slider
            min={0}
            max={1000}
            step={10}
            value={[filters.minPrice, filters.maxPrice]}
            onValueChange={([min, max]) =>
              setFilters({ minPrice: min, maxPrice: max })
            }
            className="py-2"
          />
        </div>

        {/* Reset */}
        <Button variant="outline" onClick={resetFilters} className="shrink-0">
          <X className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </div>
    </div>
  )
}

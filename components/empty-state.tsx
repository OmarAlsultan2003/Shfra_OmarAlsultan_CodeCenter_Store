'use client'

import { Package, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface EmptyStateProps {
  type: 'no-products' | 'no-results'
  onReset?: () => void
}

export function EmptyState({ type, onReset }: EmptyStateProps) {
  if (type === 'no-results') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="rounded-full bg-muted p-4 mb-4">
          <Search className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No results found</h3>
        <p className="text-muted-foreground mb-4 max-w-sm">
          We couldn&apos;t find any products matching your filters. Try adjusting your search criteria.
        </p>
        {onReset && (
          <Button variant="outline" onClick={onReset}>
            Reset Filters
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="rounded-full bg-muted p-4 mb-4">
        <Package className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">No products yet</h3>
      <p className="text-muted-foreground mb-4 max-w-sm">
        Get started by adding your first product to the store.
      </p>
      <Button asChild>
        <Link href="/products/new">Add Product</Link>
      </Button>
    </div>
  )
}

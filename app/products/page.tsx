'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { AdminLayout } from '@/components/admin/admin-layout'
import { ProductTable } from '@/components/products/product-table'
import { ProductFilters } from '@/components/products/product-filters'
import { ProductPagination } from '@/components/products/product-pagination'
import { EmptyState } from '@/components/empty-state'
import { Button } from '@/components/ui/button'
import { PlusCircle, Package, Search, Filter } from 'lucide-react'
import { StoreProvider, useFilteredProducts, useStore } from '@/lib/store'

const ITEMS_PER_PAGE = 6

function ProductsContent() {
  const filteredProducts = useFilteredProducts()
  const { products, resetFilters } = useStore()
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredProducts, currentPage])

  // Reset to page 1 when filters change
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (products.length === 0) {
    return <EmptyState type="no-products" />
  }

  return (
    <div className="space-y-6">
      <ProductFilters />

      {filteredProducts.length === 0 ? (
        <EmptyState type="no-results" onReset={resetFilters} />
      ) : (
        <>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {paginatedProducts.length} of {filteredProducts.length} products
            </p>
          </div>

          <ProductTable products={paginatedProducts} />

          {totalPages > 1 && (
            <ProductPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  )
}

export default function ProductsPage() {
  return (
    <StoreProvider>
      <AdminLayout>
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg">
                <Package className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Products</h1>
                <p className="text-muted-foreground">
                  Manage  product 
                </p>
              </div>
            </div>
            <Button asChild>
              <Link href="/products/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Product
              </Link>
            </Button>
          </div>

          <ProductsContent />
        </div>
      </AdminLayout>
    </StoreProvider>
  )
}

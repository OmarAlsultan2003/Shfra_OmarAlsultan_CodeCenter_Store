'use client'

import { AdminLayout } from '@/components/admin/admin-layout'
import { ProductForm } from '@/components/products/product-form'
import { StoreProvider } from '@/lib/store'
import Link from 'next/link'
import { ChevronLeft, Package, Plus } from 'lucide-react'

export default function NewProductPage() {
  return (
    <StoreProvider>
      <AdminLayout>
        <div className="space-y-6">
          {/* Back Link */}
          <Link
            href="/products"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back to Products
          </Link>

          {/* Page Header */}
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg">
              <Plus className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Add Product</h1>
              <p className="text-muted-foreground">
                Create a new product for your store
              </p>
            </div>
          </div>

          <ProductForm mode="create" />
        </div>
      </AdminLayout>
    </StoreProvider>
  )
}

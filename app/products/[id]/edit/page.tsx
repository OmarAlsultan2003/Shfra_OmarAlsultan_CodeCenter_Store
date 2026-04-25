'use client'

import { use } from 'react'
import { AdminLayout } from '@/components/admin/admin-layout'
import { ProductForm } from '@/components/products/product-form'
import { StoreProvider, useStore } from '@/lib/store'
import Link from 'next/link'
import { ChevronLeft, Pencil } from 'lucide-react'
import { notFound } from 'next/navigation'

function EditProductContent({ id }: { id: string }) {
  const { products } = useStore()
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  return <ProductForm product={product} mode="edit" />
}

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)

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
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg">
              <Pencil className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Edit Product</h1>
              <p className="text-muted-foreground">
                Update product information
              </p>
            </div>
          </div>

          <EditProductContent id={id} />
        </div>
      </AdminLayout>
    </StoreProvider>
  )
}

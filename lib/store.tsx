'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import type { Product, User, ProductFilters } from './types'
import { mockProducts, mockUsers } from './mock-data'

interface StoreContextType {
  products: Product[]
  users: User[]
  filters: ProductFilters
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  updateUserRole: (id: string, role: 'admin' | 'user') => void
  setFilters: (filters: Partial<ProductFilters>) => void
  resetFilters: () => void
}

const defaultFilters: ProductFilters = {
  search: '',
  status: 'all',
  minPrice: 0,
  maxPrice: 1000,
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [filters, setFiltersState] = useState<ProductFilters>(defaultFilters)

  const addProduct = useCallback((product: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    }
    setProducts(prev => [newProduct, ...prev])
  }, [])

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates } : p))
    )
  }, [])

  const deleteProduct = useCallback((id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }, [])

  const updateUserRole = useCallback((id: string, role: 'admin' | 'user') => {
    setUsers(prev =>
      prev.map(u => (u.id === id ? { ...u, role } : u))
    )
  }, [])

  const setFilters = useCallback((newFilters: Partial<ProductFilters>) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }))
  }, [])

  const resetFilters = useCallback(() => {
    setFiltersState(defaultFilters)
  }, [])

  return (
    <StoreContext.Provider
      value={{
        products,
        users,
        filters,
        addProduct,
        updateProduct,
        deleteProduct,
        updateUserRole,
        setFilters,
        resetFilters,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}

// Hook for filtered products
export function useFilteredProducts() {
  const { products, filters } = useStore()
  
  return products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                         product.description.toLowerCase().includes(filters.search.toLowerCase())
    const matchesStatus = filters.status === 'all' || product.status === filters.status
    const matchesPrice = product.price >= filters.minPrice && product.price <= filters.maxPrice
    
    return matchesSearch && matchesStatus && matchesPrice
  })
}

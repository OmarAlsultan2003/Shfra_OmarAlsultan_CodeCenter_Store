export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  status: 'available' | 'unavailable'
  category: string
  createdAt: string
}

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
  avatar: string
  createdAt: string
  lastLogin: string
}

export interface Order {
  id: string
  userId: string
  products: { productId: string; quantity: number }[]
  total: number
  status: 'pending' | 'completed' | 'cancelled'
  createdAt: string
}

export interface DashboardStats {
  totalOrders: number
  totalUsers: number
  totalRevenue: number
  totalProducts: number
  ordersChange: number
  usersChange: number
  revenueChange: number
  productsChange: number
}

export interface ChartData {
  name: string
  revenue: number
  orders: number
}

export interface ProductFilters {
  search: string
  status: 'all' | 'available' | 'unavailable'
  minPrice: number
  maxPrice: number
}

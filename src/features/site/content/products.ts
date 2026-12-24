import type { ProductId } from '@/types/cms'

export const PRODUCTS: Record<ProductId, { label: string; href: string; interest: string }> = {
  ats: { label: 'Sigi ATS', href: '/rekrutmen', interest: 'ats-starter' },
  hris: { label: 'Sigi HR', href: '/hris', interest: 'hris-mobile' },
  mobile: { label: 'Sigi Mobile', href: '/mobile-app', interest: 'hris-mobile' },
}

export const demoHref = (product: ProductId) => `/demo?interest=${PRODUCTS[product].interest}`

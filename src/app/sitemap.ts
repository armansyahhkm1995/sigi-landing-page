import type { MetadataRoute } from 'next'
import { getFeatures, getSolutions } from '@/lib/cms/queries'
import { siteConfig } from '@/lib/site-config'
import { TOOL_SLUGS } from '@/features/tools/tool-slugs'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [features, solutions] = await Promise.all([getFeatures(), getSolutions()])
  const now = new Date()
  const coreRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/rekrutmen', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/hris', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/mobile-app', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/harga', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/demo', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/tools', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/privasi', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/syarat-ketentuan', priority: 0.4, changeFrequency: 'yearly' as const },
  ]

  const detailRoutes = [
    ...features.map((feature) => `/fitur/${feature.slug}`),
    ...solutions.map((solution) => `/solusi/${solution.slug}`),
  ]

  return [
    ...detailRoutes.map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...coreRoutes.map((route) => ({
      url: `${siteConfig.url}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...TOOL_SLUGS.map((slug) => ({
      url: `${siteConfig.url}/tools/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ]
}

import { cache } from 'react'

import featureDocs from '@/lib/cms/data/features.json'
import solutionDocs from '@/lib/cms/data/solutions.json'
import type { Feature, Solution } from '@/types/cms'

// Sumber data saat ini file JSON. Untuk memakai hris-cms, ganti isi fungsi di file ini saja;
// halaman dan komponen hanya mengenal fungsi dan tipe di bawah.

export const getFeatures = cache(async (): Promise<Feature[]> => featureDocs as Feature[])

export const getFeature = cache(async (slug: string) => {
  const features = await getFeatures()
  return features.find((feature) => feature.slug === slug) ?? null
})

export const getSolutions = cache(async (): Promise<Solution[]> => {
  const features = await getFeatures()
  // Sama seperti `depth=1` di REST API: relasi fitur diisi dokumennya.
  return solutionDocs.map((solution) => ({
    ...(solution as Omit<Solution, 'points'>),
    points: solution.points.map((point) => ({
      ...point,
      feature: features.find((feature) => feature.id === point.feature) ?? null,
    })),
  }))
})

export const getSolution = cache(async (slug: string) => {
  const solutions = await getSolutions()
  return solutions.find((solution) => solution.slug === slug) ?? null
})

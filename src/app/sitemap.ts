import { execSync } from 'node:child_process'
import type { MetadataRoute } from 'next'
import { locales } from '@/i18n'
import { CHECK_PATH } from '@/lib/routes'

export const dynamic = 'force-static'

const lastModified: string = (() => {
  try {
    return execSync('git log -1 --format=%cI', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
  } catch {
    return new Date().toISOString()
  }
})()

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alexeibostan.com'

  return ['', CHECK_PATH].flatMap((path) => {
    const languages = Object.fromEntries(
      locales.map((l) => [l, `${baseUrl}/${l}/${path}`])
    )

    return locales.map((locale) => ({
      url: `${baseUrl}/${locale}/${path}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.8,
      alternates: { languages },
    }))
  })
}

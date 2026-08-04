// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.

import { writeFileSync } from "fs"
import { resolve } from "path"

const BASE_URL = "https://infrawatch-portal.lovable.app"

interface SitemapEntry {
  path: string
  lastmod?: string
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never"
  priority?: string
}

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/vulnerability-management", changefreq: "monthly", priority: "0.8" },
  { path: "/security-monitoring", changefreq: "monthly", priority: "0.8" },
  { path: "/threat-intelligence", changefreq: "monthly", priority: "0.8" },
  { path: "/asset-discovery", changefreq: "monthly", priority: "0.8" },
  { path: "/cloud-security", changefreq: "monthly", priority: "0.8" },
  { path: "/incident-response", changefreq: "monthly", priority: "0.8" },
  { path: "/enterprise-security", changefreq: "monthly", priority: "0.8" },
  { path: "/smb-protection", changefreq: "monthly", priority: "0.8" },
  { path: "/cloud-native-security", changefreq: "monthly", priority: "0.8" },
  { path: "/compliance-management", changefreq: "monthly", priority: "0.8" },
  { path: "/about-us", changefreq: "monthly", priority: "0.6" },
  { path: "/careers", changefreq: "monthly", priority: "0.6" },
  { path: "/news-events", changefreq: "weekly", priority: "0.6" },
  { path: "/partner-program", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
]

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  )

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n")
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries))
console.log(`sitemap.xml written (${entries.length} entries)`)

import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/skills", "/projects", "/experience", "/education", "/contact"]

  return routes.map((route, index) => ({
    url: `https://deepak-portfolio.vercel.app${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: index === 0 ? 1 : 0.8,
  }))
}

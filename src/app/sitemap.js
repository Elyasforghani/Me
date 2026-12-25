import { PROJECTS } from '../data/projects'

const BASE_URL = 'https://elyasforghani.com'

export default function sitemap() {
  const lastModified = new Date()

  const staticRoutes = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/works', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  ].map(({ path, changeFrequency, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${BASE_URL}/works/${p.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...projectRoutes]
}

import { MetadataRoute } from 'next'
import { client } from '@/sanity/lib/client'

// Define the shape of your Sanity response
interface SanityPostSlug {
  slug: string;
  publishedAt: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 1. Get the base URL (Production or Localhost)
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://humanjobhunter.com'

  // 2. Define your Static Pages (Hardcoded high-level pages)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9, // High priority because it's a conversion page
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/policies/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/policies/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/referral-and-affiliates`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  // 3. Fetch Dynamic Blog Posts from Sanity
  // We use a GROQ query to get only the data we need (slug & date)
  // This is lightweight and can handle thousands of items easily.
  const posts = await client.fetch<SanityPostSlug[]>(`
    *[_type == "post"] {
      "slug": slug.current,
      publishedAt
    }
  `)

  // 4. Map the posts to the Sitemap format
  const dynamicBlogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.7, // Slightly lower than landing pages, but good for SEO
  }))

  // 5. Merge and Return
  // This creates one large list. Next.js will automatically generate the XML.
  return [...staticRoutes, ...dynamicBlogRoutes]
}
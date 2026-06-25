import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog & News',
  description: 'Latest news, insights, and updates from our construction team.',
}

const posts = [
  {
    slug: 'future-of-sustainable-construction',
    title: 'The Future of Sustainable Construction',
    excerpt: 'How eco-friendly materials and green building practices are reshaping the industry and reducing environmental impact.',
    date: 'June 10, 2025',
    category: 'Industry Insights',
    image: 'https://images.unsplash.com/photo-1541976590-713941681591?w=600&q=80',
  },
  {
    slug: 'how-to-choose-a-contractor',
    title: '5 Things to Look for When Choosing a Contractor',
    excerpt: 'Not all contractors are equal. Here are five critical factors every client should evaluate before signing a contract.',
    date: 'May 22, 2025',
    category: 'Client Guide',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
  },
  {
    slug: 'land-development-101',
    title: 'Land Development 101: From Raw Land to Liveable Space',
    excerpt: 'A step-by-step overview of the land development process, from site assessment to subdivision approval.',
    date: 'April 15, 2025',
    category: 'Land Development',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
  },
]

export default function BlogPage() {
  return (
    <>
      <section
        className="relative pt-40 pb-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative container mx-auto">
          <p className="section-label">Latest Updates</p>
          <h1 className="section-title-light text-5xl">Blog & News</h1>
        </div>
      </section>

      <section className="py-20 bg-brand-light">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.slug} className="bg-white card group overflow-hidden">
              <div
                className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: `url('${post.image}')` }}
              />
              <div className="p-6">
                <span className="text-xs text-brand-gold font-semibold uppercase tracking-wider">
                  {post.category}
                </span>
                <h2 className="font-display text-lg font-semibold text-brand-dark mt-2 mb-3 leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-brand-steel leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-semibold text-brand-gold hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

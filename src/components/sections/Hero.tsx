import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { siteConfig } from '@/data/content'

const highlights = [
  'Licensed & Fully Insured',
  '15+ Years of Experience',
  '350+ Projects Completed',
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1541976590-713941681591?w=1600&q=80')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/40" />

      {/* Content */}
      <div className="relative container mx-auto pt-24 pb-16">
        <div className="max-w-2xl">
          <p className="section-label">
            Building & Land Development Experts
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-6">
            {siteConfig.tagline}
          </h1>

          <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
            {siteConfig.description} Trusted by developers, municipalities, and private clients for over {siteConfig.yearsExperience} years.
          </p>

          {/* Highlights */}
          <ul className="flex flex-col sm:flex-row gap-3 sm:gap-6 mb-10">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle size={16} className="text-brand-gold shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="btn-primary">
              Get a Free Quote
              <ArrowRight size={16} />
            </Link>
            <Link href="/projects" className="btn-outline">
              View Our Work
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold via-yellow-400 to-brand-gold opacity-60" />
    </section>
  )
}

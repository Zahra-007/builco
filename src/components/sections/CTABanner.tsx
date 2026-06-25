import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { siteConfig } from '@/data/content'

export default function CTABanner() {
  return (
    <section
      className="relative py-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-brand-dark/85" />
      <div className="relative container mx-auto text-center">
        <p className="section-label">Ready to Build?</p>
        <h2 className="section-title-light mb-4 max-w-2xl mx-auto">
          Let&apos;s Bring Your Project to Life
        </h2>
        <p className="text-gray-300 mb-10 max-w-lg mx-auto leading-relaxed">
          Contact us today for a free consultation and detailed quote. Our team is ready to
          discuss your vision and make it a reality.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-primary">
            Request a Free Quote
            <ArrowRight size={16} />
          </Link>
          <a href={`tel:${siteConfig.phone}`} className="btn-outline">
            <Phone size={16} />
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  )
}

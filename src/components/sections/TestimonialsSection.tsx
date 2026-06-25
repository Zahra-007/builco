import { Star } from 'lucide-react'
import { testimonials } from '@/data/content'

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-brand-charcoal">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="section-label">Client Feedback</p>
          <h2 className="section-title-light mb-4">What Our Clients Say</h2>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-brand-dark p-8 relative">
              {/* Quote mark */}
              <span className="absolute top-6 right-8 text-brand-gold/20 font-display text-7xl leading-none select-none">
                &ldquo;
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} className="text-brand-gold fill-brand-gold" />
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6 relative z-10">
                {t.content}
              </p>

              <div className="border-t border-gray-700 pt-5">
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-brand-gold text-xs mt-0.5">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

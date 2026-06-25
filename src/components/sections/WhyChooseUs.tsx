import { Shield, Clock, Award, Wrench } from 'lucide-react'

const reasons = [
  {
    icon: <Shield size={24} />,
    title: 'Fully Licensed & Insured',
    description:
      'Every project is backed by comprehensive insurance and full licensing across all jurisdictions we operate in.',
  },
  {
    icon: <Clock size={24} />,
    title: 'On-Time Delivery',
    description:
      'We have a proven track record of meeting project deadlines without compromising on quality or safety.',
  },
  {
    icon: <Award size={24} />,
    title: 'Award-Winning Quality',
    description:
      'Recognized by industry bodies for outstanding construction quality and client satisfaction.',
  },
  {
    icon: <Wrench size={24} />,
    title: 'Expert Tradespeople',
    description:
      'Our team of certified engineers, architects, and tradespeople brings decades of combined expertise.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="relative h-[480px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80')",
              }}
            />
            <div className="absolute inset-0 bg-brand-dark/20" />
            {/* Floating badge */}
            <div className="absolute bottom-8 left-8 bg-brand-gold p-6">
              <p className="text-4xl font-display font-bold text-brand-dark">15+</p>
              <p className="text-sm font-medium text-brand-dark/80 uppercase tracking-wide">
                Years of Excellence
              </p>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <p className="section-label">Why Choose Us</p>
            <h2 className="section-title mb-4">
              We Build More Than Structures — We Build Trust
            </h2>
            <div className="gold-divider" />
            <p className="text-brand-steel mt-6 mb-10 leading-relaxed">
              With over 15 years in the industry, we combine technical excellence with a
              client-first approach to deliver projects that exceed expectations — every time.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-4">
                  <div className="text-brand-gold shrink-0 mt-1">{r.icon}</div>
                  <div>
                    <h4 className="font-semibold text-brand-dark text-sm mb-1">{r.title}</h4>
                    <p className="text-xs text-brand-steel leading-relaxed">{r.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

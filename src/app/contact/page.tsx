import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { siteConfig } from '@/data/content'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with our team for a free quote or consultation.',
}

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section
        className="relative pt-40 pb-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative container mx-auto">
          <p className="section-label">Get In Touch</p>
          <h1 className="section-title-light text-5xl">Contact Us</h1>
        </div>
      </section>

      {/* Contact Body */}
      <section className="py-20 bg-brand-light">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Info */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="section-title mb-3">Let&apos;s Talk</h2>
              <div className="gold-divider" />
              <p className="text-brand-steel mt-5 leading-relaxed text-sm">
                Ready to start your project? Reach out for a free consultation and quote.
                Our team responds within one business day.
              </p>
            </div>

            {[
              { icon: <Phone size={18} />, label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
              { icon: <Mail size={18} />,  label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
              { icon: <MapPin size={18} />, label: 'Address', value: siteConfig.address, href: '#map' },
              { icon: <Clock size={18} />, label: 'Hours', value: 'Mon – Fri: 8am – 6pm', href: undefined },
            ].map((item) => (
              <div key={item.label} className="flex gap-4 items-start">
                <div className="text-brand-gold mt-1 shrink-0">{item.icon}</div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-steel mb-0.5">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a href={item.href} className="text-sm text-brand-dark hover:text-brand-gold transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-brand-dark">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white p-10 shadow-md">
            <h3 className="font-display text-xl font-semibold text-brand-dark mb-6">
              Send Us a Message
            </h3>
            {/* NOTE: Wire this form to a service like Resend, Formspree, or EmailJS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  placeholder="Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-2">
                  Service Interested In
                </label>
                <select className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors bg-white">
                  <option value="">Select a service...</option>
                  <option>General Construction</option>
                  <option>Land Development</option>
                  <option>Architectural Design</option>
                  <option>Project Management</option>
                  <option>Construction Consulting</option>
                  <option>Infrastructure Works</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-2">
                  Message *
                </label>
                <textarea
                  rows={5}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <div id="map" className="h-80 w-full">
        <iframe
          src={siteConfig.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Our Location"
        />
      </div>
    </>
  )
}

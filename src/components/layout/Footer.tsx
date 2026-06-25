import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'
import { siteConfig, navLinks, services } from '@/data/content'

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-400">
      {/* Main Footer */}
      <div className="container mx-auto py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Link href="/" className="inline-block mb-4">
            <span className="text-brand-gold font-display text-2xl font-bold">
              Build<span className="text-white">Co</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed mb-6">
            {siteConfig.description}
          </p>
          <div className="flex gap-3">
            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 bg-gray-800 flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-colors text-white">
              <Facebook size={16} />
            </a>
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 bg-gray-800 flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-colors text-white">
              <Instagram size={16} />
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 bg-gray-800 flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-colors text-white">
              <Linkedin size={16} />
            </a>
            <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 bg-gray-800 flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-colors text-white">
              <Twitter size={16} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm hover:text-brand-gold transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
            Our Services
          </h4>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services#${s.id}`}
                  className="text-sm hover:text-brand-gold transition-colors"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
            Contact Us
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm">
              <MapPin size={16} className="text-brand-gold mt-0.5 shrink-0" />
              {siteConfig.address}
            </li>
            <li>
              <a href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-3 text-sm hover:text-brand-gold transition-colors">
                <Phone size={16} className="text-brand-gold" />
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-sm hover:text-brand-gold transition-colors">
                <Mail size={16} className="text-brand-gold" />
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-brand-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-brand-gold transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

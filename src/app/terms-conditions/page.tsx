import type { Metadata } from 'next'
import { siteConfig } from '@/data/content'

export const metadata: Metadata = { title: 'Terms & Conditions' }

export default function TermsPage() {
  return (
    <section className="pt-40 pb-20">
      <div className="container mx-auto max-w-3xl">
        <h1 className="section-title mb-2">Terms & Conditions</h1>
        <div className="gold-divider mb-8" />
        <div className="prose prose-sm text-brand-steel space-y-6">
          <p>Last updated: January 2025</p>
          <p>
            By accessing or using the {siteConfig.name} website, you agree to be bound by these
            Terms and Conditions. Please read them carefully before using our site.
          </p>
          <h2 className="text-brand-dark font-display text-xl font-semibold mt-8 mb-3">Use of Website</h2>
          <p>
            This website is provided for informational purposes only. You may not use this site
            for any unlawful purpose or in any way that could damage, disable, or impair the site.
          </p>
          <h2 className="text-brand-dark font-display text-xl font-semibold mt-8 mb-3">Intellectual Property</h2>
          <p>
            All content on this website, including text, images, logos, and graphics, is the
            property of {siteConfig.name} and is protected by applicable copyright and trademark laws.
          </p>
          <h2 className="text-brand-dark font-display text-xl font-semibold mt-8 mb-3">Limitation of Liability</h2>
          <p>
            {siteConfig.name} shall not be liable for any indirect, incidental, or consequential
            damages arising from your use of this website or reliance on any information provided.
          </p>
          <h2 className="text-brand-dark font-display text-xl font-semibold mt-8 mb-3">Contact</h2>
          <p>
            For questions about these Terms, contact us at{' '}
            <a href={`mailto:${siteConfig.email}`} className="text-brand-gold">{siteConfig.email}</a>.
          </p>
        </div>
      </div>
    </section>
  )
}

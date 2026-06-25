import type { Metadata } from 'next'
import { siteConfig } from '@/data/content'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-40 pb-20">
      <div className="container mx-auto max-w-3xl">
        <h1 className="section-title mb-2">Privacy Policy</h1>
        <div className="gold-divider mb-8" />
        <div className="prose prose-sm text-brand-steel space-y-6">
          <p>Last updated: January 2025</p>
          <p>
            {siteConfig.name} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, and safeguard your information when
            you visit our website or contact us.
          </p>
          <h2 className="text-brand-dark font-display text-xl font-semibold mt-8 mb-3">Information We Collect</h2>
          <p>
            We may collect personal information you provide directly, such as your name, email
            address, phone number, and project details when you fill out our contact form or
            request a quote.
          </p>
          <h2 className="text-brand-dark font-display text-xl font-semibold mt-8 mb-3">How We Use Your Information</h2>
          <p>
            We use the information collected to respond to inquiries, provide quotes, communicate
            about your project, and improve our services. We do not sell or share your personal
            information with third parties for marketing purposes.
          </p>
          <h2 className="text-brand-dark font-display text-xl font-semibold mt-8 mb-3">Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{' '}
            <a href={`mailto:${siteConfig.email}`} className="text-brand-gold">{siteConfig.email}</a>.
          </p>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '@/data/content'
import CTABanner from '@/components/sections/CTABanner'
import clsx from 'clsx'

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <>
      <section
        className="relative pt-40 pb-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative container mx-auto">
          <p className="section-label">Have Questions?</p>
          <h1 className="section-title-light text-5xl">FAQ</h1>
        </div>
      </section>

      <section className="py-20 bg-brand-light">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <p className="section-label">Common Questions</p>
            <h2 className="section-title mb-4">Frequently Asked Questions</h2>
            <div className="gold-divider mx-auto" />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white shadow-sm">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-7 py-5 text-left"
                >
                  <span className="font-semibold text-brand-dark text-sm pr-4">{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={clsx(
                      'text-brand-gold shrink-0 transition-transform duration-200',
                      open === i && 'rotate-180'
                    )}
                  />
                </button>
                {open === i && (
                  <div className="px-7 pb-6">
                    <p className="text-sm text-brand-steel leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}

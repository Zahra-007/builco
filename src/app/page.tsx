import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import ServicesOverview from '@/components/sections/ServicesOverview'
import ProjectsPreview from '@/components/sections/ProjectsPreview'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import CTABanner from '@/components/sections/CTABanner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesOverview />
      <WhyChooseUs />
      <ProjectsPreview />
      <TestimonialsSection />
      <CTABanner />
    </>
  )
}

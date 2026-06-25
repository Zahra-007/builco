import { siteConfig } from '@/data/content'

const stats = [
  { value: siteConfig.projectsCompleted, label: 'Projects Completed' },
  { value: siteConfig.yearsExperience,   label: 'Years of Experience' },
  { value: siteConfig.clientsSatisfied,  label: 'Satisfied Clients' },
  { value: '100%',                       label: 'Licensed & Insured' },
]

export default function Stats() {
  return (
    <section className="bg-brand-gold py-14">
      <div className="container mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-4xl md:text-5xl font-display font-bold text-brand-dark mb-1">
              {stat.value}
            </p>
            <p className="text-sm font-medium text-brand-dark/80 uppercase tracking-wider">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

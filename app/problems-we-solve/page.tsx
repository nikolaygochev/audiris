import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buildMetadata }   from '@/lib/metadata'
import { Button }          from '@/components/ui/Button'
import { SectionHeading }  from '@/components/ui/SectionHeading'
import { problemsPage } from '@/lib/content'

export const metadata: Metadata = buildMetadata({
  title: 'Problems We Solve',
  description:
    'Releases that break, slow regression testing, missing engineers, unverifiable AI features. Tell Audiris what is going wrong or what you need to build, and an engineer will reply within 1 business day.',
  path: '/problems-we-solve',
})

const { problems, nextSteps, closing } = problemsPage

export default function ProblemsWeSolvePage() {
  return (
    <>
      <section className="pt-14 pb-20 bg-field">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-iris-500">
              {problemsPage.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-[2.75rem] sm:text-6xl font-semibold text-graphite tracking-[-0.03em] leading-[1.05]">
              {problemsPage.title}
            </h1>
            <p className="mt-4 font-display text-[2rem] sm:text-5xl font-semibold text-iris-500 tracking-[-0.03em] leading-[1.05]">
              {problemsPage.subtitle}
            </p>
            <p className="mt-8 text-lg text-dim leading-relaxed max-w-2xl">{problemsPage.body}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={problemsPage.primaryCta.href} size="lg">
                {problemsPage.primaryCta.label}
              </Button>
              <Button href={problemsPage.secondaryCta.href} variant="outline" size="lg">
                {problemsPage.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-graphite/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title={problems.title} subtitle={problems.subtitle} />
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {problems.items.map(item => (
              <li key={item.service}>
                <Link
                  href={`/contact?service=${item.service}`}
                  className="group flex h-full flex-col justify-between gap-8 rounded-sm border border-graphite/10 bg-field p-6 transition-colors duration-200 hover:border-iris-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-500"
                >
                  <span className="font-display text-xl font-semibold text-graphite leading-snug">
                    {item.problem}
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-iris-500">
                    {problems.linkLabel}
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 bg-field">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title={nextSteps.title} />
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {nextSteps.steps.map(step => (
              <li key={step.number} className="flex gap-5">
                <span className="w-10 h-10 rounded-full border-2 border-iris-500 bg-white text-iris-500 flex items-center justify-center font-display font-semibold flex-shrink-0">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-graphite">{step.title}</h3>
                  <p className="mt-2 text-dim leading-relaxed">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 bg-iris-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold tracking-tight text-field">
              {closing.headline}
            </h2>
            <p className="mt-4 text-lg text-iris-100">{closing.subtext}</p>
          </div>
          <Button href={closing.cta.href} variant="white" size="lg" className="self-start lg:self-auto">
            {closing.cta.label}
          </Button>
        </div>
      </section>
    </>
  )
}

'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SourceLinks from '@/components/SourceLinks'
import { RECOMMENDATIONS } from '@/lib/data'

function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay }}
    >
      {children}
    </motion.div>
  )
}

const roadmap = [
  {
    phase: '0-90 days',
    title: 'Fix the biggest service breakdowns first',
    body: 'Focus first on steak temperature mistakes, quoted wait accuracy, and the problems guests notice right away.',
  },
  {
    phase: '3-6 months',
    title: 'Test a few targeted value offers',
    body: 'Try limited bundle tests and add-ons in busy stores instead of broad pricing changes across the system.',
  },
  {
    phase: '6-12 months',
    title: 'Make the fixes part of store routines',
    body: 'Turn complaint tracking, coaching, and follow-up into a regular process so improvements hold as the company grows.',
  },
]

function RecommendationMark({ index }: { index: number }) {
  const marks = [
    <>
      <span className="h-1.5 w-8 rounded-full bg-[var(--red)]" />
      <span className="mt-1 h-1.5 w-5 rounded-full bg-[var(--orange)]" />
    </>,
    <>
      <span className="h-7 w-1.5 rounded-full bg-[var(--red)]" />
      <span className="absolute h-4 w-4 rounded-full border-2 border-[var(--orange)] bg-white" />
    </>,
    <>
      <span className="h-7 w-7 rounded-[0.7rem] border-2 border-[var(--red)]" />
      <span className="absolute h-2.5 w-2.5 rounded-full bg-[var(--gold)]" />
    </>,
    <>
      <span className="h-7 w-7 rounded-[0.55rem] border-2 border-[var(--red)]" />
      <span className="absolute h-3 w-5 rounded-sm bg-[var(--orange)]" />
    </>,
  ]

  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffd45c,#bf3d28)]">
      <div className="relative flex flex-col items-center justify-center">{marks[index]}</div>
    </div>
  )
}

export default function TheSolution() {
  return (
    <section id="solution" className="scroll-mt-24 pt-10 pb-16 md:pt-14 md:pb-24">
      <div className="section-shell">
        <FadeIn>
          <span className="eyebrow">Making the Wait Worth It</span>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <h2 className="section-title">
                Protect the value promise
                <span className="block text-[var(--red)]">by fixing the experience where it breaks</span>
              </h2>
              <p className="section-copy mt-6">
                The recommendation is not to reinvent Texas Roadhouse. It is to tighten the operating
                system around the exact moments that weaken guest trust in the current evidence set.
              </p>
              <SourceLinks
                className="mt-5"
                prefix="Built from:"
                items={[
                  {
                    href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                    label: 'Texas Roadhouse 2025 10-K',
                  },
                  {
                    href: '/sources/Customer%20Survey%20Analysis.pdf',
                    label: 'Customer Survey Analysis',
                  },
                  {
                    href: '/sources/Apify%20reviews.xlsx',
                    label: 'Apify Reviews Workbook',
                  },
                  {
                    href: '/sources/Interview%20Question%20TXRH.pdf',
                    label: 'Interview Question TXRH',
                  },
                ]}
              />
            </div>

            <div className="ink-card p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Strategic recommendation</p>
              <p className="mt-4 font-display text-3xl leading-tight text-white">
                Keep the brand recognizable in front of house while making execution more disciplined
                behind the scenes.
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-5 xl:grid-cols-2">
          {RECOMMENDATIONS.map((item, index) => (
            <FadeIn key={item.num} delay={index * 0.05}>
              <div className="paper-card h-full p-6 md:p-7">
                <div className="flex items-start gap-4">
                  <RecommendationMark index={index} />
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="poster-label">{item.num}</span>
                      <p className="font-display text-3xl text-[var(--ink)]">{item.title}</p>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.support.map((source) => (
                        <span
                          key={source}
                          className="rounded-full bg-[rgba(255,212,92,0.2)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--red)]"
                        >
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-3">
                  {item.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="rounded-[1.2rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.86)] px-4 py-3 text-sm leading-7 text-[var(--ink-soft)]"
                    >
                      {bullet}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
          <FadeIn delay={0.08}>
            <div className="sun-card h-full p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Implementation roadmap</p>
              <div className="mt-6 space-y-5">
                {roadmap.map((item, index) => (
                  <div key={item.phase} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(130,85,45,0.14)] bg-white/80 text-sm font-semibold text-[var(--red)]">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--red)]">{item.phase}</p>
                      <p className="mt-1 font-display text-2xl text-[var(--ink)]">{item.title}</p>
                      <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.14}>
            <div className="paper-card h-full p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Risks to watch</p>
              <div className="mt-5 grid gap-4">
                {[
                  {
                    title: 'Price trust can erode quickly',
                    body: 'If bundle tests feel like hidden price increases, the company could weaken a value position the survey still shows as important.',
                  },
                  {
                    title: 'Training fixes need store-level follow-through',
                    body: 'A recommendation about consistency only works if restaurant teams can actually execute it during peak periods.',
                  },
                  {
                    title: 'Growth can outpace quality control',
                    body: 'New units help revenue, but they also increase the number of places where guest-visible inconsistency can happen.',
                  },
                ].map((risk) => (
                  <div key={risk.title} className="rounded-[1.3rem] bg-[rgba(191,61,40,0.06)] px-4 py-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--red)]">{risk.title}</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{risk.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[1.45rem] bg-[var(--ink)] px-5 py-5 text-[#fff6e9]">
                <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Bottom line</p>
                <p className="mt-3 text-sm leading-7 text-[#f1dfca]">
                  The strongest version of this strategy is disciplined rather than flashy. The best
                  recommendations here are the ones the evidence can already support.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

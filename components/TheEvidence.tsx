'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SourceLinks from '@/components/SourceLinks'
import ServerAvatar from '@/components/ServerAvatar'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  CITY_DATA,
  EARNINGS_DATA,
  FINANCIAL_WATCHPOINTS,
  GUEST_QUOTES,
  INTERVIEW_DATA,
  MARGIN_DATA,
  PRICE_PERCEPTION_DATA,
  PROBLEMS_DATA,
  REVENUE_DATA,
  STOCK_DASHBOARD,
  STOCK_SIGNALS,
  STRENGTHS_DATA,
  SURVEY_DATA,
  SYSTEM_SCALE_DATA,
  VALIDATION_STACK,
  WAIT_TIME_DATA,
} from '@/lib/data'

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

const tooltipStyle = {
  background: 'rgba(255,252,246,0.96)',
  border: '1px solid rgba(130,85,45,0.18)',
  borderRadius: '16px',
  color: '#2c2019',
  boxShadow: '0 18px 50px rgba(85,51,24,0.12)',
}

const receiptTabs = [
  { id: 'revenue', label: 'Revenue' },
  { id: 'margins', label: 'Margins' },
  { id: 'earnings', label: 'Earnings' },
  { id: 'pricing', label: 'Price signal' },
]

const chartText = {
  tick: '#6f594a',
  red: '#bf3d28',
  orange: '#df7a2f',
  gold: '#f3b23c',
  brown: '#82552d',
  tan: '#cfac83',
}

const proofThemes = [
  {
    id: 'steak',
    label: 'Steak accuracy',
    eyebrow: 'Brand promise',
    title: 'The core item gets judged hardest',
    summary:
      'The most repeated miss is also the one guests notice fastest. When steak temperature is wrong, Texas Roadhouse is not just losing a plate. It is missing on the thing the concept is built around.',
    cards: [
      {
        label: 'Review workbook',
        headline: '52 steak cook issues lead the complaint list',
        body: 'The review analysis puts steak doneness ahead of every other negative theme, which makes it the clearest recurring operating miss in the sample.',
        sources: [
          { href: '/sources/Apify%20reviews.xlsx', label: 'Apify Reviews Workbook' },
        ],
      },
      {
        label: 'Server interview',
        headline: 'Grace names temperature as the complaint she hears most',
        body: 'The interview does not add a new issue. It confirms the same one already showing up in the review data from the guest side.',
        sources: [
          { href: '/sources/Interview%20Question%20TXRH.pdf', label: 'Interview Question TXRH' },
        ],
      },
      {
        label: 'Financial view',
        headline: 'Remakes matter more when food cost and margins are moving the wrong way',
        body: 'The financial analysis shows food and beverage cost at 35.0% of sales in 2025 while restaurant margin narrowed, leaving less room for preventable kitchen waste.',
        sources: [
          { href: '/sources/TXRH_Financial_Analysis.pptx', label: 'TXRH Financial Analysis' },
          { href: '/sources/Texas%20Roadhouse%2010k%20report.pdf', label: 'Texas Roadhouse 2025 10-K' },
        ],
      },
      {
        label: 'Company context',
        headline: 'Steak is the center of the offer',
        body: 'The company and presentation materials frame hand-cut steaks as a core part of the concept, so misses here are harder to hide than smaller service errors.',
        sources: [
          { href: '/sources/Texas_Roadhouse_Presentation.pptx', label: 'Texas Roadhouse Presentation' },
          { href: '/sources/TX%20Roadhouse%20Presentation.pptx', label: 'TX Roadhouse Presentation' },
        ],
      },
    ],
  },
  {
    id: 'waits',
    label: 'Quoted waits',
    eyebrow: 'Capacity pressure',
    title: 'The host stand can undo the value story',
    summary:
      'Waits are not unusual for a busy restaurant. The problem is when the quote, the actual wait, and the guest expectation stop matching. That is where frustration starts to feel like a trust issue.',
    cards: [
      {
        label: 'Review workbook',
        headline: 'Wait complaints show up repeatedly, including 22 mentions of 1+ hour waits',
        body: 'The review data shows that queue frustration is not isolated to a single store or one rough night.',
        sources: [
          { href: '/sources/Apify%20reviews.xlsx', label: 'Apify Reviews Workbook' },
        ],
      },
      {
        label: 'Server interview',
        headline: 'Kayla points to game-day spikes and long waits',
        body: 'Her interview gives store-level context for when the wait issue gets worse and why the guest feels it so clearly.',
        sources: [
          { href: '/sources/Interview%20Question%20TXRH.pdf', label: 'Interview Question TXRH' },
        ],
      },
      {
        label: 'Survey check',
        headline: '31% of respondents were first-time visitors',
        body: 'A first impression has more weight when so many guests are still early in the relationship with the brand.',
        sources: [
          { href: '/sources/Customer%20Survey%20Analysis.pdf', label: 'Customer Survey Analysis' },
        ],
      },
      {
        label: 'External context',
        headline: 'Guests have options when value and convenience slip',
        body: 'The external analysis frames casual dining as a competitive, value-sensitive category, which means long or poorly managed waits can push diners to alternatives.',
        sources: [
          { href: '/sources/Texas_Roadhouse_External_Analysis.pptx', label: 'Texas Roadhouse External Analysis' },
          { href: '/sources/Texas%20Roadhouse%2010k%20report.pdf', label: 'Texas Roadhouse 2025 10-K' },
        ],
      },
    ],
  },
  {
    id: 'value',
    label: 'Value trust',
    eyebrow: 'Guest perception',
    title: 'Guests still believe in the value story, but not automatically',
    summary:
      'Texas Roadhouse still benefits from a strong value reputation. The evidence is better read as “worth protecting” than “too strong to break.”',
    cards: [
      {
        label: 'Survey scores',
        headline: 'Bang for buck still leads at 3.9 out of 5',
        body: 'The survey keeps the value story intact, but the number is solid rather than untouchable, which matters if experience quality slips.',
        sources: [
          { href: '/sources/Customer%20Survey%20Analysis.pdf', label: 'Customer Survey Analysis' },
        ],
      },
      {
        label: 'Review workbook',
        headline: 'Value shows up as a strength, but the highest price bucket rates much lower',
        body: 'Positive review language still includes value for money, while the $100+ bucket drops to a 3.59 food rating in the pricing view.',
        sources: [
          { href: '/sources/Apify%20reviews.xlsx', label: 'Apify Reviews Workbook' },
        ],
      },
      {
        label: 'External context',
        headline: 'Consumer trade-down risk is already part of the industry picture',
        body: 'The external analysis flags value sensitivity and lower-income budget pressure, which makes Texas Roadhouse’s mid-priced positioning an advantage worth protecting.',
        sources: [
          { href: '/sources/Texas_Roadhouse_External_Analysis.pptx', label: 'Texas Roadhouse External Analysis' },
        ],
      },
      {
        label: 'Market lens',
        headline: 'The market still rewards growth, but not careless erosion of the concept',
        body: 'The stock workbook supports the idea that investors still expect durable same-store performance, not a short-lived price-driven bump.',
        sources: [
          { href: '/sources/TXRH%20Stock%20Analysis.xlsx', label: 'TXRH Stock Analysis Workbook' },
        ],
      },
    ],
  },
  {
    id: 'scale',
    label: 'Scale discipline',
    eyebrow: 'Operating model',
    title: 'Growth is a strength until consistency drifts',
    summary:
      'The company is large enough that execution problems do not stay local for long. That is why the scale story and the operating story have to be read together.',
    cards: [
      {
        label: '10-K base',
        headline: '816 restaurants and about 101,000 employees create a very large operating platform',
        body: 'With 714 company-owned locations, the burden of consistency sits mostly inside the company rather than being pushed out to franchisees.',
        sources: [
          { href: '/sources/Texas%20Roadhouse%2010k%20report.pdf', label: 'Texas Roadhouse 2025 10-K' },
        ],
      },
      {
        label: 'Financial workbook',
        headline: '$8.7M AUV and $342M in free cash flow show the system is productive',
        body: 'Those numbers strengthen the idea that Texas Roadhouse has a real engine. They also raise the cost of letting execution weaken as the base expands.',
        sources: [
          { href: '/sources/TXRH%20Financials%20excel.xlsx', label: 'TXRH Financials Workbook' },
          { href: '/sources/TXRH_Financial_Analysis.pptx', label: 'TXRH Financial Analysis' },
        ],
      },
      {
        label: 'Stock workbook',
        headline: 'The pullback from peak shows investors are rechecking how much future growth is priced in',
        body: 'That does not erase the long-run stock story. It does suggest the market is sensitive to whether growth stays efficient and believable.',
        sources: [
          { href: '/sources/TXRH%20Stock%20Analysis.xlsx', label: 'TXRH Stock Analysis Workbook' },
        ],
      },
      {
        label: 'Presentation decks',
        headline: 'The culture and growth story only hold if stores keep delivering the basics',
        body: 'Both presentation decks emphasize people-first culture, comp growth, and brand consistency, which makes store-level follow-through part of the strategy rather than a side note.',
        sources: [
          { href: '/sources/Texas_Roadhouse_Presentation.pptx', label: 'Texas Roadhouse Presentation' },
          { href: '/sources/TX%20Roadhouse%20Presentation.pptx', label: 'TX Roadhouse Presentation' },
        ],
      },
    ],
  },
] as const

const realisticMapPoints: Record<string, { x: number; y: number }> = {
  WA: { x: 112, y: 92 },
  CA: { x: 146, y: 264 },
  AZ: { x: 224, y: 306 },
  CO: { x: 396, y: 209 },
  TX: { x: 534, y: 348 },
  IN: { x: 694, y: 181 },
  OH: { x: 760, y: 176 },
  PA: { x: 832, y: 160 },
  NC: { x: 820, y: 272 },
  FL: { x: 897, y: 394 },
}

function HeatMapCard() {
  const stateScores = CITY_DATA.map((item) => ({
    ...item,
    point: realisticMapPoints[item.state],
  })).filter((item): item is (typeof CITY_DATA)[number] & { point: { x: number; y: number } } => Boolean(item.point))

  const scoreColor = (score: number) => {
    if (score >= 4.4) return '#bf3d28'
    if (score >= 4.25) return '#df7a2f'
    if (score >= 4.1) return '#f3b23c'
    return '#cfac83'
  }

  return (
    <div className="ticket-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Sampled U.S. markets</p>
          <h3 className="mt-2 font-display text-3xl">Directional sentiment map</h3>
        </div>
        <span className="poster-label">10 workbook locations</span>
      </div>

      <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
        This is a directional map built from the 10 locations in the review workbook. It is not a
        nationwide census, so it should be read as a sampled comparison, not a full U.S. heat map.
      </p>

      <div className="mt-6 rounded-[1.45rem] border border-[rgba(130,85,45,0.12)] bg-white/74 p-4">
        <div
          className="relative overflow-hidden rounded-[1.25rem] border border-[rgba(130,85,45,0.1)] bg-[linear-gradient(180deg,rgba(255,252,246,0.96),rgba(255,245,230,0.92))] p-4"
          role="img"
          aria-label="Sampled state sentiment map using 10 review locations"
        >
          <svg viewBox="0 0 980 520" className="h-auto w-full" aria-hidden="true">
            <g opacity="0.9">
              <path
                d="M92 103L108 63L152 58L182 71L181 98L171 132L180 166L208 190L246 217L286 234L318 263L358 269L398 286L447 286L484 303L520 305L558 329L611 328L632 301L676 297L720 309L754 296L788 262L820 256L839 236L853 204L881 191L905 199L948 196L957 162L945 123L915 104L880 80L842 62L801 37L737 41L679 29L626 19L586 25L546 0L505 12L457 6L423 19L380 3L335 10L300 29L253 29L214 48L171 47L148 62L116 63Z"
                fill="rgba(238,224,198,0.56)"
                stroke="rgba(130,85,45,0.28)"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <path
                d="M858 322L883 356L911 344L925 366L919 396L884 406L870 385L873 355L848 323Z"
                fill="rgba(238,224,198,0.56)"
                stroke="rgba(130,85,45,0.28)"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <path
                d="M20 395L45 378L80 381L96 398L91 426L69 438L42 432L22 415Z"
                fill="rgba(238,224,198,0.56)"
                stroke="rgba(130,85,45,0.24)"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path
                d="M120 432L132 426L146 431L139 443L126 441Z"
                fill="rgba(238,224,198,0.56)"
                stroke="rgba(130,85,45,0.24)"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M152 446L164 439L177 443L170 455L158 454Z"
                fill="rgba(238,224,198,0.56)"
                stroke="rgba(130,85,45,0.24)"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M184 452L196 446L210 450L202 462L189 460Z"
                fill="rgba(238,224,198,0.56)"
                stroke="rgba(130,85,45,0.24)"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              <g stroke="rgba(130,85,45,0.14)" strokeWidth="3" fill="none" strokeLinecap="round">
                <path d="M150 63L148 140L180 166L209 191" />
                <path d="M214 48L214 213L246 218" />
                <path d="M300 29L300 248" />
                <path d="M380 3L380 278" />
                <path d="M457 6L457 289" />
                <path d="M546 0L546 325" />
                <path d="M626 19L626 300" />
                <path d="M679 29L679 293" />
                <path d="M737 41L737 293" />
                <path d="M801 37L801 258" />
                <path d="M842 62L842 224" />
                <path d="M116 63L171 62L214 48L253 48L300 29L335 10L380 3L423 19L457 6L505 12L546 0L586 25L626 19L679 29L737 41L801 37" />
                <path d="M181 98L230 98L278 98L326 116L372 116L423 127L472 127L520 145L571 145L620 158L670 158L719 169L766 169L814 178L853 204" />
                <path d="M246 217L286 234L318 263L358 269L398 286L447 286L484 303L520 305L558 329L611 328L632 301L676 297L720 309L754 296L788 262L820 256" />
              </g>
            </g>

            <g>
              {stateScores.map((item) => (
                <g key={item.state} transform={`translate(${item.point.x} ${item.point.y})`}>
                  <circle
                    r="39"
                    fill={scoreColor(item.composite)}
                    stroke="rgba(255,255,255,0.92)"
                    strokeWidth="6"
                    filter="drop-shadow(0 10px 18px rgba(44,32,25,0.16))"
                  />
                  <text
                    y="8"
                    textAnchor="middle"
                    fontSize="16"
                    fontWeight="700"
                    fill="#fffdf8"
                    style={{ letterSpacing: '0.03em' }}
                  >
                    {item.state}
                  </text>
                </g>
              ))}
            </g>
          </svg>
        </div>

        <div className="mt-4 flex flex-wrap gap-3 text-xs uppercase tracking-[0.16em] text-[var(--ink-soft)]">
          {[
            { label: '4.40 and up', color: '#bf3d28' },
            { label: '4.25 to 4.39', color: '#df7a2f' },
            { label: '4.10 to 4.24', color: '#f3b23c' },
            { label: 'Below 4.10', color: '#cfac83' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 rounded-full border border-white/80"
                style={{ background: item.color }}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {stateScores.map((item) => (
          <div
            key={item.state}
            className="flex items-center justify-between rounded-2xl bg-white/70 px-4 py-3 text-sm"
          >
            <span className="text-[var(--ink)]">{item.stateName}</span>
            <span className="font-semibold text-[var(--red)]">{item.composite.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <SourceLinks
        items={[
          {
            href: '/sources/Apify%20reviews.xlsx',
            label: 'Apify Reviews Workbook',
          },
        ]}
      />
    </div>
  )
}

export default function TheEvidence() {
  const [activeTab, setActiveTab] = useState('revenue')
  const [activeProofTheme, setActiveProofTheme] = useState<(typeof proofThemes)[number]['id']>('steak')
  const [playingVoice, setPlayingVoice] = useState<string | null>(null)
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({})

  const selectedProofTheme =
    proofThemes.find((theme) => theme.id === activeProofTheme) ?? proofThemes[0]

  const sortedCities = [...CITY_DATA].sort((a, b) => b.composite - a.composite)

  const stopAllAudio = (except?: string) => {
    Object.entries(audioRefs.current).forEach(([name, audio]) => {
      if (!audio || name === except) return
      audio.pause()
      audio.currentTime = 0
    })
  }

  const startPreview = async (name: string) => {
    const audio = audioRefs.current[name]
    if (!audio) return

    stopAllAudio(name)
    try {
      audio.currentTime = 0
      await audio.play()
      setPlayingVoice(name)
    } catch {
      setPlayingVoice(null)
    }
  }

  const stopPreview = (name: string) => {
    const audio = audioRefs.current[name]
    if (!audio) return
    audio.pause()
    audio.currentTime = 0
    setPlayingVoice((current) => (current === name ? null : current))
  }

  const togglePreview = async (name: string) => {
    const audio = audioRefs.current[name]
    if (!audio) return

    if (!audio.paused) {
      stopPreview(name)
      return
    }

    await startPreview(name)
  }

  return (
    <section id="evidence" className="scroll-mt-24 py-16 md:py-24">
      <div className="section-shell">
        <FadeIn>
          <span className="eyebrow">Taking a Look at the Receipts</span>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1.04fr_0.96fr]">
            <div>
              <h2 className="section-title">
                The evidence is strongest
                <span className="block text-[var(--red)]">when the sources agree</span>
              </h2>
              <p className="section-copy mt-6">
                The financials, survey, review mining, and employee interviews align around the same
                story. Growth is real, but the guest-facing weak spots are real too.
              </p>
              <SourceLinks
                className="mt-5"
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
                    href: '/sources/Interview%20Question%20TXRH.pdf',
                    label: 'Interview Question TXRH',
                  },
                  {
                    href: '/sources/Apify%20reviews.xlsx',
                    label: 'Apify Reviews Workbook',
                  },
                ]}
              />
            </div>

            <div className="sun-card p-6">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { value: '10', label: 'Markets reviewed' },
                  { value: '616', label: 'Reviews with text' },
                  { value: '2', label: 'Employee interviews' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.2rem] border border-[rgba(130,85,45,0.14)] bg-white/72 px-4 py-4 text-center"
                  >
                    <p className="font-display text-3xl text-[var(--red)]">{item.value}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[var(--ink-soft)]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="source-note mt-4">
                Review workbook totals: 1,000 reviews analyzed, 869 with ratings, 616 with text.
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="mt-10 grid items-start gap-6 xl:grid-cols-[1.04fr_0.96fr]">
          <FadeIn delay={0.06}>
            <div className="ticket-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Financial receipts</p>
                  <h3 className="mt-2 font-display text-3xl">Revenue is rising even as execution concerns persist</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {receiptTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={activeTab === tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                        activeTab === tab.id
                          ? 'bg-[var(--red)] text-white'
                          : 'bg-white text-[var(--ink-soft)] hover:bg-[rgba(255,212,92,0.22)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="chart-panel mt-6 h-[22rem]">
                {activeTab === 'revenue' && (
                  <div className="h-full" role="img" aria-label="Bar chart of revenue increasing from 2023 to 2025">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={REVENUE_DATA}>
                        <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                        <XAxis dataKey="year" tick={{ fill: chartText.tick, fontSize: 11 }} />
                        <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}B`} />
                        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${(v / 1000).toFixed(2)}B`, 'Revenue']} />
                        <Bar dataKey="revenue" fill={chartText.red} radius={[10, 10, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {activeTab === 'margins' && (
                  <div className="h-full" role="img" aria-label="Line chart comparing restaurant margin and net margin between 2024 and 2025">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={MARGIN_DATA}>
                        <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                        <XAxis dataKey="year" tick={{ fill: chartText.tick, fontSize: 11 }} />
                        <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v}%`} />
                        <Legend />
                        <Bar dataKey="restaurantMargin" name="Restaurant margin" fill={chartText.red} radius={[10, 10, 0, 0]} />
                        <Line type="monotone" dataKey="netMargin" name="Net margin" stroke={chartText.gold} strokeWidth={3} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {activeTab === 'earnings' && (
                  <div className="h-full" role="img" aria-label="Combined chart of net income and EPS for 2024 and 2025">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={EARNINGS_DATA}>
                        <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                        <XAxis dataKey="year" tick={{ fill: chartText.tick, fontSize: 11 }} />
                        <YAxis yAxisId="left" tick={{ fill: chartText.tick, fontSize: 11 }} />
                        <YAxis yAxisId="right" orientation="right" tick={{ fill: chartText.tick, fontSize: 11 }} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Legend />
                        <Bar yAxisId="left" dataKey="netIncome" name="Net income ($M)" fill={chartText.orange} radius={[10, 10, 0, 0]} />
                        <Line yAxisId="right" type="monotone" dataKey="eps" name="EPS" stroke={chartText.brown} strokeWidth={3} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {activeTab === 'pricing' && (
                  <div className="h-full" role="img" aria-label="Bar chart showing average food rating by price bucket">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={PRICE_PERCEPTION_DATA}>
                        <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                        <XAxis dataKey="bucket" tick={{ fill: chartText.tick, fontSize: 11 }} />
                        <YAxis domain={[0, 5]} tick={{ fill: chartText.tick, fontSize: 11 }} tickFormatter={(v) => `${v}/5`} />
                        <Tooltip
                          contentStyle={tooltipStyle}
                          formatter={(v: number, _name, entry) => [
                            `${v.toFixed(2)} / 5`,
                            `${entry?.payload?.reviews ?? 0} reviews`,
                          ]}
                        />
                        <Bar dataKey="foodRating" fill={chartText.gold} radius={[10, 10, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              <SourceLinks
                items={[
                  {
                    href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                    label: 'Texas Roadhouse 2025 10-K',
                  },
                  {
                    href: '/sources/TXRH%20Financials%20excel.xlsx',
                    label: 'TXRH Financials Workbook',
                  },
                  {
                    href: '/sources/TXRH_Financial_Analysis.pptx',
                    label: 'TXRH Financial Analysis',
                  },
                  {
                    href: '/sources/TXRH%20Stock%20Analysis.xlsx',
                    label: 'TXRH Stock Analysis Workbook',
                  },
                  {
                    href: '/sources/Apify%20reviews.xlsx',
                    label: 'Apify Reviews Workbook',
                  },
                ]}
                prefix="Sources:"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="ticket-card h-full">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Scale check</p>
                  <h3 className="mt-2 font-display text-3xl">More restaurants means more operating exposure</h3>
                </div>
                <span className="poster-label">10-K counts</span>
              </div>

              <div className="chart-panel mt-6 h-[22rem]">
                <div className="h-full" role="img" aria-label="Grouped bar chart comparing company-owned and franchised restaurants in 2024 and 2025">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SYSTEM_SCALE_DATA}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                      <XAxis dataKey="year" tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Legend />
                      <Bar dataKey="companyOwned" name="Company-owned" fill={chartText.red} radius={[10, 10, 0, 0]} />
                      <Bar dataKey="franchised" name="Franchised" fill={chartText.tan} radius={[10, 10, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  { label: '2025 comparable sales', value: '+4.9%' },
                  { label: '2025 revenue change', value: '+9.4%' },
                  { label: '2025 net income change', value: '-6.5%' },
                  { label: '2025 employees', value: '101,000' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.2rem] border border-[rgba(130,85,45,0.12)] bg-white/74 px-4 py-4"
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                    <p className="mt-2 font-display text-3xl text-[var(--red)]">{item.value}</p>
                  </div>
                ))}
              </div>

              <SourceLinks
                items={[
                  {
                    href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                    label: 'Texas Roadhouse 2025 10-K',
                  },
                  {
                    href: '/sources/TXRH%20Financials%20excel.xlsx',
                    label: 'TXRH Financials Workbook',
                  },
                ]}
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.13}>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[0.98fr_1.02fr]">
            <div className="ticket-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Market read</p>
                  <h3 className="mt-2 font-display text-3xl">The stock workbook shows confidence, but not complacency</h3>
                </div>
                <span className="poster-label">Investor lens</span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {STOCK_DASHBOARD.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.2rem] border border-[rgba(130,85,45,0.12)] bg-white/74 px-4 py-4"
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                    <p className="mt-2 font-display text-3xl text-[var(--red)]">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4">
                {STOCK_SIGNALS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[1.25rem] bg-[rgba(255,248,233,0.82)] px-4 py-4"
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                  </div>
                ))}
              </div>

              <SourceLinks
                items={[
                  {
                    href: '/sources/TXRH%20Stock%20Analysis.xlsx',
                    label: 'TXRH Stock Analysis Workbook',
                  },
                ]}
              />
            </div>

            <div className="paper-card p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Why it fits here</p>
              <h3 className="mt-2 font-display text-3xl">The market view supports the same story as the operating view</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
                This workbook does not replace the 10-K. It adds another angle: even with strong
                long-run appreciation, the stock data still points to sensitivity around margins,
                seasonality, and how much future growth investors are willing to price in.
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
                That makes the site&apos;s core argument stronger. The issue is not whether Texas
                Roadhouse has momentum. It is whether the company can keep translating that momentum
                into reliable guest experience and durable economics.
              </p>

              <div className="mt-5 rounded-[1.35rem] bg-[var(--ink)] px-5 py-5 text-[#fff6e9]">
                <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Best use of this source</p>
                <p className="mt-3 text-sm leading-7 text-[#f1dfca]">
                  It works best as supporting financial context, not as the main thesis by itself.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.135}>
          <div className="mt-6 paper-card p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Balance sheet and cash flow</p>
                <h3 className="mt-2 font-display text-3xl">The financial analysis adds another layer of proof</h3>
              </div>
              <span className="poster-label">Workbook and deck</span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {FINANCIAL_WATCHPOINTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.3rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.78)] p-4"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                  <p className="mt-2 font-display text-3xl text-[var(--red)]">{item.value}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.3rem] bg-[rgba(171,67,41,0.06)] px-4 py-4">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
                  Why this matters to the story
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                  The added financial sources reinforce the same theme already visible in the 10-K:
                  the company still generates sales and cash at scale, but it has less room to absorb
                  cost mistakes than the topline alone might suggest.
                </p>
              </div>
              <div className="rounded-[1.3rem] bg-white/82 px-4 py-4">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                  What they validate
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                  They help confirm margin compression, capital intensity, shareholder return choices,
                  and the importance of unit-level productivity as Texas Roadhouse keeps expanding.
                </p>
              </div>
            </div>

            <SourceLinks
              items={[
                {
                  href: '/sources/TXRH%20Financials%20excel.xlsx',
                  label: 'TXRH Financials Workbook',
                },
                {
                  href: '/sources/TXRH_Financial_Analysis.pptx',
                  label: 'TXRH Financial Analysis',
                },
              ]}
            />
          </div>
        </FadeIn>

        <div className="mt-6 grid items-start gap-6 xl:grid-cols-[0.98fr_1.02fr]">
          <FadeIn delay={0.06}>
            <div className="ticket-card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Review scorecard</p>
                  <h3 className="mt-2 font-display text-3xl">The sampled markets are mostly positive, but not uniform</h3>
                </div>
                <span className="poster-label">Composite rating</span>
              </div>

              <div className="chart-panel mt-6 h-[18rem] lg:h-[20rem]">
                <div className="h-full" role="img" aria-label="Horizontal bar chart ranking sampled states by composite score">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sortedCities} layout="vertical" margin={{ left: 8 }}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" horizontal={false} />
                      <XAxis type="number" domain={[3.8, 4.6]} tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <YAxis type="category" dataKey="stateName" width={130} tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => v.toFixed(2)} />
                      <Bar dataKey="composite" name="Composite score" fill={chartText.red} radius={[0, 10, 10, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <SourceLinks
                items={[
                  {
                    href: '/sources/Apify%20reviews.xlsx',
                    label: 'Apify Reviews Workbook',
                  },
                ]}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <HeatMapCard />
          </FadeIn>
        </div>

        <FadeIn delay={0.14}>
          <div className="mt-6 paper-card p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Validation base</p>
                <h3 className="mt-2 font-display text-3xl">Each source checks a different part of the story</h3>
              </div>
              <span className="poster-label">Linked on-site</span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {VALIDATION_STACK.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[1.35rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.8)] p-4 no-underline hover:border-[rgba(191,61,40,0.22)] hover:bg-white"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                  <p className="mt-2 font-display text-3xl text-[var(--red)]">{item.value}</p>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--ink)]">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                </a>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.16}>
          <div className="mt-6 paper-card p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Cross-check the evidence</p>
                <h3 className="mt-2 font-display text-3xl">Follow one issue across every source</h3>
              </div>
              <span className="poster-label">Interactive proof board</span>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--ink-soft)]">
              The clearest way to test the story is to follow one pressure point at a time. Each view
              below pulls together the review workbook, survey, interviews, financial materials, and
              supporting decks around the same question.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {proofThemes.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  aria-pressed={activeProofTheme === theme.id}
                  onClick={() => setActiveProofTheme(theme.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                    activeProofTheme === theme.id
                      ? 'bg-[var(--ink)] text-[#fff6e9] shadow-[0_12px_30px_rgba(44,32,25,0.14)]'
                      : 'bg-[rgba(255,248,233,0.88)] text-[var(--brown)] hover:bg-white'
                  }`}
                >
                  {theme.label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
              <div className="rounded-[1.45rem] bg-[var(--ink)] px-5 py-5 text-[#fff6e9]">
                <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">{selectedProofTheme.eyebrow}</p>
                <p className="mt-3 font-display text-3xl leading-tight">{selectedProofTheme.title}</p>
                <p className="mt-4 text-sm leading-7 text-[#f1dfca]">{selectedProofTheme.summary}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {selectedProofTheme.cards.map((card) => (
                  <div
                    key={card.headline}
                    className="rounded-[1.35rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.82)] p-4"
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{card.label}</p>
                    <p className="mt-2 font-semibold uppercase tracking-[0.08em] text-[var(--ink)]">
                      {card.headline}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{card.body}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {card.sources.map((source) => (
                        <a
                          key={source.href}
                          href={source.href}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-[rgba(130,85,45,0.14)] bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--red)] no-underline hover:border-[rgba(191,61,40,0.2)] hover:text-[var(--ink)]"
                        >
                          {source.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-2 2xl:grid-cols-4">
          <FadeIn delay={0.04}>
            <div className="ticket-card h-full">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">What customers like most</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                Bread, speed, steak quality, and value still drive the strongest positive reactions in
                the review sample.
              </p>
              <div className="chart-panel mt-4 h-60">
                <div className="h-full" role="img" aria-label="Bar chart of top positive review themes">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={STRENGTHS_DATA}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: chartText.tick, fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={52} />
                      <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v} mentions`} />
                      <Bar dataKey="mentions" fill={chartText.gold} radius={[10, 10, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <SourceLinks
                items={[
                  {
                    href: '/sources/Apify%20reviews.xlsx',
                    label: 'Apify Reviews Workbook',
                  },
                ]}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="ticket-card h-full">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Top operational misses</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                The biggest breakdowns are not random. Steak cook issues, order errors, and waits lead
                the negative themes.
              </p>
              <div className="chart-panel mt-4 h-60">
                <div className="h-full" role="img" aria-label="Bar chart of top negative review themes">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={PROBLEMS_DATA.slice(0, 5)}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: chartText.tick, fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={52} />
                      <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v} mentions`} />
                      <Bar dataKey="mentions" fill={chartText.red} radius={[10, 10, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <SourceLinks
                items={[
                  {
                    href: '/sources/Apify%20reviews.xlsx',
                    label: 'Apify Reviews Workbook',
                  },
                ]}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="ticket-card h-full">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Survey scores</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                The customer survey still leans positive on value, but the scores are solid rather than
                overwhelmingly strong.
              </p>
              <div className="chart-panel mt-4 h-60">
                <div className="h-full" role="img" aria-label="Bar chart showing survey scores for bang for buck and overall satisfaction">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SURVEY_DATA.ratings} layout="vertical" margin={{ left: 12 }}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" horizontal={false} />
                      <XAxis type="number" domain={[0, 5]} tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <YAxis type="category" dataKey="category" width={130} tick={{ fill: chartText.tick, fontSize: 10 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v.toFixed(1)} / 5`} />
                      <Bar dataKey="score" fill={chartText.orange} radius={[0, 10, 10, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { label: 'Age 18-24', value: '84%' },
                  { label: 'First visit', value: '31%' },
                ].map((item) => (
                  <div key={item.label} className="rounded-[1.1rem] bg-white/70 px-4 py-3">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                    <p className="mt-2 font-display text-2xl text-[var(--red)]">{item.value}</p>
                  </div>
                ))}
              </div>
              <SourceLinks
                items={[
                  {
                    href: '/sources/Customer%20Survey%20Analysis.pdf',
                    label: 'Customer Survey Analysis',
                  },
                ]}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.16}>
            <div className="ticket-card h-full">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Visit frequency</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                A large share of respondents were first-time or infrequent visitors, which makes early
                experience quality especially important.
              </p>
              <div className="chart-panel mt-4">
                <div className="h-full" role="img" aria-label="Pie chart showing visit frequency from the customer survey">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={SURVEY_DATA.visitFrequency}
                        dataKey="pct"
                        nameKey="label"
                        innerRadius={42}
                        outerRadius={78}
                        paddingAngle={3}
                      >
                        {SURVEY_DATA.visitFrequency.map((entry, index) => (
                          <Cell
                            key={entry.label}
                            fill={['#bf3d28', '#df7a2f', '#f3b23c', '#cfac83'][index % 4]}
                          />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {SURVEY_DATA.visitFrequency.map((entry, index) => (
                  <div key={entry.label} className="flex items-center gap-2 rounded-[1rem] bg-white/70 px-3 py-3">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ background: ['#bf3d28', '#df7a2f', '#f3b23c', '#cfac83'][index % 4] }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] uppercase tracking-[0.14em] text-[var(--brown)]">
                        {entry.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[var(--ink)]">{entry.pct}%</p>
                    </div>
                  </div>
                ))}
              </div>
              <SourceLinks
                items={[
                  {
                    href: '/sources/Customer%20Survey%20Analysis.pdf',
                    label: 'Customer Survey Analysis',
                  },
                ]}
              />
            </div>
          </FadeIn>
        </div>

        <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="grid content-start gap-6">
            <FadeIn delay={0.06}>
              <div className="ticket-card">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Survey and review detail</p>
                    <h3 className="mt-2 font-display text-3xl">Why people choose Texas Roadhouse and where waits break trust</h3>
                  </div>
                  <span className="poster-label">Primary research</span>
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
                  <div className="chart-panel h-[21rem]">
                    <div className="h-full" role="img" aria-label="Horizontal bar chart of reasons guests choose Texas Roadhouse">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={SURVEY_DATA.whyChoose} layout="vertical" margin={{ left: 6, right: 14 }}>
                          <CartesianGrid stroke="rgba(130,85,45,0.14)" horizontal={false} />
                          <XAxis type="number" tick={{ fill: chartText.tick, fontSize: 11 }} />
                          <YAxis type="category" dataKey="reason" width={126} tick={{ fill: chartText.tick, fontSize: 10 }} />
                          <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v} mentions`} />
                          <Bar dataKey="count" fill={chartText.gold} radius={[0, 10, 10, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="grid gap-5 content-start">
                    <div className="chart-panel h-[12rem]">
                      <div className="h-full" role="img" aria-label="Bar chart of wait-time buckets from review analysis">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={WAIT_TIME_DATA}>
                            <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: chartText.tick, fontSize: 10 }} interval={0} angle={-14} textAnchor="end" height={42} />
                            <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} />
                            <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v} reviews`} />
                            <Bar dataKey="value" fill={chartText.red} radius={[8, 8, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { label: 'Bang for buck', value: '3.9 / 5' },
                        { label: 'Average satisfaction', value: '3.7 / 5' },
                        { label: 'Drinks overpriced', value: '19%' },
                        { label: 'First-time visitors', value: '31%' },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-[1.15rem] border border-[rgba(130,85,45,0.12)] bg-white/78 px-4 py-4"
                        >
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                          <p className="mt-2 font-display text-2xl text-[var(--red)]">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <SourceLinks
                  items={[
                    {
                      href: '/sources/Customer%20Survey%20Analysis.pdf',
                      label: 'Customer Survey Analysis',
                    },
                    {
                      href: '/sources/Apify%20reviews.xlsx',
                      label: 'Apify Reviews Workbook',
                    },
                  ]}
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.16}>
              <div className="ticket-card">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Review excerpts</p>
                    <h3 className="mt-2 font-display text-3xl">The comments sound the same themes out loud</h3>
                  </div>
                  <span className="poster-label">Guest language</span>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {GUEST_QUOTES.map((quote) => (
                    <div
                      key={quote.quote}
                      className={`rounded-[1.45rem] border p-5 ${
                        quote.positive
                          ? 'border-[rgba(72,132,87,0.18)] bg-[rgba(72,132,87,0.08)]'
                          : 'border-[rgba(191,61,40,0.18)] bg-[rgba(191,61,40,0.07)]'
                      }`}
                    >
                      <p className="text-sm italic leading-7 text-[var(--ink)]">{quote.quote}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--brown)]">{quote.state}</span>
                        <span
                          className={quote.positive ? 'text-[var(--gold)]' : 'text-[var(--red)]'}
                          aria-label={`${quote.stars} out of 5 stars`}
                        >
                          <span aria-hidden="true">
                            {'★'.repeat(quote.stars)}
                            {'☆'.repeat(5 - quote.stars)}
                          </span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <SourceLinks
                  items={[
                    {
                      href: '/sources/Apify%20reviews.xlsx',
                      label: 'Apify Reviews Workbook',
                    },
                  ]}
                />
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.12}>
            <div className="ticket-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Server interviews</p>
                  <h3 className="mt-2 font-display text-3xl">What employees say the guest feels first</h3>
                </div>
                <span className="poster-label">2 interviews</span>
              </div>

              <div className="mt-6 grid gap-4">
                {INTERVIEW_DATA.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-[1.35rem] border border-[rgba(130,85,45,0.14)] bg-white/72 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-4">
                        <button
                          type="button"
                          className="rounded-full border-0 bg-transparent p-0"
                          aria-label={`Play ${item.name}'s interview clip`}
                          onMouseEnter={() => void startPreview(item.name)}
                          onMouseLeave={() => stopPreview(item.name)}
                          onFocus={() => void startPreview(item.name)}
                          onBlur={() => stopPreview(item.name)}
                          onClick={() => void togglePreview(item.name)}
                        >
                          <ServerAvatar
                            person={item.avatar as 'grace' | 'kayla'}
                            isSpeaking={playingVoice === item.name}
                          />
                        </button>

                        <div>
                          <p className="font-semibold text-[var(--ink)]">{item.name}</p>
                          <p className="text-xs uppercase tracking-[0.16em] text-[var(--red)]">{item.role}</p>
                          <p className="text-xs uppercase tracking-[0.16em] text-[var(--brown)]">{item.location}</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[rgba(255,212,92,0.22)] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[var(--red)]">
                        {item.customer}
                      </span>
                    </div>

                    <div className="voice-card mt-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--red)]">{item.clipLabel}</p>
                          <p className="mt-1 font-semibold text-[var(--ink)]">{item.clipTitle}</p>
                        </div>
                        <span className={`voice-pill ${playingVoice === item.name ? 'is-playing' : ''}`}>
                          {playingVoice === item.name ? 'Speaking' : 'Hover to hear'}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{item.clipSummary}</p>
                      <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[var(--brown)]">
                        Hover over the avatar to hear the clip. Tap on mobile.
                      </p>
                      <audio
                        ref={(node) => {
                          audioRefs.current[item.name] = node
                        }}
                        preload="metadata"
                        className="hidden"
                        onPlay={() => setPlayingVoice(item.name)}
                        onPause={() => setPlayingVoice((current) => (current === item.name ? null : current))}
                        onEnded={() => {
                          const audio = audioRefs.current[item.name]
                          if (audio) {
                            audio.currentTime = 0
                          }
                          setPlayingVoice((current) => (current === item.name ? null : current))
                        }}
                      >
                        <source src={item.audio} type="audio/mp4" />
                      </audio>
                    </div>

                    <div className="mt-4 grid gap-3">
                      <div className="rounded-2xl bg-[rgba(255,212,92,0.18)] px-4 py-3">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">Typical guest mix</p>
                        <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.audience}</p>
                      </div>
                      <div className="rounded-2xl bg-[rgba(191,61,40,0.06)] px-4 py-3">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--red)]">Top complaint heard</p>
                        <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.complaint}</p>
                      </div>
                      <div className="rounded-2xl bg-white px-4 py-3">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">Popular order</p>
                        <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.popularOrder}</p>
                      </div>
                      <div className="rounded-2xl bg-[rgba(255,248,233,0.86)] px-4 py-3">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">Idea worth testing</p>
                        <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.recommendation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[1.45rem] bg-[var(--ink)] px-5 py-5 text-[#fff6e9]">
                <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Why this matters</p>
                <p className="mt-3 text-sm leading-7 text-[#f1dfca]">
                  The interviews do not contradict the data. They reinforce it by naming the same issues
                  the review analysis surfaced.
                </p>
              </div>

              <SourceLinks
                items={[
                  {
                    href: '/sources/Interview%20Question%20TXRH.pdf',
                    label: 'Interview Question TXRH',
                  },
                ]}
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
            <div className="mt-6 ink-card p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">What the evidence points to</p>
              <p className="mt-4 max-w-4xl font-display text-3xl leading-tight text-white">
                The pattern is not a brand awareness problem or a demand problem. It is an execution
                problem concentrated in a few guest-visible moments.
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#f1dfca]">
              The 10-K shows a business that is still growing. The survey still gives Texas Roadhouse
              credit for value. The review workbook still shows strong ratings in most of the sampled
              states. Even the stock workbook reflects a company with real long-run momentum.
            </p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#f1dfca]">
                What keeps interrupting that story is not lack of demand. It is the same set of
                operational misses showing up across different sources: steak temperatures, order
                accuracy, quoted waits, and the pressure that comes with keeping a mostly
                company-operated system consistent as it grows.
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {[
                  '10-K: growth stayed intact while margins tightened',
                  'Survey: value scores held up, but not without limits',
                  'Reviews: the same complaint categories repeated across states',
                  'Interviews and decks: the store story matched the broader operating story',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.15rem] border border-[rgba(255,212,92,0.12)] bg-[rgba(255,255,255,0.06)] px-4 py-4 text-sm leading-7 text-[#f1dfca]"
                  >
                  {item}
                </div>
              ))}
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-[#f1dfca]">
              That is why the last section stays focused. The strongest recommendations are the ones
              that respond directly to the evidence already on the page.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

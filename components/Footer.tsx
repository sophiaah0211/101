const sources = [
  {
    title: 'Texas Roadhouse 2025 10-K',
    href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
    detail: 'Primary source for company history, leadership, business model, footprint, revenue, margins, earnings, and restaurant counts.',
  },
  {
    title: 'Customer Survey Analysis',
    href: '/sources/Customer%20Survey%20Analysis.pdf',
    detail: 'Used for survey ratings, visit frequency, value perception, and customer language.',
  },
  {
    title: 'Interview Question TXRH',
    href: '/sources/Interview%20Question%20TXRH.pdf',
    detail: 'Used for the two current Texas Roadhouse server interviews and recommendation cues tied to steak accuracy, waits, and value offers.',
  },
  {
    title: 'Apify Reviews Workbook',
    href: '/sources/Apify%20reviews.xlsx',
    detail: 'Used for the 1,000-review analysis, state scorecard, complaint counts, wait-time distribution, and customer quotes.',
  },
  {
    title: 'TXRH Stock Analysis Workbook',
    href: '/sources/TXRH%20Stock%20Analysis.xlsx',
    detail: 'Used for supporting market context including long-run stock growth, pullback from peak, volatility, dividend yield, and seasonal return patterns.',
  },
  {
    title: 'Texas Roadhouse External Analysis',
    href: '/sources/Texas_Roadhouse_External_Analysis.pptx',
    detail: 'Used for industry size, industry margin context, labor share, and peer positioning in casual dining.',
  },
  {
    title: 'Texas Roadhouse Presentation',
    href: '/sources/Texas_Roadhouse_Presentation.pptx',
    detail: 'Used for supporting company, culture, analyst-rating, and recent-event context where it matched the broader evidence base.',
  },
  {
    title: 'TX Roadhouse Presentation',
    href: '/sources/TX%20Roadhouse%20Presentation.pptx',
    detail: 'Used as an additional presentation reference for recent events, competitive framing, and strategic assessment language.',
  },
  {
    title: 'TXRH Financials Workbook',
    href: '/sources/TXRH%20Financials%20excel.xlsx',
    detail: 'Used for balance sheet, free cash flow, valuation ratios, unit economics, and long-run financial trend data.',
  },
  {
    title: 'TXRH Financial Analysis',
    href: '/sources/TXRH_Financial_Analysis.pptx',
    detail: 'Used for cash flow, leverage, lease, capex, and capital allocation interpretation tied to the 2025 results.',
  },
]

export default function Footer() {
  return (
    <footer className="pb-12 pt-10">
      <div className="section-shell">
        <div className="paper-card overflow-hidden">
          <div className="border-b border-[rgba(130,85,45,0.12)] px-6 py-5">
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--red)]">Sources and citations</p>
          </div>

          <div className="grid gap-px bg-[rgba(130,85,45,0.08)] md:grid-cols-2">
            {sources.map((source, index) => (
              <div key={source.title} className="bg-white/92 px-6 py-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--red)]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block font-display text-3xl text-[var(--ink)] no-underline hover:text-[var(--red)]"
                >
                  {source.title}
                </a>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{source.detail}</p>
              </div>
            ))}
          </div>

          <div className="bg-[var(--ink)] px-6 py-4 text-center text-[11px] uppercase tracking-[0.24em] text-[#f0dcc7]">
            Evidence base used throughout the site
          </div>
        </div>
      </div>
    </footer>
  )
}

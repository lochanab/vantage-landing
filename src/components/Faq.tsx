import { useState } from 'react'

const items = [
  {
    q: 'How fast do you detect an outage?',
    a: 'Checks run every 10 to 30 seconds depending on your plan. Incident alerts are dispatched once two consecutive checks fail from different regions, which keeps false positives low.',
  },
  {
    q: 'Do I need to install an agent?',
    a: 'No. Vantage is purely external for uptime and API checks. If you want deploy correlation, you can post a single webhook from CI when a release finishes.',
  },
  {
    q: 'Can I host my own status page?',
    a: 'Yes. Pro and Scale plans include a branded status page on a custom subdomain with automatic incident updates and subscriber emails.',
  },
  {
    q: 'What happens if I exceed my monitor limit?',
    a: 'Nothing breaks. Extra monitors continue running and are billed at a flat overage rate, or you can upgrade mid-cycle and the difference is prorated.',
  },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">FAQ</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
          Questions engineers actually ask
        </h2>

        <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-zinc-900/40">
          {items.map((item, index) => {
            const isOpen = openIndex === index

            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-medium text-zinc-100">{item.q}</span>
                  <span className="ml-4 font-mono text-lg text-emerald-400">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <p className="px-6 pb-5 text-sm leading-relaxed text-zinc-400">
                    {item.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
import { useState } from 'react'

const plans = [
  {
    name: 'Starter',
    monthly: 0,
    yearly: 0,
    desc: 'For side projects and early prototypes.',
    features: ['3 monitors', '5-minute check interval', 'Email alerts', '7-day log retention'],
    cta: 'Start free',
    featured: false,
  },
  {
    name: 'Pro',
    monthly: 29,
    yearly: 24,
    desc: 'For production apps with real users.',
    features: ['25 monitors', '30-second interval', 'SMS + Slack + PagerDuty', 'Deploy correlation', '90-day retention'],
    cta: 'Start 14-day trial',
    featured: true,
  },
  {
    name: 'Scale',
    monthly: 99,
    yearly: 79,
    desc: 'For teams running multi-region workloads.',
    features: ['Unlimited monitors', '10-second interval', 'Custom status page', 'SSO & audit logs', '1-year retention'],
    cta: 'Talk to sales',
    featured: false,
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">Pricing</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Simple plans that scale with traffic
            </h2>
          </div>

          <div className="inline-flex items-center rounded-xl border border-white/10 bg-zinc-900 p-1 text-sm">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`rounded-lg px-4 py-1.5 font-medium transition ${
                !yearly ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`rounded-lg px-4 py-1.5 font-medium transition ${
                yearly ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Yearly <span className="text-emerald-600">-17%</span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const price = yearly ? plan.yearly : plan.monthly

            return (
              <div
                key={plan.name}
                className={`flex flex-col rounded-2xl border p-6 ${
                  plan.featured
                    ? 'border-emerald-400/50 bg-emerald-400/5'
                    : 'border-white/10 bg-zinc-900/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-zinc-100">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                      Most popular
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-zinc-400">{plan.desc}</p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight text-zinc-100">${price}</span>
                  <span className="text-sm text-zinc-500">/mo</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3 text-sm text-zinc-300">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`mt-8 rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition ${
                    plan.featured
                      ? 'bg-emerald-400 text-zinc-950 hover:bg-emerald-300'
                      : 'border border-white/15 text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
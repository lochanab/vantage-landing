const checks = [
  { service: 'api.vantage.dev', region: 'eu-west-1', latency: '42ms', status: 'Operational' },
  { service: 'checkout.web', region: 'ap-south-1', latency: '68ms', status: 'Operational' },
  { service: 'auth.edge', region: 'us-east-1', latency: '29ms', status: 'Operational' },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.12),transparent_55%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Incident detection in under 15 seconds
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
            Know when your product breaks before your users tweet about it.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400">
            Vantage monitors your APIs, cron jobs, and checkout flows from 18 regions. Get plain-English alerts with the exact failing request and deploy commit.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#pricing"
              className="rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
            >
              Start 14-day trial
            </a>
            <a
              href="#features"
              className="rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/5"
            >
              View live demo
            </a>
          </div>

          <p className="mt-4 text-xs text-zinc-500">No credit card required · 5-minute setup</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 shadow-2xl">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-xs text-zinc-400">global-status.vantage</span>
            <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
              All systems normal
            </span>
          </div>

          <div className="space-y-2">
            {checks.map((row) => (
              <div
                key={row.service}
                className="flex items-center justify-between rounded-xl border border-white/5 bg-zinc-950/60 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-mono text-zinc-200">{row.service}</p>
                  <p className="text-xs text-zinc-500">{row.region}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-emerald-400">{row.latency}</p>
                  <p className="text-xs text-zinc-400">{row.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
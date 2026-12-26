const features = [
  {
    title: 'Synthetic & real-user checks',
    desc: 'Hit endpoints from 18 regions every 30 seconds. Catch regional DNS and TLS failures before your CDN health check notices.',
    span: 'md:col-span-2',
  },
  {
    title: 'Deploy correlation',
    desc: 'Vantage tags every incident with the commit SHA and env var change that shipped right before latency spiked.',
    span: '',
  },
  {
    title: 'Cron & queue watchdogs',
    desc: 'Dead-man switches for background jobs. If a worker stops checking in, you get paged in under 15 seconds.',
    span: '',
  },
  {
    title: 'Plain-English alerts',
    desc: 'No raw Prometheus dumps. Alerts tell you which route failed, from where, with the exact failing status code and trace ID.',
    span: 'md:col-span-2',
  },
]

export default function Features() {
  return (
    <section id="features" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">Capabilities</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Everything on-call needs. Nothing it doesn&apos;t.
          </h2>
          <p className="mt-4 text-zinc-400">
            Built for small engineering teams that can&apos;t afford a dedicated observability department.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className={`rounded-2xl border border-white/10 bg-zinc-900/50 p-6 transition hover:border-emerald-400/30 ${item.span}`}
            >
              <h3 className="text-lg font-semibold text-zinc-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
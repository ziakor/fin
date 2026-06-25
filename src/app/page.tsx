const marketCards = [
  {
    label: 'BTC',
    name: 'Bitcoin',
    value: '$68,450.20',
    change: '+3.12%',
    tone: 'text-market-up',
  },
  {
    label: 'TSLA',
    name: 'Tesla',
    value: '$182.63',
    change: '-1.44%',
    tone: 'text-market-down',
  },
  {
    label: 'GOLD',
    name: 'Gold',
    value: '$2,348.10',
    change: '+0.38%',
    tone: 'text-market-gold',
  },
] as const;

const portfolioBars = [
  { id: 'mon', height: 35 },
  { id: 'tue', height: 48 },
  { id: 'wed', height: 42 },
  { id: 'thu', height: 64 },
  { id: 'fri', height: 58 },
  { id: 'sat', height: 78 },
  { id: 'sun', height: 70 },
  { id: 'now', height: 92 },
] as const;

export default function Home() {
  return (
    <main className="min-h-screen bg-background px-6 py-8 font-sans text-foreground sm:px-10">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">Fin</p>
            <h1 className="mt-2 text-3xl leading-tight font-semibold tracking-normal">
              Trading dashboard theme
            </h1>
          </div>
          <div className="rounded-md border border-border bg-surface-nav px-4 py-3 text-sm text-text-secondary">
            Dark and green system ready for Tailwind and shadcn.
          </div>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          {marketCards.map((card) => (
            <article key={card.label} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-foreground">{card.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{card.name}</p>
                </div>
                <span className={`text-sm font-semibold ${card.tone}`}>{card.change}</span>
              </div>
              <p className="mt-8 text-2xl font-semibold">{card.value}</p>
            </article>
          ))}
        </div>

        <section className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Portfolio</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Semantic tokens mapped to dashboard surfaces and data signals.
                </p>
              </div>
              <span className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">
                +$1,248
              </span>
            </div>
            <div className="mt-8 h-44 rounded-md border border-border bg-background">
              <div className="flex h-full items-end gap-2 px-5 py-4">
                {portfolioBars.map((bar) => (
                  <div
                    key={bar.id}
                    className="flex-1 rounded-sm bg-market-up"
                    style={{ height: `${bar.height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <aside className="rounded-lg border border-border bg-surface-nav p-5">
            <h2 className="text-lg font-semibold">Theme tokens</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Background</dt>
                <dd>#0D0E11</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Card</dt>
                <dd>#161A1E</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Accent</dt>
                <dd className="text-market-up">#10D267</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Alert</dt>
                <dd className="text-market-down">#FF3B30</dd>
              </div>
            </dl>
          </aside>
        </section>
      </section>
    </main>
  );
}

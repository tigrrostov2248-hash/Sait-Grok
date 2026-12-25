export default function AnalysisPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Анализ</h1>
        <p className="text-muted text-sm mt-1">Заготовки под H2H, форму, xG-тренды и value-сканер.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="H2H" desc="История личных встреч, средние голы, BTTS%, Over 2.5%." />
        <Card title="Форма (последние 5–10)" desc="Очки, xG for/against, чистые сухие. Rolling average." />
        <Card title="xG Dashboard" desc="PitchAPI: shot-level xG, графики under/over performance." />
        <Card title="Value Scanner" desc="model_prob * odds > 1.05 → value. Kelly criterion." />
      </div>

      <section className="mt-12 rounded-xl border border-border bg-card p-6">
        <h2 className="font-semibold mb-4">Стратегии</h2>
        <div className="space-y-4 text-sm text-muted">
          <div>
            <h3 className="text-foreground font-medium">1. Poisson + Home Advantage</h3>
            <p>λ_home = attack_home × defence_away × 1.15 → вероятности 1X2 / Over / BTTS.</p>
          </div>
          <div>
            <h3 className="text-foreground font-medium">2. Dixon-Coles</h3>
            <p>Поправка на низкие счета (0:0, 1:0).</p>
          </div>
          <div>
            <h3 className="text-foreground font-medium">3. xG-based</h3>
            <p>Средний xG за 5–10 матчей вместо реальных голов.</p>
          </div>
          <div>
            <h3 className="text-foreground font-medium">4. Value Betting</h3>
            <p>Ставим только при edge. Дробный Kelly для размера ставки.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="font-semibold text-accent mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{desc}</p>
    </div>
  );
}

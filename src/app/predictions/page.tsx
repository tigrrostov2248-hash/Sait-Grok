import { simplePoissonPredict } from "@/lib/api";

const DEMO = [
  { home: "Arsenal", away: "Chelsea", homeAttack: 1.55, homeDefence: 0.85, awayAttack: 1.35, awayDefence: 0.95, league: "Premier League" },
  { home: "Real Madrid", away: "Barcelona", homeAttack: 1.70, homeDefence: 0.80, awayAttack: 1.65, awayDefence: 0.88, league: "La Liga" },
  { home: "Bayern", away: "Dortmund", homeAttack: 1.80, homeDefence: 0.90, awayAttack: 1.50, awayDefence: 1.05, league: "Bundesliga" },
  { home: "Flamengo", away: "Palmeiras", homeAttack: 1.45, homeDefence: 0.95, awayAttack: 1.40, awayDefence: 0.92, league: "Brasileirão" },
];

export default function PredictionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Прогнозы</h1>
        <p className="text-muted text-sm mt-1">
          Poisson-модель (λ = attack × defence × home_adv). Позже — xG + Dixon-Coles + ML.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {DEMO.map((m) => {
          const pred = simplePoissonPredict(m.homeAttack, m.homeDefence, m.awayAttack, m.awayDefence);
          return (
            <div key={`${m.home}-${m.away}`} className="rounded-xl border border-border bg-card p-5">
              <div className="text-xs text-muted mb-3">{m.league}</div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold">{m.home}</span>
                <span className="text-muted text-sm">vs</span>
                <span className="font-semibold">{m.away}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <Prob label="П1" value={pred.home} />
                <Prob label="X" value={pred.draw} />
                <Prob label="П2" value={pred.away} />
              </div>
              <div className="flex justify-between text-xs text-muted">
                <span>xG: {pred.expectedGoals.home} – {pred.expectedGoals.away}</span>
                <span>
                  Рекомендация:{" "}
                  <span className="text-accent font-medium">
                    {pred.home > pred.away && pred.home > pred.draw
                      ? "П1"
                      : pred.away > pred.home && pred.away > pred.draw
                      ? "П2"
                      : "X / Under"}
                  </span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <section className="mt-12 rounded-xl border border-border bg-card p-6">
        <h2 className="font-semibold mb-3">Как это работает</h2>
        <ul className="space-y-2 text-sm text-muted list-disc list-inside">
          <li><strong className="text-foreground">Poisson</strong> — голы как независимые события.</li>
          <li><strong className="text-foreground">Dixon-Coles</strong> — поправка на 0:0 и 1:0.</li>
          <li><strong className="text-foreground">xG</strong> — ожидаемые голы из PitchAPI.</li>
          <li><strong className="text-foreground">Value</strong> — сравнение с коэффициентами букмекера.</li>
        </ul>
      </section>
    </div>
  );
}

function Prob({ label, value }: { label: string; value: number }) {
  const pct = Math.round(value * 100);
  return (
    <div className="rounded-lg bg-background border border-border p-3 text-center">
      <div className="text-xs text-muted mb-1">{label}</div>
      <div className="text-xl font-bold text-accent">{pct}%</div>
      <div className="mt-2 h-1.5 rounded-full bg-border overflow-hidden">
        <div className="h-full bg-accent rounded-full" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

import Link from "next/link";
import { LEAGUES, CONTINENT_LABELS, type Continent } from "@/lib/leagues";

const continents: Continent[] = ["europe", "south-america", "north-america", "asia"];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <section className="mb-14 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          Personal analytics platform
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Football analytics
          <span className="block text-accent">& predictions</span>
        </h1>
        <p className="mx-auto max-w-2xl text-muted text-lg">
          Статистика, xG-модели, Poisson-прогнозы и value-ставки.
          Европа, Азия, Северная и Южная Америка — всё в одном месте.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/matches"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-black hover:bg-accent-dim transition"
          >
            Смотреть матчи
          </Link>
          <Link
            href="/predictions"
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-card transition"
          >
            Прогнозы
          </Link>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-xl font-semibold mb-6">Лиги по континентам</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {continents.map((c) => {
            const leagues = LEAGUES.filter((l) => l.continent === c);
            return (
              <div
                key={c}
                className="rounded-xl border border-border bg-card p-5 hover:border-accent/40 transition glow-accent"
              >
                <h3 className="font-semibold text-accent mb-3">{CONTINENT_LABELS[c]}</h3>
                <ul className="space-y-1.5 text-sm">
                  {leagues.slice(0, 5).map((l) => (
                    <li key={l.id} className="flex items-center gap-2 text-muted">
                      <span>{l.flag}</span>
                      <span className="truncate">{l.name}</span>
                    </li>
                  ))}
                  {leagues.length > 5 && (
                    <li className="text-xs text-muted/70">+{leagues.length - 5} ещё</li>
                  )}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Feature title="Данные" desc="football-data.org + API-Football + PitchAPI (xG)." />
        <Feature title="Модели" desc="Poisson / Dixon-Coles, Elo, xG-модели. Value-betting." />
        <Feature title="Стек" desc="Next.js 16 + TypeScript + Tailwind. Тёмная тема." />
      </section>

      <section className="mt-16 rounded-xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold mb-4">Подключение API</h2>
        <div className="grid gap-3 sm:grid-cols-3 text-sm">
          <ApiStatus name="football-data.org" note="token" />
          <ApiStatus name="API-Football" note="100 req/day" />
          <ApiStatus name="PitchAPI" note="15k req/day + xG" />
        </div>
        <p className="mt-4 text-xs text-muted">
          Создай <code className="text-accent">.env.local</code> в корне проекта.
        </p>
      </section>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="font-semibold text-accent mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{desc}</p>
    </div>
  );
}

function ApiStatus({ name, note }: { name: string; note: string }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-border p-3">
      <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
      <div>
        <div className="font-medium">{name}</div>
        <div className="text-xs text-muted">{note}</div>
      </div>
    </div>
  );
}

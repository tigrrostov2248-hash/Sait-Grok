import { getTodayMatches } from "@/lib/api";
import { MatchCard } from "@/components/MatchCard";
import { LEAGUES } from "@/lib/leagues";

export const dynamic = "force-dynamic";

export default async function MatchesPage() {
  let matches: Awaited<ReturnType<typeof getTodayMatches>> = [];
  let error: string | null = null;

  try {
    matches = await getTodayMatches();
  } catch (e) {
    error = e instanceof Error ? e.message : "Не удалось загрузить матчи";
  }

  const byComp = matches.reduce<Record<string, typeof matches>>((acc, m) => {
    const key = m.competition?.name ?? "Other";
    if (!acc[key]) acc[key] = [];
    acc[key].push(m);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Матчи</h1>
        <p className="text-muted text-sm mt-1">
          Данные football-data.org (12 лиг). Для Азии / MLS / Liga MX — API-Football или PitchAPI.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm">
          <p className="font-medium text-warning mb-1">API не подключён</p>
          <p className="text-muted">{error}</p>
          <p className="mt-3 text-xs text-muted">
            Создай <code className="text-accent">.env.local</code> с FOOTBALL_DATA_TOKEN и перезапусти npm run dev
          </p>
        </div>
      )}

      {!error && matches.length === 0 && (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-muted">
          Сегодня матчей по бесплатным лигам нет.
        </div>
      )}

      <div className="space-y-10">
        {Object.entries(byComp).map(([comp, list]) => (
          <section key={comp}>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {comp}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((m) => (
                <MatchCard key={String(m.id)} match={m} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-14 rounded-xl border border-border bg-card p-5">
        <h3 className="font-semibold mb-3">Бесплатные лиги (football-data.org)</h3>
        <div className="flex flex-wrap gap-2">
          {LEAGUES.filter((l) => l.freeApi === "football-data").map((l) => (
            <span key={l.id} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs">
              {l.flag} {l.name}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

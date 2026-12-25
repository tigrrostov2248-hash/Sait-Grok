import { LEAGUES, CONTINENT_LABELS, type Continent } from "@/lib/leagues";
import Link from "next/link";

const continents: Continent[] = ["europe", "south-america", "north-america", "asia"];

export default function LeaguesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Лиги</h1>
        <p className="text-muted text-sm mt-1">
          Европа, Азия, Северная и Южная Америка. Зелёным — бесплатный football-data.org.
        </p>
      </div>

      <div className="space-y-10">
        {continents.map((c) => {
          const list = LEAGUES.filter((l) => l.continent === c);
          return (
            <section key={c}>
              <h2 className="text-lg font-semibold mb-4 text-accent">{CONTINENT_LABELS[c]}</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((l) => (
                  <div key={l.id} className="rounded-xl border border-border bg-card p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{l.flag}</span>
                      <div>
                        <div className="font-medium">{l.name}</div>
                        <div className="text-xs text-muted">{l.country}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        l.freeApi === "football-data" ? "bg-accent/20 text-accent" : "bg-border text-muted"
                      }`}>
                        {l.freeApi === "football-data" ? "FREE FD" : l.freeApi.toUpperCase()}
                      </span>
                      {l.freeApi === "football-data" && (
                        <div className="mt-1">
                          <Link href={`/standings?league=${l.code}`} className="text-xs text-accent hover:underline">
                            таблица →
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

import { getCompetitionStandings } from "@/lib/api";
import { LEAGUES } from "@/lib/leagues";
import Link from "next/link";

export const dynamic = "force-dynamic";

const FREE_CODES = ["PL", "PD", "SA", "BL1", "FL1", "DED", "PPL", "ELC", "BSA", "CL"];

export default async function StandingsPage({
  searchParams,
}: {
  searchParams: Promise<{ league?: string }>;
}) {
  const params = await searchParams;
  const code = (params.league || "PL").toUpperCase();
  const league = LEAGUES.find((l) => l.code === code);

  let table: Awaited<ReturnType<typeof getCompetitionStandings>> = [];
  let error: string | null = null;

  if (FREE_CODES.includes(code)) {
    try {
      table = await getCompetitionStandings(code);
    } catch (e) {
      error = e instanceof Error ? e.message : "Ошибка загрузки";
    }
  } else {
    error = `Лига ${code} недоступна на бесплатном тарифе football-data.org.`;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Турнирные таблицы</h1>
          <p className="text-muted text-sm mt-1">
            {league ? `${league.flag} ${league.name}` : code}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {FREE_CODES.map((c) => {
            const l = LEAGUES.find((x) => x.code === c);
            return (
              <Link
                key={c}
                href={`/standings?league=${c}`}
                className={`rounded-md px-3 py-1.5 text-xs border transition ${
                  code === c
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-border text-muted hover:text-foreground"
                }`}
              >
                {l?.flag} {c}
              </Link>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm text-muted">
          {error}
        </div>
      )}

      {!error && table.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-card text-muted text-left">
              <tr>
                <th className="px-4 py-3 font-medium">#</th>
                <th className="px-4 py-3 font-medium">Команда</th>
                <th className="px-4 py-3 font-medium text-center">И</th>
                <th className="px-4 py-3 font-medium text-center">В</th>
                <th className="px-4 py-3 font-medium text-center">Н</th>
                <th className="px-4 py-3 font-medium text-center">П</th>
                <th className="px-4 py-3 font-medium text-center">Мячи</th>
                <th className="px-4 py-3 font-medium text-center">О</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={row.team.id} className="border-t border-border hover:bg-card-hover transition">
                  <td className="px-4 py-3 font-mono text-muted">{row.position}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {row.team.crest && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={row.team.crest} alt="" className="h-5 w-5 object-contain" />
                      )}
                      <span className="font-medium">{row.team.shortName || row.team.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">{row.playedGames}</td>
                  <td className="px-4 py-3 text-center text-accent">{row.won}</td>
                  <td className="px-4 py-3 text-center">{row.draw}</td>
                  <td className="px-4 py-3 text-center text-danger">{row.lost}</td>
                  <td className="px-4 py-3 text-center text-muted">{row.goalsFor}:{row.goalsAgainst}</td>
                  <td className="px-4 py-3 text-center font-bold">{row.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

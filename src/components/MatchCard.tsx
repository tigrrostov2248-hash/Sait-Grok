import type { Match } from "@/lib/api";

export function MatchCard({ match }: { match: Match }) {
  const isFinished = match.status === "FINISHED";
  const isLive = match.status === "IN_PLAY" || match.status === "PAUSED";
  const homeScore = match.score?.fullTime?.home;
  const awayScore = match.score?.fullTime?.away;

  return (
    <div className="rounded-xl border border-border bg-card p-4 hover:border-accent/30 transition">
      <div className="flex items-center justify-between text-xs text-muted mb-3">
        <span>{match.competition?.name ?? "—"}</span>
        <span>
          {isLive && (
            <span className="mr-2 inline-flex items-center gap-1 text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              LIVE
            </span>
          )}
          {new Date(match.utcDate).toLocaleString("ru-RU", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <Team name={match.homeTeam.name} crest={match.homeTeam.crest} align="left" />
        <div className="text-center min-w-[70px]">
          {isFinished || isLive ? (
            <div className="text-2xl font-bold tracking-tight">
              {homeScore ?? 0} : {awayScore ?? 0}
            </div>
          ) : (
            <div className="text-sm text-muted">vs</div>
          )}
        </div>
        <Team name={match.awayTeam.name} crest={match.awayTeam.crest} align="right" />
      </div>
    </div>
  );
}

function Team({
  name,
  crest,
  align,
}: {
  name: string;
  crest?: string;
  align: "left" | "right";
}) {
  return (
    <div
      className={`flex flex-1 items-center gap-2 ${
        align === "right" ? "flex-row-reverse text-right" : ""
      }`}
    >
      {crest ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={crest} alt="" className="h-7 w-7 object-contain" />
      ) : (
        <div className="h-7 w-7 rounded-full bg-border" />
      )}
      <span className="text-sm font-medium truncate max-w-[120px]">{name}</span>
    </div>
  );
}

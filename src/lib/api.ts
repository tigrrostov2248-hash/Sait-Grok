/**
 * Football data clients.
 *
 * FREE sources:
 * 1. football-data.org  — free forever for 12 competitions (token required)
 * 2. API-Football       — 100 req/day free (RapidAPI key)
 * 3. PitchAPI           — 15k req/day free, 77 leagues + xG (email key)
 * 4. openfootball JSON  — public domain, no key
 *
 * Put keys in .env.local:
 *   FOOTBALL_DATA_TOKEN=xxxx
 *   API_FOOTBALL_KEY=xxxx
 *   PITCHAPI_KEY=xxxx
 */

const FD_BASE = "https://api.football-data.org/v4";
const AF_BASE = "https://v3.football.api-sports.io";

export interface Match {
  id: number | string;
  utcDate: string;
  status: string;
  matchday?: number;
  homeTeam: { id: number | string; name: string; shortName?: string; crest?: string };
  awayTeam: { id: number | string; name: string; shortName?: string; crest?: string };
  score: {
    fullTime: { home: number | null; away: number | null };
    halfTime?: { home: number | null; away: number | null };
  };
  competition?: { name: string; code?: string };
}

export interface StandingRow {
  position: number;
  team: { id: number; name: string; crest?: string; shortName?: string };
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  form?: string;
}

/** football-data.org free client */
export async function fdFetch<T>(path: string): Promise<T> {
  const token = process.env.FOOTBALL_DATA_TOKEN;
  if (!token) {
    throw new Error("FOOTBALL_DATA_TOKEN is missing. Get free token at https://www.football-data.org/client/register");
  }

  const res = await fetch(`${FD_BASE}${path}`, {
    headers: { "X-Auth-Token": token },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`football-data.org ${res.status}: ${text}`);
  }
  return res.json() as Promise<T>;
}

export async function getCompetitionMatches(code: string, status?: string) {
  const qs = status ? `?status=${status}` : "";
  const data = await fdFetch<{ matches: Match[] }>(`/competitions/${code}/matches${qs}`);
  return data.matches;
}

export async function getCompetitionStandings(code: string) {
  const data = await fdFetch<{
    standings: Array<{ type: string; table: StandingRow[] }>;
  }>(`/competitions/${code}/standings`);
  const total = data.standings.find((s) => s.type === "TOTAL");
  return total?.table ?? [];
}

export async function getTodayMatches() {
  const data = await fdFetch<{ matches: Match[] }>("/matches");
  return data.matches;
}

/** API-Football (broader coverage, strict free limit) */
export async function afFetch<T>(path: string): Promise<T> {
  const key = process.env.API_FOOTBALL_KEY;
  if (!key) {
    throw new Error("API_FOOTBALL_KEY missing. Get free key at https://www.api-football.com/");
  }

  const res = await fetch(`${AF_BASE}${path}`, {
    headers: {
      "x-apisports-key": key,
    },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`API-Football ${res.status}`);
  }
  return res.json() as Promise<T>;
}

/** PitchAPI (best free xG source) */
export async function pitchFetch<T>(path: string): Promise<T> {
  const key = process.env.PITCHAPI_KEY;
  if (!key) {
    throw new Error("PITCHAPI_KEY missing. Get free key at https://pitchapi.dev/get-api-key");
  }

  const res = await fetch(`https://api.pitchapi.dev/v1${path}`, {
    headers: { "X-API-KEY": key },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`PitchAPI ${res.status}`);
  }
  return res.json() as Promise<T>;
}

/** Simple Poisson-based prediction helper */
export function simplePoissonPredict(
  homeAttack: number,
  homeDefence: number,
  awayAttack: number,
  awayDefence: number,
  homeAdvantage = 1.15
) {
  const lambdaHome = homeAttack * awayDefence * homeAdvantage;
  const lambdaAway = awayAttack * homeDefence;

  const poisson = (lambda: number, k: number) =>
    (Math.exp(-lambda) * Math.pow(lambda, k)) / factorial(k);

  let pHome = 0;
  let pDraw = 0;
  let pAway = 0;

  for (let h = 0; h <= 6; h++) {
    for (let a = 0; a <= 6; a++) {
      const p = poisson(lambdaHome, h) * poisson(lambdaAway, a);
      if (h > a) pHome += p;
      else if (h === a) pDraw += p;
      else pAway += p;
    }
  }

  const total = pHome + pDraw + pAway;
  return {
    home: +(pHome / total).toFixed(3),
    draw: +(pDraw / total).toFixed(3),
    away: +(pAway / total).toFixed(3),
    expectedGoals: {
      home: +lambdaHome.toFixed(2),
      away: +lambdaAway.toFixed(2),
    },
  };
}

function factorial(n: number): number {
  if (n <= 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

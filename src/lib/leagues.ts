export type Continent = "europe" | "asia" | "north-america" | "south-america";

export interface League {
  id: string;
  code: string;
  name: string;
  country: string;
  continent: Continent;
  tier: number;
  freeApi: "football-data" | "api-football" | "pitchapi" | "openfootball" | "none";
  flag?: string;
}

export const LEAGUES: League[] = [
  { id: "pl", code: "PL", name: "Premier League", country: "England", continent: "europe", tier: 1, freeApi: "football-data", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { id: "pd", code: "PD", name: "La Liga", country: "Spain", continent: "europe", tier: 1, freeApi: "football-data", flag: "🇪🇸" },
  { id: "sa", code: "SA", name: "Serie A", country: "Italy", continent: "europe", tier: 1, freeApi: "football-data", flag: "🇮🇹" },
  { id: "bl1", code: "BL1", name: "Bundesliga", country: "Germany", continent: "europe", tier: 1, freeApi: "football-data", flag: "🇩🇪" },
  { id: "fl1", code: "FL1", name: "Ligue 1", country: "France", continent: "europe", tier: 1, freeApi: "football-data", flag: "🇫🇷" },
  { id: "ded", code: "DED", name: "Eredivisie", country: "Netherlands", continent: "europe", tier: 1, freeApi: "football-data", flag: "🇳🇱" },
  { id: "ppl", code: "PPL", name: "Primeira Liga", country: "Portugal", continent: "europe", tier: 1, freeApi: "football-data", flag: "🇵🇹" },
  { id: "elc", code: "ELC", name: "Championship", country: "England", continent: "europe", tier: 2, freeApi: "football-data", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { id: "cl", code: "CL", name: "Champions League", country: "Europe", continent: "europe", tier: 1, freeApi: "football-data", flag: "🇪🇺" },
  { id: "bsa", code: "BSA", name: "Brasileirão Série A", country: "Brazil", continent: "south-america", tier: 1, freeApi: "football-data", flag: "🇧🇷" },
  { id: "arg", code: "ARG", name: "Liga Profesional", country: "Argentina", continent: "south-america", tier: 1, freeApi: "api-football", flag: "🇦🇷" },
  { id: "col", code: "COL", name: "Categoría Primera A", country: "Colombia", continent: "south-america", tier: 1, freeApi: "api-football", flag: "🇨🇴" },
  { id: "mex", code: "MX", name: "Liga MX", country: "Mexico", continent: "north-america", tier: 1, freeApi: "api-football", flag: "🇲🇽" },
  { id: "mls", code: "MLS", name: "Major League Soccer", country: "USA/Canada", continent: "north-america", tier: 1, freeApi: "api-football", flag: "🇺🇸" },
  { id: "j1", code: "J1", name: "J1 League", country: "Japan", continent: "asia", tier: 1, freeApi: "api-football", flag: "🇯🇵" },
  { id: "k1", code: "K1", name: "K League 1", country: "South Korea", continent: "asia", tier: 1, freeApi: "api-football", flag: "🇰🇷" },
  { id: "csl", code: "CSL", name: "Chinese Super League", country: "China", continent: "asia", tier: 1, freeApi: "api-football", flag: "🇨🇳" },
  { id: "spl", code: "SPL", name: "Saudi Pro League", country: "Saudi Arabia", continent: "asia", tier: 1, freeApi: "api-football", flag: "🇸🇦" },
  { id: "aleague", code: "A-League", name: "A-League", country: "Australia", continent: "asia", tier: 1, freeApi: "api-football", flag: "🇦🇺" },
];

export const CONTINENT_LABELS: Record<Continent, string> = {
  europe: "Европа",
  asia: "Азия",
  "north-america": "Северная Америка",
  "south-america": "Южная Америка",
};

export function getLeaguesByContinent(continent: Continent) {
  return LEAGUES.filter((l) => l.continent === continent);
}

export function getFreeFootballDataCodes() {
  return LEAGUES.filter((l) => l.freeApi === "football-data").map((l) => l.code);
}

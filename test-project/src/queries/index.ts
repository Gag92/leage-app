import { queryOptions, useQuery } from "@tanstack/vue-query";

export type League = {
  idLeague: string;
  strLeague: string;
  strLeagueAlternate: string
  strSport: string;
}
export type Season = {
  strBadge: string;
  strSeason: string;
}

export type Params = {
  type: string;
  query: string;
}

export const getAll = async (): Promise<League[]> => {
  const res = await fetch('https://www.thesportsdb.com/api/v1/json/3/all_leagues.php');
  if (!res.ok) throw new Error('Failed to fetch leagues');
  const json = await res.json();
  return json.leagues;
};

export const getBadgeById = async (id: string) => {
  const res = await fetch(`https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=${id}`);
  if (!res.ok) throw new Error('Failed to fetch badges');
  const json = await res.json();
  return json.seasons;
};

const queries = {
  all: () =>
    queryOptions({
      queryKey: ['leagues'],
      queryFn: getAll,
      staleTime: 500,
    }),
}

export const useAllQuery = () => {
  return useQuery(queries.all())
}

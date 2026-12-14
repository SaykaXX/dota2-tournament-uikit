export interface MatchItem {
  id: number;
  tournament: string;
  tier: 'Tier 1' | 'Tier 2';
  teamA: string;
  teamB: string;
  score: string;
  status: 'LIVE' | 'СКОРО';
}

export const NIX_TWITCH_URL = 'https://www.twitch.tv/nix';

export const DOTA_MATCHES: MatchItem[] = [
  { id: 1, tournament: 'DreamLeague', tier: 'Tier 1', teamA: 'Team Spirit', teamB: 'Team Falcons', score: '1 : 1', status: 'LIVE' },
  { id: 2, tournament: 'ESL One', tier: 'Tier 1', teamA: 'BetBoom Team', teamB: 'Team Liquid', score: '2 : 0', status: 'LIVE' },
  { id: 3, tournament: 'BLAST Slam', tier: 'Tier 1', teamA: 'Tundra Esports', teamB: 'PARIVISION', score: '18:00', status: 'СКОРО' },
  { id: 4, tournament: 'PGL Wallachia', tier: 'Tier 1', teamA: 'Gaimin Gladiators', teamB: 'Xtreme Gaming', score: '21:00', status: 'СКОРО' },
  { id: 5, tournament: 'CCT Series', tier: 'Tier 2', teamA: '1win Team', teamB: 'NAVI Junior', score: '0 : 1', status: 'LIVE' },
  { id: 6, tournament: 'EPL Season', tier: 'Tier 2', teamA: 'Virtus.pro', teamB: 'MOUZ', score: '23:30', status: 'СКОРО' },
  { id: 7, tournament: 'Riyadh Masters', tier: 'Tier 1', teamA: 'OG', teamB: 'Aurora', score: 'Завтра', status: 'СКОРО' },
  { id: 8, tournament: 'The International', tier: 'Tier 1', teamA: 'Team Spirit', teamB: 'Team Liquid', score: 'Завтра', status: 'СКОРО' },
];
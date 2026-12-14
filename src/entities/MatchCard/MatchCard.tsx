import { Text } from '../../shared/ui';
import type { MatchItem } from '../../shared/api';

interface MatchCardProps {
  match: MatchItem;
}

export const MatchCard = ({ match }: MatchCardProps) => {
  return (
    <div
      style={{
        padding: 16,
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text variant="caption" weight="bold">
          {match.tournament} • {match.tier}
        </Text>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: 4,
            background: match.status === 'LIVE' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(148, 163, 184, 0.15)',
            color: match.status === 'LIVE' ? 'var(--accent-live)' : 'var(--text-muted)',
          }}
        >
          {match.status}
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '4px 0' }}>
        <Text weight="bold">{match.teamA}</Text>
        <Text variant="subtitle" weight="bold">{match.score}</Text>
        <Text weight="bold">{match.teamB}</Text>
      </div>
    </div>
  );
};

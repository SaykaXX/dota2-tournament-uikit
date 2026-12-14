import { Button, Text } from '../../shared/ui';
import { NIX_TWITCH_URL } from '../../shared/api';
import { openExternalUrl } from '../../shared/utils';

export const NixBanner = () => {
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'linear-gradient(90deg, var(--bg-card) 0%, var(--bg-card) 52%, #f8fafc 85%, #ffffff 100%)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        overflow: 'hidden',
        minHeight: 260,
        padding: '28px 36px',
      }}
    >
      <div style={{ maxWidth: 500, zIndex: 2, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span
          style={{
            alignSelf: 'flex-start',
            fontSize: 12,
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: 4,
            background: '#e03c31',
            color: '#ffffff',
            letterSpacing: '0.05em',
          }}
        >
          COMMUNITY CAST • LIVE
        </span>

        <Text as="h2" variant="title" weight="bold">
          Комьюнити-каст турнира с Nix
        </Text>

        <Text variant="body">
          Аналитика драфтов, разбор ключевых тимфайтов и атмосфера главных матчей дня в прямом эфире.
        </Text>

        <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
          <Button variant="primary" onClick={() => openExternalUrl(NIX_TWITCH_URL)}>
            Открыть стрим
          </Button>
        </div>
      </div>

      <img
        src="/nix-banner.png"
        alt="Nix Community Cast"
        style={{
          height: 260,
          objectFit: 'contain',
          alignSelf: 'flex-end',
          marginRight: -16,
          marginBottom: -28,
          mixBlendMode: 'multiply',
          zIndex: 1,
        }}
      />
    </div>
  );
};

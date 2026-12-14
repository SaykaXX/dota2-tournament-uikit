import { useState, useEffect } from 'react';
import { Text, Input, Slider, Iframe, Button } from '../../shared/ui';
import { DOTA_MATCHES } from '../../shared/api';
import { MatchCard } from '../../entities';
import { Header, NixBanner } from '../../widgets';

const getPrizeWidgetHtml = (isLight: boolean) => `
  <html>
    <body style="margin:0;padding:16px;background:${isLight ? '#ffffff' : '#151b26'};color:${isLight ? '#0f172a' : '#f1f5f9'};font-family:system-ui,sans-serif;display:flex;justify-content:space-between;align-items:center;transition:background .25s,color .25s;">
      <div>
        <div style="font-size:12px;color:${isLight ? '#475569' : '#94a3b8'};text-transform:uppercase;letter-spacing:.05em;">DreamLeague Season 30 • Призовой фонд</div>
        <div style="font-size:24px;font-weight:700;color:${isLight ? '#ca8a04' : '#eab308'};margin-top:4px;">$ 750 000 + 21 100 EPT</div>
      </div>
      <div style="text-align:right;font-size:13px;color:${isLight ? '#334155' : '#cbd5e1'};">
        <div>1 место (Liquid): <b>$160 000</b></div>
        <div>2 место (Yandex): <b>$115 000</b></div>
      </div>
    </body>
  </html>
`;

export const UiKitPage = () => {
  const [onlyTier1, setOnlyTier1] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [showWidget, setShowWidget] = useState(false);
  const [isLight, setIsLight] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'light'
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsLight(document.documentElement.getAttribute('data-theme') === 'light');
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const filteredMatches = onlyTier1
    ? DOTA_MATCHES.filter((m) => m.tier === 'Tier 1')
    : DOTA_MATCHES;

  const handleFilterChange = (checked: boolean) => {
    setOnlyTier1(checked);
    setSlideIdx(0);
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 28 }}>
      <Header />
      <NixBanner />

      <div
        style={{
          padding: 16,
          background: 'var(--bg-card)',
          borderRadius: 8,
          border: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <Input
          type="checkbox"
          id="tier1-filter"
          label="Показывать только Tier-1 турниры"
          checked={onlyTier1}
          onChange={(e) => handleFilterChange(e.target.checked)}
        />

        <Button variant="outline" size="sm" onClick={() => setShowWidget((prev) => !prev)}>
          {showWidget ? 'Скрыть информер (Iframe)' : 'Показать информер призовых (Iframe)'}
        </Button>
      </div>

      {showWidget && (
        <Iframe
          src="about:blank"
          srcDoc={getPrizeWidgetHtml(isLight)}
          title="Виджет призового фонда"
          style={{ height: 96 }}
        />
      )}

      <div>
        <Text as="h2" variant="subtitle" weight="bold">
          Матчи ({filteredMatches.length})
        </Text>
        <div style={{ marginTop: 12 }}>
          <Slider
            items={filteredMatches}
            activeIndex={slideIdx}
            itemWidth={300}
            visibleCount={3}
            onChangeIndex={setSlideIdx}
            renderItem={(match) => <MatchCard match={match} />}
          />
        </div>
      </div>
    </div>
  );
};

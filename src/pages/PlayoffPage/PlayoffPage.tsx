import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Text } from '../../shared/ui';

interface BracketSeries {
  id: string;
  when: string;
  sideA: string;
  ptsA: number;
  sideB: string;
  ptsB: number;
}

const UPPER_BRACKET: { stage: string; series: BracketSeries[] }[] = [
  {
    stage: 'Четвертьфиналы',
    series: [
      { id: 'ub-qf-1', when: '09.12 · 17:30', sideA: 'Yandex', ptsA: 2, sideB: 'DO KONCA', ptsB: 0 },
      { id: 'ub-qf-2', when: '09.12 · 14:00', sideA: '1w', ptsA: 2, sideB: 'Xtreme', ptsB: 0 },
      { id: 'ub-qf-3', when: '09.12 · 21:00', sideA: 'NAVI', ptsA: 2, sideB: 'Spirit', ptsB: 0 },
      { id: 'ub-qf-4', when: '10.12 · 14:00', sideA: 'Liquid', ptsA: 2, sideB: 'LGD', ptsB: 0 },
    ],
  },
  {
    stage: 'Полуфиналы',
    series: [
      { id: 'ub-sf-1', when: '10.12 · 17:30', sideA: 'Yandex', ptsA: 2, sideB: '1w', ptsB: 0 },
      { id: 'ub-sf-2', when: '10.12 · 21:00', sideA: 'NAVI', ptsA: 1, sideB: 'Liquid', ptsB: 2 },
    ],
  },
  {
    stage: 'Финал верхней сетки',
    series: [
      { id: 'ub-f-1', when: '12.12 · 18:00', sideA: 'Yandex', ptsA: 2, sideB: 'Liquid', ptsB: 0 },
    ],
  },
];

const LOWER_BRACKET: { stage: string; series: BracketSeries[] }[] = [
  {
    stage: 'Нижняя сетка · Раунд 1',
    series: [
      { id: 'lb-r1-1', when: '11.12 · 14:00', sideA: 'DO KONCA', ptsA: 2, sideB: 'Xtreme', ptsB: 0 },
      { id: 'lb-r1-2', when: '11.12 · 17:30', sideA: 'Spirit', ptsA: 2, sideB: 'LGD', ptsB: 1 },
    ],
  },
  {
    stage: 'Нижняя сетка · Раунд 2',
    series: [
      { id: 'lb-r2-1', when: '11.12 · 21:30', sideA: 'NAVI', ptsA: 0, sideB: 'DO KONCA', ptsB: 2 },
      { id: 'lb-r2-2', when: '12.12 · 14:00', sideA: '1w', ptsA: 2, sideB: 'Spirit', ptsB: 1 },
    ],
  },
  {
    stage: 'Нижний полуфинал',
    series: [
      { id: 'lb-sf-1', when: '12.12 · 21:15', sideA: 'DO KONCA', ptsA: 0, sideB: '1w', ptsB: 2 },
    ],
  },
  {
    stage: 'Нижний финал',
    series: [
      { id: 'lb-f-1', when: '13.12 · 14:00', sideA: 'Liquid', ptsA: 2, sideB: '1w', ptsB: 1 },
    ],
  },
];

const GRAND_FINAL: BracketSeries = {
  id: 'gf-1',
  when: '13.12 · 18:30 (Bo5)',
  sideA: 'Yandex',
  ptsA: 2,
  sideB: 'Liquid',
  ptsB: 3,
};

const SeriesBox = ({ item }: { item: BracketSeries }) => {
  const winA = item.ptsA > item.ptsB;
  const winB = item.ptsB > item.ptsA;

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: 12,
        minWidth: 220,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <Text variant="caption">{item.when}</Text>
      <div style={{ display: 'flex', justifyContent: 'space-between', opacity: winA ? 1 : 0.65 }}>
        <Text weight={winA ? 'bold' : 'regular'}>{item.sideA}</Text>
        <Text weight="bold">{item.ptsA}</Text>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', opacity: winB ? 1 : 0.65 }}>
        <Text weight={winB ? 'bold' : 'regular'}>{item.sideB}</Text>
        <Text weight="bold">{item.ptsB}</Text>
      </div>
    </div>
  );
};

export const PlayoffPage = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('app-theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <Text as="h1" variant="title" weight="bold">
            Плей-офф · DreamLeague S30
          </Text>
          <Text variant="caption">
            Double Elimination · 9–13 декабря 2026 · Призовой фонд $750 000
          </Text>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="secondary" onClick={() => navigate('/')}>
            ← Назад на главную
          </Button>
          <Button variant="outline" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️ Светлая тема' : '🌙 Тёмная тема'}
          </Button>
        </div>
      </div>

      {/* Верхняя сетка и Гранд-финал */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Text as="h2" variant="subtitle" weight="bold">
          Верхняя сетка и Гранд-финал
        </Text>
        <div style={{ display: 'flex', gap: 20, overflowX: 'auto', paddingBottom: 8, alignItems: 'center' }}>
          {UPPER_BRACKET.map((col) => (
            <div key={col.stage} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Text variant="caption" weight="bold">{col.stage}</Text>
              {col.series.map((s) => (
                <SeriesBox key={s.id} item={s} />
              ))}
            </div>
          ))}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Text variant="caption" weight="bold">Гранд-финал</Text>
            <div style={{ border: '1px solid var(--accent-red)', borderRadius: 9 }}>
              <SeriesBox item={GRAND_FINAL} />
            </div>
          </div>
        </div>
      </div>

      {/* Нижняя сетка */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Text as="h2" variant="subtitle" weight="bold">
          Нижняя сетка
        </Text>
        <div style={{ display: 'flex', gap: 20, overflowX: 'auto', paddingBottom: 8, alignItems: 'center' }}>
          {LOWER_BRACKET.map((col) => (
            <div key={col.stage} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Text variant="caption" weight="bold">{col.stage}</Text>
              {col.series.map((s) => (
                <SeriesBox key={s.id} item={s} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

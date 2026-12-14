import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Text } from '../../shared/ui';
import { NIX_TWITCH_URL } from '../../shared/api';
import { openExternalUrl } from '../../shared/utils';

export const Header = () => {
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
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
      <div>
        <Text as="h1" variant="title" weight="bold">
          DOTA 2 TOURNAMENT TRACKER
        </Text>
        <Text variant="caption">
          Расписание матчей, результаты и комьюнити-трансляции
        </Text>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <Button variant="primary" onClick={() => openExternalUrl(NIX_TWITCH_URL)}>
          Смотреть LIVE
        </Button>
        <Button variant="secondary" onClick={() => navigate('/playoff')}>
          Сетка плей-офф
        </Button>
        <Button variant="outline" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Светлая тема' : '🌙 Тёмная тема'}
        </Button>
      </div>
    </div>
  );
};

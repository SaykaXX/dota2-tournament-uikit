import { Analytics } from '@vercel/analytics/react';
import { AppRouter } from './app/router/AppRouter';

export function App() {
  return (
    <>
      <AppRouter />
      <Analytics />
    </>
  );
}

export default App;

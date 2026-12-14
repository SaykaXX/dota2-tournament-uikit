import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UiKitPage } from '../../pages/UiKitPage/UiKitPage';
import { PlayoffPage } from '../../pages/PlayoffPage/PlayoffPage';

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<UiKitPage />} />
      <Route path="/playoff" element={<PlayoffPage />} />
    </Routes>
  </BrowserRouter>
);

import React, { Suspense, lazy } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import HomeHero from './components/Home/HomeHero';
import { MUSEUM, REDIRECTS } from './components/Home/addresses';
import { loadMuseum } from './components/Home/routes';
import LoadGuard from './components/UI/LoadGuard';

const { BrowserRouter, Routes, Route, Navigate } = ReactRouterDOM as any;

const MoodBoardMuseumPage = lazy(loadMuseum);

/**
 * The site is one page — the maple, and the pane over it — at every address
 * but the museum's, which is a room of its own. What the pane shows is read
 * from the address (components/Home/routes.tsx), so every old link to a
 * project or a post still opens it. The addresses are plain paths, with no
 * `#`: the build writes a copy of the page at each (devtools/route-pages.ts),
 * and an old `#/` link is turned into its path before the page starts
 * (index.html).
 */
const App: React.FC = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-background text-charcoal font-sans selection:bg-moss selection:text-white overflow-x-hidden">
      <Routes>
        <Route path={MUSEUM} element={<LoadGuard><Suspense fallback={null}><MoodBoardMuseumPage /></Suspense></LoadGuard>} />
        {/* Old addresses, kept so existing links still land. */}
        {Object.entries(REDIRECTS).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<HomeHero />} />
      </Routes>
    </div>
  </BrowserRouter>
);

export default App;

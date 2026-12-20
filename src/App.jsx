import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ModpackPage from './pages/ModpackPage';
import AboutPage from './pages/AboutPage';
import InstallPage from './pages/InstallPage';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes({ ready }) {
  const location = useLocation();
  const routeKey = location.pathname.startsWith('/mods/') ? '/modpack' : location.pathname;

  return (
    <div className="min-h-screen flex flex-col bg-[#050B08] text-[#F3F7F2] relative">
      <Navbar ready={ready} />
      <main className="w-full flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home ready={ready} />} />
              <Route path="/modpack" element={<ModpackPage />} />
              <Route path="/mods/:slug" element={<ModpackPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/install" element={<InstallPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <AnimatedRoutes ready={loaded} />
    </BrowserRouter>
  );
}

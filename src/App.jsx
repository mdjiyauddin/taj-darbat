import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageLoader from './components/ui/PageLoader';
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgress from './components/ui/ScrollProgress';
import FloatingWhatsApp from './components/ui/FloatingWhatsApp';
import BackToTop from './components/ui/BackToTop';

const Home = lazy(() => import('./pages/Home'));
const Menu = lazy(() => import('./pages/Menu'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Cabins = lazy(() => import('./pages/Cabins'));
const About = lazy(() => import('./pages/About'));
const Reserve = lazy(() => import('./pages/Reserve'));

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-obsidian">
      <div className="w-12 h-12 border border-gold-true/30 border-t-gold-true rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <AnimatePresence mode="wait">
        {!isLoaded && <PageLoader key="loader" onLoaded={() => setIsLoaded(true)} />}
      </AnimatePresence>

      {isLoaded && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main className="relative min-h-screen">
            <Suspense fallback={<PageFallback />}>
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/cabins" element={<Cabins />} />
                <Route path="/about" element={<About />} />
                <Route path="/reserve" element={<Reserve />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <FloatingWhatsApp />
          <BackToTop />
        </>
      )}
    </>
  );
}
